import { Link } from "react-router-dom";
import styles from "./Header.module.css"; // OBS: riktig import
import BurgerMenu from "./BurgerMenu";

function Header() {
  return (
    <header className={styles.Header}>
      <BurgerMenu />
      <div className={styles.Navbar}>
        <Link to="/" className={styles.NavLink}>
          <p>Home</p>
        </Link>
        <Link to="/projects" className={styles.NavLink}>
          <p>Projects</p>
        </Link>
        <Link to="/contact" className={styles.NavLink}>
          <p>Contact</p>
        </Link>
      </div>
    </header>
  );
}

export default Header;
