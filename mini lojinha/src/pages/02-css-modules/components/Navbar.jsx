import React from 'react';
import styles from '../styles/Navbar.module.css';

const Navbar = ({ theme, toggleTheme, cartCount }) => {
  return (
    <nav className={styles.navbar} aria-label="Navegação Principal">
      <div className={styles.logo}>
        <a href="#" aria-label="Ir para a página inicial">Logo</a>
      </div>
      <div className={styles.navbarActions}>
        <button
          onClick={toggleTheme}
          aria-label={`Mudar para o tema ${theme === 'dark' ? 'claro' : 'escuro'}`}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <div className={styles.cartIcon}>
          <span role="img" aria-label="Ícone do carrinho de compras">🛒</span>
          {cartCount > 0 && (
            <span className={styles.cartBadge}>{cartCount}</span>
          )}
        </div>
      </div>
    </nav>
  );
};
export default Navbar;