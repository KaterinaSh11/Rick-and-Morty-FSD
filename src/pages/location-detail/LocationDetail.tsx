import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Location } from "../../shared/types/types";
import styles from "../../shared/ui/card/card.module.css";

const LocationDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [location, setLocation] = useState<Location | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchLocation = async () => {
      try {
        const res = await fetch(
          `https://rickandmortyapi.com/api/location/${id}`
        );

        if (!res.ok) throw new Error("Not found");

        const data: Location = await res.json();
        setLocation(data);
      } catch (error) {
        console.error(error);
        setLocation(null);
      } finally {
        setLoading(false);
      }
    };

    fetchLocation();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!location) return <h2>Локация не найдена</h2>;

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{location.name}</h2>

      <div className={styles.info}>
        <p>
          <strong>Type:</strong> {location.type}
        </p>

        <p>
          <strong>Dimension:</strong> {location.dimension}
        </p>

        <p>
          <strong>Created:</strong>{" "}
          {new Date(location.created).toLocaleString()}
        </p>
      </div>

      <button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Назад
      </button>
    </div>
  );
};

export default LocationDetail;
