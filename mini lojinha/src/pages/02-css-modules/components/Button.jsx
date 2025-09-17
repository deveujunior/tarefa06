import React from 'react';
import styles from '../styles/Button.module.css';

const Button = ({ children, variant = 'solid', ...props }) => {
  return (
    <button className={`${styles.button} ${styles[variant]}`} {...props}>
      {children}
    </button>
  );
};
export default Button;