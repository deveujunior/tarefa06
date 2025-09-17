import React from 'react';
import '../styles/components.css';

const Button = ({ children, variant = 'solid', ...props }) => {
  const className = `button button-${variant}`;
  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
};
export default Button;