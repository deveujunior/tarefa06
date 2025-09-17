import React from 'react';
import Button from './Button';

const ProductCard = ({ product }) => {
  const { title, price, rating, tag, image } = product;
  const tagColors = tag === "Novo" ? "bg-green-500 text-white" : "bg-yellow-300 text-gray-800";

  return (
    <div className="bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-lg shadow-md dark:shadow-lg p-2 flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-xl focus-within:ring-2 focus-within:ring-blue-500">
      {/* Container da Imagem: Garante a proporção 1:1 (largura = altura) */}
      <div className="relative w-full aspect-square overflow-hidden rounded-md bg-gray-200 dark:bg-zinc-700">
        <img
          // Imagem: Ocupa 100% do container e se ajusta sem distorcer
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={image}
          alt={`Imagem do produto ${title}`}
          loading="lazy"
        />
      </div>
      <div className="flex flex-col flex-grow p-2">
        <h3 className="font-bold text-base line-clamp-2" title={title}>{title}</h3>
        <p className="text-lg font-bold text-blue-500 mt-1">R$ {price.toFixed(2)}</p>
        <div className="text-yellow-400 mt-1" aria-label={`${rating} de 5 estrelas`}>
          {'★'.repeat(Math.round(rating))}{'☆'.repeat(5 - Math.round(rating))}
        </div>
        <span className={`text-xs font-bold px-1 py-0.5 rounded-sm mt-2 inline-block ${tagColors}`}>{tag}</span>
      </div>
      <Button variant="solid" aria-label={`Adicionar ${title} ao carrinho`}>Adicionar</Button>
    </div>
  );
};
export default ProductCard;