import { Link } from "react-router-dom";
import type { CategoryType } from "../../shared/types/types";
import { useInfiniteScroll } from "../../features/infinite-scroll/useInfiniteScroll";
import type { BaseItem } from "../../shared/types/types";
import { API_MAP } from "../../shared/config/apiMap";
import { CategoriesList } from "../../features/categories-list/ui/CategoriesList";
import styles from "./CategoriesPage.module.css";

const CategoriesPage = ({ type }: { type: CategoryType }) => {
  const { items, loading, lastElementRef } = useInfiniteScroll<BaseItem>({
    url: `https://rickandmortyapi.com/api/${API_MAP[type]}`,
  });

  return (
    <div className={styles["category-card"]}>
      <h2 className={styles["category-card-h2"]}>{type}</h2>

      <CategoriesList
        items={items}
        type={type}
        lastElementRef={lastElementRef}
      />

      {loading && <p>Loading...</p>}
    </div>
  );
};

export default CategoriesPage;
