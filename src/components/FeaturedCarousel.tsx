import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  COLOR_SWATCH_MAP,
  Product,
  formatPrice,
  getEffectivePrice,
} from '../data/products';
import { CartIcon, HeartIcon } from './Icons';

interface FeaturedCarouselProps {
  products: Product[];
  likedIds: string[];
  onToggleLike: (id: string) => void;
  onOpen: (product: Product, selectedSize: string, selectedColor: string) => void;
  onQuickAdd: (product: Product, selectedSize: string, selectedColor: string) => void;
}

export const FeaturedCarousel: React.FC<FeaturedCarouselProps> = ({
  products,
  likedIds,
  onToggleLike,
  onOpen,
  onQuickAdd,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [addingId, setAddingId] = useState<string | null>(null);
  const [selections, setSelections] = useState<Record<string, { size: string; color: string }>>(() => {
    const initial: Record<string, { size: string; color: string }> = {};
    for (const p of products) {
      initial[p.id] = {
        size: p.sizes[0]?.label ?? '',
        color: p.colors[0] ?? '',
      };
    }
    return initial;
  });

  const touchStartX = useRef<number | null>(null);
  const count = products.length;

  useEffect(() => {
    if (isPaused || count <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused, count]);

  if (count === 0) return null;

  const goPrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const goNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % count);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const updateSelection = (productId: string, patch: Partial<{ size: string; color: string }>) => {
    setSelections((prev) => ({
      ...prev,
      [productId]: {
        size: patch.size ?? prev[productId]?.size ?? '',
        color: patch.color ?? prev[productId]?.color ?? '',
      },
    }));
  };

  const handleQuickAdd = (e: React.MouseEvent, product: Product, size: string, color: string) => {
    e.stopPropagation();
    if (addingId === product.id) return;
    setAddingId(product.id);
    onQuickAdd(product, size, color);
    window.setTimeout(() => setAddingId((curr) => (curr === product.id ? null : curr)), 380);
  };

  const activeProduct = products[activeIndex];
  const activeSel = selections[activeProduct.id] ?? {
    size: activeProduct.sizes[0]?.label ?? '',
    color: activeProduct.colors[0] ?? '',
  };
  const isLiked = likedIds.includes(activeProduct.id);

  return (
    <section
      aria-label="Featured Product Carousel"
      className="relative w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Self-contained carousel card: image + title + price + size + color inside */}
      <div
        className="relative w-full min-h-[430px] sm:min-h-[460px] rounded-[20px] overflow-hidden select-none"
        style={{ background: 'var(--main-image-color)' }}
      >
        {/* Sliding track containing both the product image and its overlaid details */}
        <div
          className="absolute inset-0 flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {products.map((product, idx) => {
            const sel = selections[product.id] ?? {
              size: product.sizes[0]?.label ?? '',
              color: product.colors[0] ?? '',
            };
            const { finalPrice, originalPrice, hasDiscount } = getEffectivePrice(
              product,
              sel.size
            );

            return (
              <div
                key={product.id}
                className="w-full h-full flex-none relative flex flex-col justify-between cursor-pointer"
                onClick={() => onOpen(product, sel.size, sel.color)}
              >
                {/* Background hero product image */}
                <div className="absolute inset-0">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    draggable={false}
                  />
                </div>

                {/* Contrast scrim for overlaid product text & controls */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[66%] bg-gradient-to-t from-[#101213]/96 via-[#141717]/78 to-transparent"
                  aria-hidden="true"
                />

                {/* Spacer for image area */}
                <div className="flex-1" />

                {/* Overlaid product details + Option & Finish selectors */}
                <div className="relative z-[1] flex flex-col gap-3 px-4 sm:px-5 pb-4 pt-6 pr-16">
                  {/* Title & Price */}
                  <div className="flex items-baseline justify-between flex-wrap gap-x-3 gap-y-1">
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="text-[11px] font-medium uppercase tracking-wider text-[#bebfbc]">
                        {product.productType === 'digital' ? 'Digital' : 'Hardware'} · {product.categories[0]}
                      </span>
                      <h3 className="text-[20px] font-bold leading-tight text-[#f1f1f1] m-0">
                        {product.title}
                      </h3>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-[22px] font-bold leading-tight text-[#d1ea2b] tabular-nums">
                        {formatPrice(finalPrice)}
                      </span>
                      {hasDiscount && (
                        <span className="text-[14px] text-[#bebfbc] line-through tabular-nums">
                          {formatPrice(originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Option selector */}
                  <div
                    className="flex flex-col gap-1.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="text-[12px] font-medium text-[#bebfbc]">
                      {product.optionLabel}: <strong className="text-[#f1f1f1]">{sel.size}</strong>
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.sizes.map((size) => {
                        const parts = size.label.split(' ');
                        const isSelected = sel.size === size.label;
                        return (
                          <button
                            key={size.label}
                            type="button"
                            onClick={() => updateSelection(product.id, { size: size.label })}
                            className={`min-w-[52px] h-[42px] px-2.5 rounded-[10px] border-0 flex flex-col items-center justify-center cursor-pointer whitespace-nowrap transition-colors ${
                              isSelected
                                ? 'bg-[#d1ea2b] text-[#030403] font-bold'
                                : 'bg-[#303333]/90 text-[#f1f1f1] hover:bg-[#3f4343]'
                            }`}
                          >
                            <span className="text-[12px] font-semibold leading-none">
                              {parts[0]}
                            </span>
                            {parts[1] && (
                              <span className="text-[9px] leading-none mt-1 opacity-80">
                                {parts[1]}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Color/Finish selector */}
                  <div
                    className="flex items-center gap-2.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="text-[12px] font-medium text-[#bebfbc] shrink-0">
                      {product.colorLabel}: <strong className="text-[#f1f1f1]">{sel.color}</strong>
                    </span>
                    <div className="flex items-center gap-2">
                      {product.colors.map((color) => {
                        const hex = COLOR_SWATCH_MAP[color] ?? '#9e9e9e';
                        const isSelected = sel.color === color;
                        return (
                          <button
                            key={color}
                            type="button"
                            aria-label={`Select ${product.colorLabel.toLowerCase()} ${color}`}
                            title={color}
                            onClick={() => updateSelection(product.id, { color })}
                            className={`w-7 h-7 rounded-full cursor-pointer transition-transform ${
                              isSelected
                                ? 'border-2 border-[#141717] shadow-[0_0_0_2px_#d1ea2b] scale-105'
                                : 'border border-white/25 hover:scale-105'
                            }`}
                            style={{ backgroundColor: hex }}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Top-left concave cutout: Wishlist / Heart */}
        <div className="tb-corner-top-left tb-always-visible">
          <button
            type="button"
            aria-label={isLiked ? `Remove ${activeProduct.title} from favorites` : `Save ${activeProduct.title}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleLike(activeProduct.id);
            }}
            className="tb-layer-btn"
            style={isLiked ? { color: 'var(--main-color)' } : undefined}
          >
            <HeartIcon size={20} filled={isLiked} />
          </button>
        </div>

        {/* Bottom-right concave cutout: Quick Add to Cart */}
        <div className="tb-corner-bottom-right">
          <button
            type="button"
            aria-label={`Add ${activeProduct.title} to cart`}
            onClick={(e) => handleQuickAdd(e, activeProduct, activeSel.size, activeSel.color)}
            className="tb-ticker-btn"
          >
            {addingId === activeProduct.id ? <span className="tb-spinner" /> : <CartIcon size={20} />}
          </button>
        </div>

        {/* Top-center pagination dots & upper prev/next arrows */}
        {count > 1 && (
          <>
            <div
              className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10 px-2.5 py-1.5 rounded-full bg-black/35 backdrop-blur-sm"
              onClick={(e) => e.stopPropagation()}
            >
              {products.map((product, idx) => (
                <button
                  key={product.id}
                  type="button"
                  aria-label={`Show ${product.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full border-0 p-0 cursor-pointer transition-all ${
                    idx === activeIndex
                      ? 'w-5 bg-[#d1ea2b]'
                      : 'w-1.5 bg-white/35 hover:bg-white/65'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              aria-label="Previous featured product"
              onClick={goPrev}
              className="absolute left-3 top-[34%] -translate-y-1/2 w-9 h-9 rounded-full bg-black/45 hover:bg-black/70 backdrop-blur-sm text-[#f1f1f1] flex items-center justify-center border border-white/10 cursor-pointer z-10 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Next featured product"
              onClick={goNext}
              className="absolute right-3 top-[34%] -translate-y-1/2 w-9 h-9 rounded-full bg-black/45 hover:bg-black/70 backdrop-blur-sm text-[#f1f1f1] flex items-center justify-center border border-white/10 cursor-pointer z-10 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>
    </section>
  );
};
