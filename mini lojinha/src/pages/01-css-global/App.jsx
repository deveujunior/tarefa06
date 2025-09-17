import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import Skeleton from './components/Skeleton';
import { products } from '../../dados'; // Caminho atualizado
import './styles/global.css';
import './styles/components.css';

const App = () => {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || 'light'
  );
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} cartCount={cartCount} />
      <main className="product-grid">
        {loading
          ? Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} />
            ))
          : products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
      </main>
    </>
  );
};

export default App;