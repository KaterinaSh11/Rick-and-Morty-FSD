import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Character } from "../../shared/types/types";
import styles from "../../shared/ui/card/card.module.css";

const CharacterDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchCharacter = async () => {
      try {
        const res = await fetch(
          `https://rickandmortyapi.com/api/character/${id}`
        );

        if (!res.ok) {
          throw new Error("Not found");
        }

        const data: Character = await res.json();
        setCharacter(data);
      } catch (error) {
        console.error(error);
        setCharacter(null);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacter();
  }, [id]);

  if (loading) return <p>Loading...</p>;

  if (!character) return <h2>Персонаж не найден</h2>;

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{character.name}</h2>

      <img
        className={styles.image}
        src={character.image}
        alt={character.name}
      />

      <div className={styles.info}>
        <p>Name: {character.name}</p>
        <p>Status: {character.status}</p>
        <p>Species: {character.species}</p>
        <p>Type: {character.type || "Unknown"}</p>
        <p>Gender: {character.gender}</p>
        <p>
          <strong>Created:</strong>{" "}
          {new Date(character.created).toLocaleString()}
        </p>
      </div>

      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Назад
      </button>
    </div>
  );
};

export default CharacterDetail;
