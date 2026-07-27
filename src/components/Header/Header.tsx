import styles from './Header.module.css';
import logo from '../../assets/logo.png';
import { Menu } from 'lucide-react';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContent}`}>
        <a href="/" className={styles.logo}>
          <img src={logo} alt="Kyiv's Windows Logo" />
          <span>Kyiv's Windows</span>
        </a>
        <nav className={styles.nav}>
          <a href="#about" className={styles.navLink}>About</a>
          <a href="#contact" className={styles.navLink}>Contact</a>
          <a href="https://github.com/abota-nikita" target="_blank" rel="noopener noreferrer" className={styles.navLink}>GitHub</a>
          <button className={styles.mobileMenu}>
            <Menu size={24} />
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
