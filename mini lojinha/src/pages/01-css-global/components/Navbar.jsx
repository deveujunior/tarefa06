import React from 'react';
import '../styles/components.css';

const Navbar = ({ theme, toggleTheme, cartCount }) => {
  return (
    <nav className="navbar" aria-label="Navegação Principal">
      <div className="logo">
        <a href="#" aria-label="Ir para a página inicial">Logo</a>
      </div>
      <div className="navbar-actions">
        <button
          onClick={toggleTheme}
          aria-label={`Mudar para o tema ${theme === 'dark' ? 'claro' : 'escuro'}`}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <div className="cart-icon">
          <span role="img" aria-label="Ícone do carrinho de compras">🛒</span>
          {cartCount > 0 && (
            <span className="cart-badge">{cartCount}</span>
          )}
        </div>
      </div>
    </nav>
  );
};
export default Navbar;