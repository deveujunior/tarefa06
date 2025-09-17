import React from 'react';
import styled from 'styled-components';
import { Button } from './Button';

const Card = styled.div`
  background-color: ${({ theme }) => theme.cardBackground};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: ${({ theme }) => theme.radius};
  box-shadow: 0 2px 5px ${({ theme }) => theme.shadow};
  padding: ${({ theme }) => theme.space.sm};
  display: flex;
  flex-direction: column;
  transition: transform ${({ theme }) => theme.transition}, box-shadow ${({ theme }) => theme.transition}, background-color ${({ theme }) => theme.transition}, border-color ${({ theme }) => theme.transition};

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 15px ${({ theme }) => theme.shadow};
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  padding-top: 100%;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radius};
  background-color: ${({ theme }) => theme.border};
`;

const Image = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const Info = styled.div`
  padding: ${({ theme }) => theme.space.sm} 0;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
`;

const Title = styled.h3`
  font-size: 1rem;
  font-weight: bold;
  height: 2.5em;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  margin: 0;
`;

const Price = styled.p`
  font-size: 1.25rem;
  font-weight: bold;
  color: ${({ theme }) => theme.primary};
  margin-top: ${({ theme }) => theme.space.xs};
`;

const Rating = styled.div`
  color: gold;
`;

const Tag = styled.span`
  font-size: 0.75rem;
  padding: 2px 6px;
  border-radius: 4px;
  margin-top: ${({ theme }) => theme.space.sm};
  display: inline-block;
  font-weight: bold;
  background-color: ${(props) => (props.type === "Novo" ? "#28a745" : "#ffc107")};
  color: ${(props) => (props.type === "Novo" ? "white" : "#343a40")};
`;

const ProductCard = ({ product }) => {
  const { title, price, rating, tag, image } = product;

  return (
    <Card>
      <ImageContainer>
        <Image src={image} alt={`Imagem do produto ${title}`} loading="lazy" />
      </ImageContainer>
      <Info>
        <Title title={title}>{title}</Title>
        <Price>R$ {price.toFixed(2)}</Price>
        <Rating aria-label={`${rating} de 5 estrelas`}>
          {'★'.repeat(Math.round(rating))}{'☆'.repeat(5 - Math.round(rating))}
        </Rating>
        <Tag type={tag}>{tag}</Tag>
      </Info>
      <Button variant="solid" aria-label={`Adicionar ${title} ao carrinho`}>
        Adicionar
      </Button>
    </Card>
  );
};
export default ProductCard;