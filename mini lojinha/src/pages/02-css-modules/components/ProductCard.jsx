import React from 'react';
import Button from './Button';
import styles from '../styles/ProductCard.module.css';
import buttonStyles from '../styles/Button.module.css';

const ProductCard = ({ product }) => {
  const { title, price, rating, tag, image } = product;
  const tagClass = tag === "Novo" ? styles.tagNew : styles.tagPromo;

  return (
    <div className={styles.productCard}>
      <div className={styles.productImageContainer}>
        <img
          className={styles.productImage}
          src={image}
          alt={`Imagem do produto ${title}`}
          loading="lazy"
        />
      </div>
      <div className={styles.productInfo}>
        <h3 className={styles.productTitle} title={title}>{title}</h3>
        <p className={styles.productPrice}>R$ {price.toFixed(2)}</p>
        <div className={styles.productRating} aria-label={`${rating} de 5 estrelas`}>
          {'★'.repeat(Math.round(rating))}{'☆'.repeat(5 - Math.round(rating))}
        </div>
        <span className={`${styles.productTag} ${tagClass}`}>{tag}</span>
      </div>
      <Button variant="solid" aria-label={`Adicionar ${title} ao carrinho`}>
        Adicionar
      </Button>
    </div>
  );
};
export default ProductCard;