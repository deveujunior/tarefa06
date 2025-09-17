import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { ThemeWrapper, useTheme } from './styles/ThemeProvider';
import { GlobalStyles } from './styles/GlobalStyles';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import Skeleton from './components/Skeleton';
import { products } from '../../dados';

const MainGrid = styled.main`
  display: grid;
  gap: ${({ theme }) => theme.space.md};
  padding: ${({ theme }) => theme.space.xl} ${({ theme }) => theme.space.md};
  padding-top: 80px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
  @media (min-width: 481px) and (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 769px) and (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (min-width: 1025px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const AppContent = () => {
  const { theme, toggleTheme } = useTheme();
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <GlobalStyles />
      <Navbar theme={theme} toggleTheme={toggleTheme} cartCount={cartCount} />
      <MainGrid>
        {loading
          ? Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} />
            ))
          : products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
      </MainGrid>
    </>
  );
};

const App = () => (
  <ThemeWrapper>
    <AppContent />
  </ThemeWrapper>
);

export default App;