import React from 'react';

const ProductStats = ({ products }) => {
  const totalCount = products.length;
  const inStockCount = products.filter(p => p.inStock).length;
  const averageRating = 
    totalCount > 0
      ? (products.reduce((sum, p) => sum + p.rating, 0) / totalCount).toFixed(2)
      : 0;

  return (
    <div className="product-stats">
      <p>Общее количество товаров: {totalCount}</p>
      <p>Товары в наличии: {inStockCount}</p>
      <p>Средний рейтинг: {averageRating}</p>
    </div>
  );
};

export default ProductStats;