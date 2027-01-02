// frontend/src/Library/ProductGrid.jsx
import React from 'react';
import { ProductCard } from './ProductCard';

export const ProductGrid = ({
  products = [],
  viewMode = 'grid',
  onMakeOffer,
  onAddToCart,
  isOwner = false
}) => (
  <div
    className={
      viewMode === 'grid'
        ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
        : 'space-y-4'
    }
  >
    {products.map((product) => (
      <ProductCard
        key={product.id}
        product={product}
        viewMode={viewMode}
        onMakeOffer={onMakeOffer}
        onAddToCart={onAddToCart}
        isOwner={isOwner}
      />
    ))}
  </div>
);

export default ProductGrid;
