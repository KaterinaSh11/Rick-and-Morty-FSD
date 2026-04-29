import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Episode } from "../../shared/types/types";
import styles from "../../shared/ui/card/card.module.css";

const EpisodeDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [episode, setEpisode] = useState<Episode | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id || isNaN(Number(id))) {
      setError("Invalid ID");
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchEpisode = async () => {
      setLoading(true);
      setError(null);
      setEpisode(null);

      try {
        const res = await fetch(
          `https://rickandmortyapi.com/api/episode/${id}`,
          { signal: controller.signal }
        );

        if (!res.ok) {
          throw new Error("Episode not found");
        }

        const data: Episode = await res.json();
        setEpisode(data);
      } catch (err: any) {
        if (err.name !== "AbortError") {
          console.error(err);
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchEpisode();

    return () => {
      controller.abort();
    };
  }, [id]);

  if (loading) return <p>Loading...</p>;

  if (error) return <h2>{error}</h2>;

  if (!episode) return <h2>Эпизод не найден</h2>;

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{episode.name}</h2>

      <div className={styles.info}>
        <p>Episode: {episode.episode}</p>
        <p>Air date: {episode.air_date}</p>
        <p>
          <strong>Created:</strong>{" "}
          {new Date(episode.created).toLocaleString()}
        </p>
      </div>

      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Назад
      </button>
    </div>
  );
};

export default EpisodeDetail;
