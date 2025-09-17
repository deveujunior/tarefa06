import React, { createContext, useContext, useState, useEffect } from 'react';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

const themes = {
  light: {
    primary: '#007bff',
    text: '#212529',
    background: '#f8f9fa',
    cardBackground: '#ffffff',
    border: '#dee2e6',
    shadow: 'rgba(0, 0, 0, 0.1)',
  },
  dark: {
    primary: '#3d92ff',
    text: '#f8f9fa',
    background: '#121212',
    cardBackground: '#1e1e1e',
    border: '#333333',
    shadow: 'rgba(255, 255, 255, 0.1)',
  },
  // Outros tokens aqui
  space: { xs: '4px', sm: '8px', md: '16px', lg: '24px', xl: '32px' },
  radius: '8px',
  transition: '200ms',
};

const ThemeContext = createContext();

export const ThemeWrapper = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const currentTheme = themes[theme];

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <StyledThemeProvider theme={currentTheme}>
        {children}
      </StyledThemeProvider>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);