import { Link } from "react-router-dom";
import { useAuth } from "../../app/providers/AuthContext";
import styles from "./MainPage.module.css";

const MainPage = () => {
  const { isAuth } = useAuth();
  return (
    <div className={styles.main}>
      <h1 className={styles.title}>Rick and Morty Universe</h1>
      <p className={styles.text}>
        Добро пожаловать в интерактивный справочник по вселенной Рика и Морти.
      </p>
      {!isAuth && <Link to="/login">Войти</Link>}
    </div>
  );
};

export default MainPage;
