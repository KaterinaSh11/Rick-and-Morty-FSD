import { Link } from "react-router-dom";
import { useAuth } from "../../app/providers/AuthContext";
import styles from "./Navbar.module.css";

export const Navbar = () => {
  const { isAuth, user, logout } = useAuth();

  return (
    <nav className={styles.navbar}>
      <div className={styles.left}>
        <Link to="/">Главная</Link>
        <Link to="/characters">Герои</Link>
        <Link to="/locations">Локации</Link>
        <Link to="/episodes">Эпизоды</Link>
      </div>

      {isAuth && user && (
        <div className={styles.right}>
          <span>{user.email}</span>
          <button onClick={logout} className={styles.linkBtn}>
            Выход
          </button>
        </div>
      )}
    </nav>
  );
};
