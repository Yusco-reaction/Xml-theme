import React, { useState } from 'react';
import {
  COLOR_SWATCH_MAP,
  Product,
  formatPrice,
  getEffectivePrice,
} from '../data/products';
import { CartIcon, HeartIcon } from './Icons';

interface ProductCardProps {
  product: Product;
  variant?: 'featured' | 'grid' | 'popular';
  isLiked: boolean;
  onToggleLike: (id: string) => void;
  onOpen: (product: Product, selectedSize?: string, selectedColor?: string) => void;
  onQuickAdd: (product: Product, selectedSize: string, selectedColor: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  variant = 'grid',
  isLiked,
  onToggleLike,
  onOpen,
  onQuickAdd,
}) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]?.label ?? '');
  const [selectedColor, setSelectedColor] = useState(product.colors[0] ?? '');
  const [adding, setAdding] = useState(false);

  const { finalPrice, originalPrice, hasDiscount } = getEffectivePrice(
    product,
    variant === 'featured' ? selectedSize : undefined
  );

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (adding) return;
    setAdding(true);
    onQuickAdd(product, selectedSize, selectedColor);
    window.setTimeout(() => setAdding(false), 380);
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleLike(product.id);
  };

  const isFeatured = variant === 'featured';

  return (
    <article
      className={`tb-product-card flex flex-col cursor-pointer ${
        variant === 'popular' ? 'w-[190px] flex-none' : 'w-full'
      }`}
      onClick={() => onOpen(product, selectedSize, selectedColor)}
    >
      {/* Thumbnail with signature concave top-left & bottom-right pockets */}
      <div className={isFeatured ? 'tb-thumb-featured' : 'tb-thumb-card'}>
        <img
          src={product.images[0]}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="tb-thumb-img object-cover"
          loading={isFeatured ? 'eager' : 'lazy'}
        />

        {/* Top-left concave cutout: Wishlist / Heart button */}
        <div
          className={`tb-corner-top-left ${isLiked ? 'tb-is-liked' : ''} ${
            isFeatured ? 'tb-always-visible' : ''
          }`}
        >
          <button
            type="button"
            aria-label={isLiked ? `Remove ${product.title} from favorites` : `Save ${product.title}`}
            onClick={handleLike}
            className="tb-layer-btn"
            style={isLiked ? { color: 'var(--main-color)' } : undefined}
          >
            <HeartIcon size={20} filled={isLiked} />
          </button>
        </div>

        {/* Bottom-right concave cutout: Add to Cart button */}
        <div className="tb-corner-bottom-right">
          <button
            type="button"
            aria-label={`Add ${product.title} to cart`}
            onClick={handleQuickAdd}
            className="tb-ticker-btn"
          >
            {adding ? <span className="tb-spinner" /> : <CartIcon size={20} />}
          </button>
        </div>
      </div>

      {/* Info block */}
      <div className="flex flex-col gap-1 pt-3.5 pb-1 w-full">
        {!isFeatured && (
          <span className="text-[11px] font-medium text-[#bebfbc] leading-none">
            {product.productType === 'digital' ? 'Digital' : 'Hardware'} · {product.categories[0]}
          </span>
        )}
        <h3
          className={`font-medium leading-snug text-[#f1f1f1] ${
            isFeatured ? 'text-[18px] font-bold' : 'text-[14px]'
          }`}
        >
          {product.title}
        </h3>

        <div className="flex items-baseline flex-wrap gap-2">
          <span
            className={`font-bold text-[#d1ea2b] tabular-nums ${
              isFeatured ? 'text-[24px] leading-tight' : 'text-[16px]'
            }`}
          >
            {formatPrice(finalPrice)}
          </span>
          {hasDiscount && (
            <span
              className={`text-[#bebfbc] line-through tabular-nums ${
                isFeatured ? 'text-[16px]' : 'text-[12px]'
              }`}
            >
              {formatPrice(originalPrice)}
            </span>
          )}
        </div>

        {/* Interactive Option & Finish swatches on Featured product card */}
        {isFeatured && (
          <div
            className="flex flex-col gap-4 mt-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-2">
              <span className="text-[13px] font-medium text-[#bebfbc]">
                {product.optionLabel}: <strong className="text-[#f1f1f1]">{selectedSize}</strong>
              </span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const parts = size.label.split(' ');
                  return (
                    <button
                      key={size.label}
                      type="button"
                      onClick={() => setSelectedSize(size.label)}
                      className={`tb-size-option ${selectedSize === size.label ? 'selected' : ''}`}
                    >
                      <span className="text-[13px] font-semibold leading-none">{parts[0]}</span>
                      {parts[1] && (
                        <span className="text-[10px] leading-none mt-1 opacity-80">{parts[1]}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-[13px] font-medium text-[#bebfbc]">
                {product.colorLabel}: <strong className="text-[#f1f1f1]">{selectedColor}</strong>
              </span>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((color) => {
                  const hex = COLOR_SWATCH_MAP[color] ?? '#9e9e9e';
                  return (
                    <button
                      key={color}
                      type="button"
                      aria-label={`Select ${product.colorLabel.toLowerCase()} ${color}`}
                      title={color}
                      onClick={() => setSelectedColor(color)}
                      className={`tb-color-option ${selectedColor === color ? 'selected' : ''}`}
                      style={{ backgroundColor: hex }}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
