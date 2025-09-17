import React from 'react';
import styled, { keyframes } from 'styled-components';
import { Card } from './ProductCard';

const loadingAnimation = keyframes`
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
`;

const SkeletonBase = styled.div`
  background: linear-gradient(90deg, ${({ theme }) => theme.border} 25%, ${({ theme }) => theme.background} 50%, ${({ theme }) => theme.border} 75%);
  background-size: 200% 100%;
  animation: ${loadingAnimation} 1.5s infinite;
  border-radius: ${({ theme }) => theme.radius};
  height: 100%;
`;

const SkeletonImage = styled(SkeletonBase)`
  padding-top: 100%;
`;

const SkeletonTitle = styled(SkeletonBase)`
  height: 1.2em;
  width: 80%;
  margin-top: ${({ theme }) => theme.space.md};
`;

const SkeletonPrice = styled(SkeletonBase)`
  height: 1.5em;
  width: 60%;
  margin-top: ${({ theme }) => theme.space.sm};
`;

const SkeletonRating = styled(SkeletonBase)`
  height: 1em;
  width: 40%;
  margin-top: ${({ theme }) => theme.space.sm};
`;

const SkeletonTag = styled(SkeletonBase)`
  height: 1em;
  width: 30%;
  margin-top: ${({ theme }) => theme.space.sm};
`;

const SkeletonButton = styled(SkeletonBase)`
  height: 40px;
  margin-top: ${({ theme }) => theme.space.md};
`;

const Skeleton = () => (
  <Card>
    <SkeletonImage />
    <div style={{ padding: '8px 0', display: 'flex', flexDirection: 'column' }}>
      <SkeletonTitle />
      <SkeletonPrice />
      <SkeletonRating />
      <SkeletonTag />
    </div>
    <SkeletonButton />
  </Card>
);
export default Skeleton;