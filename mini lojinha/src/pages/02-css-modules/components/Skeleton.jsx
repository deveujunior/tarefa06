import React from 'react';
import styles from '../styles/Skeleton.module.css';
import cardStyles from '../styles/ProductCard.module.css';

const Skeleton = () => (
  <div className={cardStyles.productCard}>
    <div className={`${styles.skeleton} ${styles.skeletonImage}`}></div>
    <div className={cardStyles.productInfo}>
      <div className={`${styles.skeleton} ${styles.skeletonTitle}`}></div>
      <div className={`${styles.skeleton} ${styles.skeletonPrice}`}></div>
      <div className={`${styles.skeleton} ${styles.skeletonRating}`}></div>
      <div className={`${styles.skeleton} ${styles.skeletonTag}`}></div>
    </div>
    <div className={`${styles.skeleton} ${styles.skeletonButton}`}></div>
  </div>
);
export default Skeleton;