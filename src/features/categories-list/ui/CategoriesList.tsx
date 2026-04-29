import { Link } from "react-router-dom";
import type { BaseItem } from "../../../shared/types/types";
import type { RefCallback } from "react";
import styles from "./CategoriesList.module.css";

type Props = {
  items: BaseItem[];
  type: string;
  lastElementRef: RefCallback<HTMLElement>;
};

export const CategoriesList = ({ items, type, lastElementRef }: Props) => {
  return (
    <ul className={styles["category-card-ul"]}>
      {items.map((item, index) => (
        <li
          key={item.id}
          ref={index === items.length - 1 ? lastElementRef : undefined}
          className={styles["category-card-li"]}
        >
          <Link
            className={styles["category-link"]}
            to={`/${type}/${item.id}`}
          >
            {item.name}
          </Link>
        </li>
      ))}
    </ul>
  );
};
