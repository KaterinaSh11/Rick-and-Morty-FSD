import { Link } from "react-router-dom";
import type { CategoryType } from "../../types";
import { useInfiniteScroll } from "../../hooks/useInfiniteScroll";
import styles from "./CategoriesPage.module.css";

const API_MAP = {
  characters: "character",
  locations: "location",
  episodes: "episode",
} as const;

type Item = {
  id: number;
  name: string;
};

const CategoriesPage = ({ type }: { type: CategoryType }) => {
  const { items, loading, lastElementRef } = useInfiniteScroll<Item>({
    url: `https://rickandmortyapi.com/api/${API_MAP[type]}`,
  });

  return (
    <div className={styles["category-card"]}>
      <h2 className={styles["category-card-h2"]}>{type}</h2>

      <ul className={styles["category-card-ul"]}>
        {items.map((item, index) => {
          if (index === items.length - 1) {
            return (
              <li
                ref={lastElementRef}
                className={styles["category-card-li"]}
                key={item.id}
              >
                <Link
                  className={styles["category-link"]}
                  to={`/${type}/${item.id}`}
                >
                  {item.name}
                </Link>
              </li>
            );
          }

          return (
            <li className={styles["category-card-li"]} key={item.id}>
              <Link
                className={styles["category-link"]}
                to={`/${type}/${item.id}`}
              >
                {item.name}
              </Link>
            </li>
          );
        })}
      </ul>

      {loading && <p>Loading...</p>}
    </div>
  );
};

export default CategoriesPage;
