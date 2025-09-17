import React from 'react';
import Button from './Button';
import '../styles/components.css';

const ProductCard = ({ product }) => {
  const { title, price, rating, tag, image } = product;
  const tagClass = tag === "Novo" ? "tag-new" : "tag-promo";

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img
          className="product-image"
          src={image}
          alt={`Imagem do produto ${title}`}
          loading="lazy"
        />
      </div>
      <div className="product-info">
        <h3 className="product-title" title={title}>{title}</h3>
        <p className="product-price">R$ {price.toFixed(2)}</p>
        <div className="product-rating" aria-label={`${rating} de 5 estrelas`}>
          {'★'.repeat(Math.round(rating))}{'☆'.repeat(5 - Math.round(rating))}
        </div>
        <span className={`product-tag ${tagClass}`}>{tag}</span>
      </div>
      <Button variant="solid" aria-label={`Adicionar ${title} ao carrinho`}>
        Adicionar
      </Button>
    </div>
  );
};
export default ProductCard;