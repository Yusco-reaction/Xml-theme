import { useEffect, useMemo, useState } from 'react';
import {
  ALL_CATEGORIES,
  CartItem,
  FEATURED_PRODUCT_ID,
  POPULAR_PRODUCT_IDS,
  PRODUCTS,
  Product,
  STORE_CONFIG,
  getEffectivePrice,
} from './data/products';
import {
  AppleLogoIcon,
  BellIcon,
  CartIcon,
  HeartIcon,
  HomeIcon,
  SearchIcon,
  SlidersIcon,
} from './components/Icons';
import { ProductCard } from './components/ProductCard';
import { FeaturedCarousel } from './components/FeaturedCarousel';
import {
  CartModal,
  EmailModal,
  MenuDrawer,
  ProductModal,
  ShareModal,
} from './components/Modals';

const CART_STORAGE_KEY = 'takebrand_cart_v2';
const LIKES_STORAGE_KEY = 'takebrand_likes_v2';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [showAllPosts, setShowAllPosts] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [likedIds, setLikedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(LIKES_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [activeProductModal, setActiveProductModal] = useState<{
    product: Product;
    size?: string;
    color?: string;
  } | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [emailOpen, setEmailOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(likedIds));
    } catch {
      // ignore storage quota errors
    }
  }, [likedIds]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2000);
  };

  const featuredProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === FEATURED_PRODUCT_ID) ?? PRODUCTS[0],
    []
  );

  const carouselProducts = useMemo(
    () => [
      featuredProduct,
      ...PRODUCTS.filter((p) => p.id !== featuredProduct.id),
    ],
    [featuredProduct]
  );

  const featuredGridProducts = useMemo(
    () => [
      featuredProduct,
      ...PRODUCTS.filter((p) => p.id !== featuredProduct.id).sort(
        (a, b) => b.discountPercent - a.discountPercent
      ),
    ].slice(0, 3),
    [featuredProduct]
  );

  const popularProducts = useMemo(
    () =>
      POPULAR_PRODUCT_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
        (p): p is Product => Boolean(p)
      ),
    []
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'All' || product.categories.includes(activeCategory);
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        product.title.toLowerCase().includes(q) ||
        product.categories.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, activeCategory]);

  const isSearchingOrFiltering = searchQuery.trim() !== '' || activeCategory !== 'All';
  const visibleNewProducts = isSearchingOrFiltering
    ? filteredProducts
    : showAllPosts
      ? filteredProducts
      : filteredProducts.slice(0, 6);
  const hasMorePosts = !isSearchingOrFiltering && !showAllPosts && filteredProducts.length > 6;

  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleToggleLike = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleAddToCart = (
    product: Product,
    size: string,
    color: string,
    qty = 1
  ) => {
    const chosenSize = size || product.sizes[0]?.label || '';
    const chosenColor = color || product.colors[0] || '';
    const { finalPrice, originalPrice } = getEffectivePrice(product, chosenSize);
    const key = `${product.id}__${chosenSize}__${chosenColor}`;

    setCart((prev) => {
      const idx = prev.findIndex((i) => i.key === key);
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          title: product.title,
          image: product.images[0],
          size: chosenSize,
          color: chosenColor,
          unitPrice: finalPrice,
          originalPrice,
          quantity: qty,
        },
      ];
    });
    showToast(`Added ${product.title} to cart`);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#121517] text-[#f1f1f1]">
      <div className="tb-container pb-28 sm:pb-32">
        {/* Header / Profile */}
        <header className="relative flex items-center justify-between gap-4 z-10">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setEmailOpen(true)}
              aria-label="Open store updates"
              className="tb-image-profile cursor-pointer border-0 p-0 shrink-0"
            >
              <img
                src={STORE_CONFIG.profileImage}
                alt={STORE_CONFIG.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </button>
            <div className="flex flex-col items-start gap-1.5 min-w-0">
              <p className="text-[14px] leading-none text-[#f1f1f1]/70 m-0">
                {STORE_CONFIG.caption}
              </p>
              <h1 className="text-[24px] font-bold leading-none text-[#f1f1f1] m-0 truncate">
                {STORE_CONFIG.name}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              aria-label="Share this Store"
              onClick={() => setShareOpen(true)}
              className="tb-metallic-btn"
            >
              <HeartIcon size={22} />
            </button>
            <button
              type="button"
              aria-label="Notifications and updates"
              onClick={() => setEmailOpen(true)}
              className="tb-metallic-btn"
            >
              <BellIcon size={22} />
              <i className="tb-icon-bell" aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex flex-col gap-6 mt-2">
          {/* Search Bar */}
          <div className="flex flex-col gap-3">
            <form
              className="tb-search-box"
              onSubmit={(e) => {
                e.preventDefault();
                handleScrollToSection('new-product');
              }}
              role="search"
            >
              <button
                type="button"
                aria-label="Browse categories"
                onClick={() => handleScrollToSection('category-filters')}
                className={`p-1.5 mr-2 rounded-lg transition-colors cursor-pointer bg-transparent border-0 flex items-center justify-center ${
                  activeCategory !== 'All'
                    ? 'text-[#d1ea2b]'
                    : 'text-[#f1f1f1]/80 hover:text-[#f1f1f1]'
                }`}
              >
                <SlidersIcon size={16} />
              </button>
              <input
                type="search"
                aria-label="Search products"
                autoComplete="off"
                placeholder="Search themes, templates, gadgets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-full bg-transparent border-0 outline-none text-[#f1f1f1] placeholder:text-[#f1f1f1] text-[15px]"
              />
              <button
                type="submit"
                aria-label="Search"
                className="tb-search-button"
              >
                <SearchIcon size={20} />
              </button>
            </form>
          </div>

          {/* Featured Product Carousel (always visible even when a category is selected) */}
          <FeaturedCarousel
            products={carouselProducts}
            likedIds={likedIds}
            onToggleLike={handleToggleLike}
            onOpen={(product, size, color) =>
              setActiveProductModal({ product, size, color })
            }
            onQuickAdd={(product, size, color) =>
              handleAddToCart(product, size, color, 1)
            }
          />

          {/* Category Filter Section */}
          <nav
            id="category-filters"
            aria-label="Product categories"
            className="flex items-center gap-2.5 overflow-x-auto tb-no-scrollbar py-1"
          >
            {ALL_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(category)}
                  className={`h-11 px-5 rounded-full text-[14px] whitespace-nowrap shrink-0 border-0 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#d1ea2b] text-[#030403] font-bold'
                      : 'bg-[#303333] text-[#f1f1f1] font-medium hover:bg-[#3d4141]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </nav>

          {/* New Product Grid */}
          <section id="new-product" className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[16px] font-bold leading-snug text-[#f1f1f1] m-0">
                {isSearchingOrFiltering ? `Search Results (${filteredProducts.length})` : 'New Product'}
              </h2>
              {isSearchingOrFiltering && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('All');
                  }}
                  className="text-[13px] font-medium text-[#d1ea2b] hover:underline bg-transparent border-0 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {visibleNewProducts.length === 0 ? (
              <div className="py-10 text-center rounded-[20px] bg-[#1c2020] text-[#bebfbc] text-[14px]">
                No results found
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {visibleNewProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    variant="grid"
                    isLiked={likedIds.includes(product.id)}
                    onToggleLike={handleToggleLike}
                    onOpen={(p, size, color) =>
                      setActiveProductModal({ product: p, size, color })
                    }
                    onQuickAdd={(p, size, color) =>
                      handleAddToCart(p, size, color, 1)
                    }
                  />
                ))}
              </div>
            )}

            {/* More posts pager button */}
            {!isSearchingOrFiltering && (
              <div className="flex justify-center pt-2">
                {hasMorePosts ? (
                  <button
                    type="button"
                    onClick={() => setShowAllPosts(true)}
                    className="min-h-[40px] px-6 py-2 rounded-[12px] bg-[#d1ea2b] text-[#030403] text-[14px] font-semibold cursor-pointer border-0 transition-transform hover:scale-[1.03]"
                  >
                    More posts
                  </button>
                ) : (
                  <span className="min-h-[40px] px-6 py-2 rounded-[8px] bg-[#9baaaf]/12 text-[#bebfbc] text-[14px] inline-flex items-center justify-center">
                    No more posts
                  </span>
                )}
              </div>
            )}
          </section>

          {/* Popular Product Horizontal Carousel */}
          <section className="flex flex-col gap-4 pt-2">
            <h2 className="text-[16px] font-bold leading-snug text-[#f1f1f1] m-0">
              Popular Product
            </h2>
            <div className="flex items-start gap-4 overflow-x-auto tb-no-scrollbar pb-1">
              {popularProducts.map((product) => (
                <ProductCard
                  key={`pop-${product.id}`}
                  product={product}
                  variant="popular"
                  isLiked={likedIds.includes(product.id)}
                  onToggleLike={handleToggleLike}
                  onOpen={(p, size, color) =>
                    setActiveProductModal({ product: p, size, color })
                  }
                  onQuickAdd={(p, size, color) =>
                    handleAddToCart(p, size, color, 1)
                  }
                />
              ))}
            </div>
          </section>

          {/* Featured Products Section below Popular Product */}
          <section id="featured-products" className="flex flex-col gap-4 pt-2">
            <h2 className="text-[16px] font-bold leading-snug text-[#f1f1f1] m-0">
              Featured Products
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {featuredGridProducts.map((product, idx) => (
                <div
                  key={`feat-grid-${product.id}`}
                  className={idx === 0 ? 'col-span-2 sm:col-span-1' : ''}
                >
                  <ProductCard
                    product={product}
                    variant="grid"
                    isLiked={likedIds.includes(product.id)}
                    onToggleLike={handleToggleLike}
                    onOpen={(p, size, color) =>
                      setActiveProductModal({ product: p, size, color })
                    }
                    onQuickAdd={(p, size, color) =>
                      handleAddToCart(p, size, color, 1)
                    }
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Copyright Pill */}
          <div className="flex justify-center my-4">
            <div className="tb-copyright-pill">
              <AppleLogoIcon size={18} />
              <span>
                Theme by{' '}
                <a
                  href="https://www.temabanua.com"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="text-[#d1ea2b] hover:underline"
                >
                  Temabanua
                </a>
              </span>
            </div>
          </div>
        </main>
      </div>

      {/* Floating Bottom Navigation Dock */}
      <footer className="tb-bottom-dock" role="contentinfo">
        <div className="tb-bottom-dock-inner">
          <div className="tb-nav-theme">
            <ul className="flex items-center justify-around w-full m-0 p-0 list-none">
              <li>
                <button
                  type="button"
                  aria-label="Open menu"
                  onClick={() => setMenuOpen(true)}
                  className="tb-nav-btn"
                >
                  <HomeIcon size={24} />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  aria-label="Share store"
                  onClick={() => setShareOpen(true)}
                  className="tb-nav-btn"
                >
                  <HeartIcon size={24} />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  aria-label="Open cart"
                  onClick={() => setCartOpen(true)}
                  className="tb-nav-btn"
                >
                  <CartIcon size={24} />
                  <span className="tb-cart-badge">{totalCartItems}</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  aria-label="Open updates"
                  onClick={() => setEmailOpen(true)}
                  className="tb-nav-btn"
                >
                  <BellIcon size={24} />
                  <i className="tb-icon-bell" style={{ top: 4, right: 8 }} aria-hidden="true" />
                </button>
              </li>
            </ul>
          </div>
        </div>
      </footer>

      {/* Toast Feedback */}
      {toast && (
        <div
          role="status"
          className="fixed top-5 left-1/2 -translate-x-1/2 z-[140] px-4 py-2.5 rounded-full bg-[#d1ea2b] text-[#030403] text-[13px] font-bold shadow-lg whitespace-nowrap"
        >
          {toast}
        </div>
      )}

      {/* Interactive Modals */}
      <ProductModal
        product={activeProductModal?.product ?? null}
        initialSize={activeProductModal?.size}
        initialColor={activeProductModal?.color}
        isLiked={
          activeProductModal
            ? likedIds.includes(activeProductModal.product.id)
            : false
        }
        cartCount={totalCartItems}
        onToggleLike={handleToggleLike}
        onOpenCart={() => setCartOpen(true)}
        onOpenNotifications={() => setEmailOpen(true)}
        onClose={() => setActiveProductModal(null)}
        onAddToCart={handleAddToCart}
      />

      <CartModal
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      <ShareModal open={shareOpen} onClose={() => setShareOpen(false)} />
      <EmailModal open={emailOpen} onClose={() => setEmailOpen(false)} />
      <MenuDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onScrollToSection={handleScrollToSection}
      />
    </div>
  );
}
