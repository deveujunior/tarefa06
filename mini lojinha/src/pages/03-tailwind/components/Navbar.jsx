import React from 'react';

const Navbar = ({ theme, toggleTheme, cartCount }) => {
  return (
    <nav className="fixed top-0 left-0 w-full h-16 bg-white dark:bg-zinc-900 shadow-md dark:shadow-zinc-800 flex justify-between items-center px-4 z-50 border-b border-gray-200 dark:border-zinc-700 transition-colors duration-200" aria-label="Navegação Principal">
      <div className="font-bold text-2xl text-black dark:text-white">
        <a href="#" aria-label="Ir para a página inicial">Logo</a>
      </div>
      <div className="flex gap-4 items-center">
        <button
          onClick={toggleTheme}
          aria-label={`Mudar para o tema ${theme === 'dark' ? 'claro' : 'escuro'}`}
          className="p-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-transform duration-200 hover:scale-110"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <div className="relative">
          <span className="text-xl">🛒</span>
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full min-w-[20px] text-center p-[2px]">{cartCount}</span>
          )}
        </div>
      </div>
    </nav>
  );
};
export default Navbar;