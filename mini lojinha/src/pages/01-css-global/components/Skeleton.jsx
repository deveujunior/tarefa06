import React from 'react';
import '../styles/components.css';

const Skeleton = () => (
  <div className="product-card">
    <div className="skeleton skeleton-image"></div>
    <div className="product-info">
      <div className="skeleton skeleton-title"></div>
      <div className="skeleton skeleton-price"></div>
      <div className="skeleton skeleton-rating"></div>
      <div className="skeleton skeleton-tag"></div>
    </div>
    <div className="skeleton skeleton-button"></div>
  </div>
);
export default Skeleton;