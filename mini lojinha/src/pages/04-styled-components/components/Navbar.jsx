import React from 'react';
import styled from 'styled-components';

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 60px;
  background-color: ${({ theme }) => theme.cardBackground};
  box-shadow: 0 2px 4px ${({ theme }) => theme.shadow};
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 ${({ theme }) => theme.space.md};
  z-index: 100;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: background-color ${({ theme }) => theme.transition}, box-shadow ${({ theme }) => theme.transition}, border-color ${({ theme }) => theme.transition};
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  a {
    color: ${({ theme }) => theme.text};
    text-decoration: none;
  }
`;

const Actions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.space.md};
  align-items: center;
`;

const Badge = styled.span`
  position: absolute;
  top: -8px;
  right: -8px;
  background-color: ${({ theme }) => theme.primary};
  color: white;
  padding: 2px 6px;
  border-radius: 50%;
  font-size: 0.75rem;
  min-width: 20px;
  text-align: center;
`;

const CartIcon = styled.div`
  position: relative;
  display: inline-block;
`;

const ThemeButton = styled.button`
  background-color: transparent;
  border: none;
  font-size: 1.5rem;
  &:hover {
    transform: scale(1.1);
  }
`;

const Navbar = ({ theme, toggleTheme, cartCount }) => {
  return (
    <Nav aria-label="Navegação Principal">
      <Logo>
        <a href="#" aria-label="Ir para a página inicial">Logo</a>
      </Logo>
      <Actions>
        <ThemeButton
          onClick={toggleTheme}
          aria-label={`Mudar para o tema ${theme === 'dark' ? 'claro' : 'escuro'}`}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </ThemeButton>
        <CartIcon>
          <span role="img" aria-label="Ícone do carrinho de compras">🛒</span>
          {cartCount > 0 && (
            <Badge>{cartCount}</Badge>
          )}
        </CartIcon>
      </Actions>
    </Nav>
  );
};
export default Navbar;