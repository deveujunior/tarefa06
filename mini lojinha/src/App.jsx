import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import ProductCard from './components/ProductCard.jsx';
import Skeleton from './components/Skeleton.jsx';
import { products } from '../../dados.js';

const App = () => {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || 'light'
  );
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    // Simula um atraso de 2 segundos para o carregamento dos dados
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const gridClasses = "grid gap-4 p-8 pt-20 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4";

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} cartCount={cartCount} />
      <main className={gridClasses}>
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