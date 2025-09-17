import React from 'react';

const Button = ({ children, variant = 'solid', ...props }) => {
  const baseClasses = 'px-4 py-2 text-base rounded-lg font-bold mt-4 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500';
  let variantClasses = '';

  switch (variant) {
    case 'solid':
      variantClasses = 'bg-blue-500 text-white hover:bg-blue-700 disabled:bg-gray-500 disabled:cursor-not-allowed';
      break;
    case 'outline':
      variantClasses = 'bg-transparent text-blue-500 border-2 border-blue-500 hover:bg-blue-100 disabled:text-gray-500 disabled:border-gray-500 disabled:cursor-not-allowed';
      break;
    case 'ghost':
      variantClasses = 'bg-transparent text-blue-500 hover:bg-blue-100 disabled:text-gray-500 disabled:cursor-not-allowed';
      break;
    default:
      break;
  }

  return (
    <button className={`${baseClasses} ${variantClasses}`} {...props}>
      {children}
    </button>
  );
};
export default Button;