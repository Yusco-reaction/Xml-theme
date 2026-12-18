import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bitcoin,
  Copy,
  CreditCard,
  FileText,
  ImageUp,
  Landmark,
  QrCode,
  Wallet,
} from 'lucide-react';
import {
  COLOR_SWATCH_MAP,
  CartItem,
  Product,
  STORE_CONFIG,
  formatPrice,
  getEffectivePrice,
} from '../data/products';
import {
  BellIcon,
  CartIcon,
  CheckIcon,
  ChevronLeftIcon,
  CloseIcon,
  CloudDownloadIcon,
  FacebookCircleIcon,
  HeartIcon,
  LinkedInCircleIcon,
  TelegramCircleIcon,
  TwitterCircleIcon,
  WhatsAppCircleIcon,
} from './Icons';

/* ---------------- Product Detail Modal ---------------- */

interface ProductModalProps {
  product: Product | null;
  initialSize?: string;
  initialColor?: string;
  isLiked: boolean;
  cartCount: number;
  onToggleLike: (id: string) => void;
  onOpenCart: () => void;
  onOpenNotifications: () => void;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string, qty: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  initialSize,
  initialColor,
  isLiked,
  cartCount,
  onToggleLike,
  onOpenCart,
  onOpenNotifications,
  onClose,
  onAddToCart,
}) => {
  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setActiveImage(0);
      setSize(initialSize || product.sizes[0]?.label || '');
      setColor(initialColor || product.colors[0] || '');
      setQty(1);
      setJustAdded(false);
    }
  }, [product, initialSize, initialColor]);

  if (!product) return null;

  const { finalPrice, originalPrice, hasDiscount } = getEffectivePrice(product, size);

  const handleAdd = () => {
    if (adding) return;
    setAdding(true);
    setJustAdded(false);
    onAddToCart(product, size, color, qty);
    window.setTimeout(() => {
      setAdding(false);
      setJustAdded(true);
      window.setTimeout(() => setJustAdded(false), 1400);
    }, 300);
  };

  return (
    <div className="tb-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="tb-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Scrollable body with full-bleed hero image and floating top bar */}
        <div className="flex-1 min-h-0 overflow-y-auto tb-modal-scroll">
          {/* Full-bleed image viewer with floating back / wishlist / bell / cart */}
          <div className="relative w-full shrink-0 bg-[#272a2a] aspect-[4/3] sm:aspect-[16/11] flex items-center justify-center overflow-hidden">
            {/* Top floating bar */}
            <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4 z-10 pointer-events-none">
              <button
                type="button"
                aria-label="Back"
                onClick={onClose}
                className="pointer-events-auto tb-metallic-btn !w-10 !h-10 !rounded-full"
              >
                <ChevronLeftIcon size={20} />
              </button>

              <div className="pointer-events-auto flex items-center gap-2">
                <button
                  type="button"
                  aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
                  onClick={() => onToggleLike(product.id)}
                  className="tb-metallic-btn !w-10 !h-10 !rounded-full"
                  style={isLiked ? { color: 'var(--main-color)' } : undefined}
                >
                  <HeartIcon size={20} filled={isLiked} />
                </button>
                <button
                  type="button"
                  aria-label="Notifications and updates"
                  onClick={onOpenNotifications}
                  className="tb-metallic-btn !w-10 !h-10 !rounded-full"
                >
                  <BellIcon size={20} />
                  <i className="tb-icon-bell" style={{ top: 2, right: 6 }} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Open cart"
                  onClick={onOpenCart}
                  className="tb-metallic-btn !w-10 !h-10 !rounded-full"
                >
                  <CartIcon size={20} />
                  {cartCount > 0 && <span className="tb-cart-badge">{cartCount}</span>}
                </button>
              </div>
            </div>

            <img
              src={product.images[activeImage] ?? product.images[0]}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />

            {/* Pagination dots */}
            {product.images.length > 1 && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
                {product.images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    aria-label={`View image ${i + 1}`}
                    onClick={() => setActiveImage(i)}
                    className={`w-2 h-2 rounded-full border-0 p-0 cursor-pointer transition-colors ${
                      activeImage === i ? 'bg-[#d1ea2b]' : 'bg-black/50 hover:bg-black/75'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="p-5 flex flex-col gap-5">
            {/* Title, category & stacked price row */}
            <div className="flex items-end justify-between gap-4">
              <div className="flex flex-col gap-1 min-w-0">
                <span className="text-[13px] text-[#bebfbc]">
                  {product.productType === 'digital' ? 'Digital Download' : 'Physical Product'} · {product.categories[0]}
                </span>
                <h2 className="text-[22px] font-bold leading-tight text-[#f1f1f1] m-0">
                  {product.title}
                </h2>
              </div>

              <div className="flex flex-col items-end shrink-0">
                {hasDiscount && (
                  <span className="text-[13px] text-[#bebfbc] line-through tabular-nums leading-tight">
                    {formatPrice(originalPrice)}.00
                  </span>
                )}
                <span className="text-[22px] font-bold text-[#d1ea2b] tabular-nums leading-tight">
                  {formatPrice(finalPrice)}.00
                </span>
              </div>
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto tb-no-scrollbar shrink-0">
                {product.images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    className={`w-16 h-16 rounded-[12px] overflow-hidden shrink-0 border-2 cursor-pointer transition-all bg-[#1a1d1d] ${
                      activeImage === i ? 'border-[#d1ea2b]' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.title} view ${i + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

          {/* Option Selector */}
          <div className="flex flex-col gap-2">
            <span className="text-[13px] font-medium text-[#bebfbc]">
              {product.optionLabel}: <strong className="text-[#f1f1f1]">{size}</strong>
            </span>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => {
                const parts = s.label.split(' ');
                return (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => setSize(s.label)}
                    className={`tb-size-option ${size === s.label ? 'selected' : ''}`}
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

          {/* Color / Finish Selector */}
          <div className="flex flex-col gap-2">
            <span className="text-[13px] font-medium text-[#bebfbc]">
              {product.colorLabel}: <strong className="text-[#f1f1f1]">{color}</strong>
            </span>
            <div className="flex flex-wrap gap-2.5">
              {product.colors.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={`${product.colorLabel} ${c}`}
                  onClick={() => setColor(c)}
                  className={`tb-color-option ${color === c ? 'selected' : ''}`}
                  style={{ backgroundColor: COLOR_SWATCH_MAP[c] ?? '#9e9e9e' }}
                />
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="flex flex-col gap-3 text-[14px] leading-relaxed text-[#bebfbc] border-t border-white/[0.06] pt-4">
            <p>{product.description}</p>
            <ul className="list-disc pl-5 space-y-1">
              {product.deliveryNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
            <p className="font-semibold text-[#f1f1f1]">{product.careHeading}</p>
            <ol className="list-decimal pl-5 space-y-1">
              {product.careInstructions.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p>{product.extraDescription}</p>
          </div>
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="flex items-center gap-3 p-4 border-t border-white/[0.06] bg-[#1e2121] shrink-0">
          <div className="flex items-center bg-[#303333] rounded-[14px] h-12 px-1">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="w-9 h-10 flex items-center justify-center text-[#f1f1f1] font-bold text-lg cursor-pointer"
            >
              −
            </button>
            <span className="w-7 text-center text-[14px] font-semibold tabular-nums">{qty}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQty((q) => q + 1)}
              className="w-9 h-10 flex items-center justify-center text-[#f1f1f1] font-bold text-lg cursor-pointer"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="flex-1 h-12 rounded-[16px] bg-[#d1ea2b] text-[#030403] font-bold text-[14px] flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-[0.98]"
          >
            {adding ? (
              <span className="tb-spinner" />
            ) : justAdded ? (
              <>
                <CheckIcon size={16} />
                <span>Added to Cart</span>
              </>
            ) : (
              <>
                <CartIcon size={18} />
                <span>Add to Cart · {formatPrice(finalPrice * qty)}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

/* ---------------- Cart / Checkout / Payment Modal ---------------- */

interface CartModalProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

type CheckoutStep = 'cart' | 'checkout' | 'payment' | 'payment-detail' | 'done';

interface UploadedProof {
  name: string;
  size: number;
  type: string;
  previewUrl: string | null;
}

function getPaymentIcon(methodId: string) {
  switch (methodId) {
    case 'banktransfer':
      return <Landmark size={20} strokeWidth={2} />;
    case 'wallet':
      return <Wallet size={20} strokeWidth={2} />;
    case 'qris':
      return <QrCode size={20} strokeWidth={2} />;
    case 'paypal':
      return <CreditCard size={20} strokeWidth={2} />;
    case 'crypto':
      return <Bitcoin size={20} strokeWidth={2} />;
    default:
      return <Landmark size={20} strokeWidth={2} />;
  }
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const CartModal: React.FC<CartModalProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [step, setStep] = useState<CheckoutStep>('cart');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [agree, setAgree] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(STORE_CONFIG.paymentMethods[0].id);
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);
  const [paymentProof, setPaymentProof] = useState<UploadedProof | null>(null);
  const [proofError, setProofError] = useState<string | null>(null);
  const [orderSnapshot, setOrderSnapshot] = useState<{
    methodTitle: string;
    total: number;
    proofName: string;
    proofPreviewUrl: string | null;
    proofIsImage: boolean;
    whatsappUrl: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setStep('cart');
      setProofError(null);
    }
  }, [open]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const canContinueCheckout = name.trim() !== '' && email.trim() !== '' && address.trim() !== '' && agree;
  const activePayment =
    STORE_CONFIG.paymentMethods.find((p) => p.id === selectedPayment) ??
    STORE_CONFIG.paymentMethods[0];

  const handleCopy = (val: string) => {
    navigator.clipboard?.writeText(val).catch(() => undefined);
    setCopiedAccount(val);
    window.setTimeout(() => setCopiedAccount(null), 1800);
  };

  const handleSelectPayment = (methodId: string) => {
    setSelectedPayment(methodId);
    setProofError(null);
  };

  const handleProofFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setProofError(null);

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        setPaymentProof({
          name: file.name,
          size: file.size,
          type: file.type,
          previewUrl: typeof reader.result === 'string' ? reader.result : null,
        });
      };
      reader.readAsDataURL(file);
    } else {
      setPaymentProof({
        name: file.name,
        size: file.size,
        type: file.type,
        previewUrl: null,
      });
    }
    e.target.value = '';
  };

  const handleRemoveProof = () => {
    setPaymentProof(null);
    setProofError(null);
  };

  const handleFinishOrder = () => {
    if (!paymentProof) {
      setProofError('Please upload proof of payment (image or receipt) before confirming.');
      return;
    }
    const whatsappSummary = encodeURIComponent(
      `Hello ${STORE_CONFIG.name}!\nOrder from: ${name}\nEmail: ${email}\nAddress: ${address}\nPayment: ${activePayment.title}\nPayment Proof: ${paymentProof.name}\n\nItems:\n${items
        .map((i) => `- ${i.title} (${i.size}, ${i.color}) x${i.quantity} = ${formatPrice(i.unitPrice * i.quantity)}`)
        .join('\n')}\nTotal: $${subtotal.toFixed(2)}`
    );
    setOrderSnapshot({
      methodTitle: activePayment.title,
      total: subtotal,
      proofName: paymentProof.name,
      proofPreviewUrl: paymentProof.previewUrl,
      proofIsImage: paymentProof.type.startsWith('image/'),
      whatsappUrl: `https://wa.me/${STORE_CONFIG.whatsappNumber.replace(/\D/g, '')}?text=${whatsappSummary}`,
    });
    setStep('done');
    setPaymentProof(null);
    onClearCart();
  };

  const detailLabels =
    activePayment.id === 'banktransfer'
      ? { label: 'Bank', account: 'Account Number', name: 'Account Name' }
      : activePayment.id === 'wallet'
        ? { label: 'Wallet', account: 'Account Number', name: 'Account Name' }
        : activePayment.id === 'paypal'
          ? { label: 'Method', account: 'Username', name: 'Account Name' }
          : { label: 'Network', account: 'Address', name: 'Account Name' };

  return (
    <div className="tb-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="tb-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        {step === 'payment-detail' ? (
          <div className="flex items-center justify-between px-5 h-16 shrink-0">
            <button
              type="button"
              onClick={() => {
                setProofError(null);
                setStep('payment');
              }}
              className="inline-flex items-center gap-2.5 text-[15px] font-medium text-[#f1f1f1] hover:text-[#d1ea2b] transition-colors bg-transparent border-0 p-0 cursor-pointer"
            >
              <ArrowLeft size={18} />
              <span>Back to Checkout</span>
            </button>
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#303333] hover:bg-[#3d4040] flex items-center justify-center text-[#f1f1f1] cursor-pointer transition-colors"
            >
              <CloseIcon size={12} />
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between px-5 h-16 border-b border-white/[0.06] shrink-0">
            <p className="text-[16px] font-semibold text-[#f1f1f1]">
              {step === 'cart' && 'Your Cart'}
              {step === 'checkout' && 'Checkout'}
              {step === 'payment' && 'How would you like to pay?'}
              {step === 'done' && 'Order Confirmed'}
            </p>
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#303333] hover:bg-[#3d4040] flex items-center justify-center text-[#f1f1f1] cursor-pointer transition-colors"
            >
              <CloseIcon size={12} />
            </button>
          </div>
        )}

        {/* Body */}
        <div className="overflow-y-auto tb-modal-scroll p-5 flex flex-col gap-4 flex-1 min-h-0">
          {step === 'cart' && (
            <>
              {items.length === 0 ? (
                <div className="py-12 text-center flex flex-col items-center gap-3 text-[#bebfbc]">
                  <div className="w-14 h-14 rounded-2xl bg-[#303333] flex items-center justify-center">
                    <CartIcon size={26} />
                  </div>
                  <p className="text-[15px] font-medium text-[#f1f1f1]">Your cart is empty</p>
                  <p className="text-[13px]">Tap the cart button on any product to add it here.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {items.map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center gap-3 p-3 rounded-[18px] bg-[#1b1e1e] border border-white/[0.06]"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-[12px] object-cover bg-[#303333] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-[14px] font-semibold text-[#f1f1f1] truncate">{item.title}</p>
                        <p className="text-[12px] text-[#bebfbc] mt-0.5">
                          {item.size} · {item.color}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[14px] font-bold text-[#d1ea2b] tabular-nums">
                            {formatPrice(item.unitPrice)}
                          </span>
                          {item.originalPrice > item.unitPrice && (
                            <span className="text-[11px] text-[#bebfbc] line-through tabular-nums">
                              {formatPrice(item.originalPrice)}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          className="text-[11px] text-[#bebfbc] hover:text-[#f1f1f1] cursor-pointer"
                        >
                          Remove
                        </button>
                        <div className="flex items-center bg-[#303333] rounded-[10px] h-8">
                          <button
                            type="button"
                            aria-label="Decrease"
                            onClick={() => onUpdateQty(item.key, -1)}
                            className="w-7 h-8 flex items-center justify-center text-[#f1f1f1] cursor-pointer"
                          >
                            −
                          </button>
                          <span className="w-6 text-center text-[13px] font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase"
                            onClick={() => onUpdateQty(item.key, 1)}
                            className="w-7 h-8 flex items-center justify-center text-[#f1f1f1] cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (canContinueCheckout) setStep('payment');
              }}
            >
              <label className="flex flex-col gap-1.5 text-[13px] text-[#f1f1f1]">
                <span>
                  Name <em className="text-[#d1ea2b] not-italic">*</em>
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="tb-input"
                  placeholder="Your full name"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-[13px] text-[#f1f1f1]">
                <span>
                  Email <em className="text-[#d1ea2b] not-italic">*</em>
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="tb-input"
                  placeholder="you@example.com"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-[13px] text-[#f1f1f1]">
                <span>
                  Address / Delivery Note <em className="text-[#d1ea2b] not-italic">*</em>
                </span>
                <textarea
                  required
                  rows={4}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="tb-input resize-none"
                  placeholder="Delivery email (for digital items) or shipping address"
                />
              </label>

              <label className="flex items-start gap-2.5 text-[13px] text-[#bebfbc] cursor-pointer">
                <input
                  type="checkbox"
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                  className="mt-1 accent-[#d1ea2b]"
                />
                <span>
                  I agree to the <strong className="text-[#f1f1f1]">Terms & Conditions</strong> and{' '}
                  <strong className="text-[#f1f1f1]">Privacy Policy</strong>.
                </span>
              </label>
            </form>
          )}

          {step === 'payment' && (
            <div className="flex flex-col gap-3">
              {STORE_CONFIG.paymentMethods.map((method) => {
                const active = selectedPayment === method.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => handleSelectPayment(method.id)}
                    className={`w-full text-left p-4 rounded-[18px] border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#2a2f24] border-[#d1ea2b]'
                        : 'bg-[#1b1e1e] border-white/[0.06] hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-10 h-10 rounded-full bg-[#d1ea2b] text-[#030403] flex items-center justify-center shrink-0">
                          {getPaymentIcon(method.id)}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[14px] font-bold text-[#f1f1f1]">{method.title}</p>
                          <p className="text-[12px] text-[#bebfbc] mt-0.5">{method.desc}</p>
                        </div>
                      </div>
                      <span
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          active ? 'border-[#d1ea2b] bg-[#d1ea2b]' : 'border-[#bebfbc]/50'
                        }`}
                      >
                        {active && <span className="w-2 h-2 rounded-full bg-[#030403]" />}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {step === 'payment-detail' && (
            <div className="flex flex-col gap-5">
              {/* Amount & Method Icon Header */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <p className="text-[28px] font-bold leading-none text-[#f1f1f1] tabular-nums m-0">
                    ${subtotal.toFixed(2)}
                  </p>
                  <p className="text-[13px] text-[#bebfbc] m-0">{activePayment.desc}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#d1ea2b] text-[#030403] flex items-center justify-center shrink-0">
                  {getPaymentIcon(activePayment.id)}
                </div>
              </div>

              <div className="border-t border-white/[0.08]" />

              {/* Payment method specific instructions */}
              {activePayment.id === 'qris' ? (
                <div className="flex flex-col items-center gap-3">
                  <div className="bg-white p-3 rounded-[16px]">
                    <img
                      src={STORE_CONFIG.paymentQrisImage}
                      alt="QRIS Payment Code"
                      referrerPolicy="no-referrer"
                      className="w-48 h-48 object-contain"
                    />
                  </div>
                  <p className="text-[13px] text-[#bebfbc] text-center m-0">
                    Scan the QRIS code above to complete payment, then upload your payment proof below.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {activePayment.details.map((d) => (
                    <React.Fragment key={d.account}>
                      <div className="flex items-center justify-between gap-4 text-[14px]">
                        <span className="text-[#bebfbc]">{detailLabels.label}</span>
                        <span className="font-semibold text-[#f1f1f1]">{d.label}</span>
                      </div>
                      <div className="flex items-center justify-between gap-4 text-[14px]">
                        <span className="text-[#bebfbc]">{detailLabels.account}</span>
                        <button
                          type="button"
                          onClick={() => handleCopy(d.account)}
                          className="inline-flex items-center gap-2 font-semibold text-[#f1f1f1] hover:text-[#d1ea2b] transition-colors bg-transparent border-0 p-0 cursor-pointer tabular-nums"
                          title="Copy account number"
                        >
                          <span className="truncate max-w-[200px]">{d.account}</span>
                          {copiedAccount === d.account ? (
                            <CheckIcon size={14} className="text-[#d1ea2b]" />
                          ) : (
                            <Copy size={15} className="text-[#bebfbc]" />
                          )}
                        </button>
                      </div>
                      <div className="flex items-center justify-between gap-4 text-[14px]">
                        <span className="text-[#bebfbc]">{detailLabels.name}</span>
                        <span className="font-semibold text-[#f1f1f1]">{d.name}</span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              )}

              {/* Uploaded Proof Preview */}
              {paymentProof && (
                <div className="flex items-center gap-3 p-3 rounded-[14px] bg-[#1a1d1d] border border-[#d1ea2b]/40">
                  {paymentProof.previewUrl ? (
                    <img
                      src={paymentProof.previewUrl}
                      alt="Uploaded payment proof"
                      className="w-12 h-12 rounded-[10px] object-cover shrink-0 bg-[#303333]"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-[10px] bg-[#303333] text-[#d1ea2b] flex items-center justify-center shrink-0">
                      <FileText size={20} />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-[#f1f1f1] truncate">
                      {paymentProof.name}
                    </p>
                    <p className="text-[11px] text-[#d1ea2b] tabular-nums">
                      {formatFileSize(paymentProof.size)} · Ready to submit
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleRemoveProof}
                    className="text-[12px] font-medium text-[#bebfbc] hover:text-[#f1f1f1] bg-transparent border-0 cursor-pointer shrink-0"
                  >
                    Remove
                  </button>
                </div>
              )}

              {proofError && (
                <p className="text-[12px] text-[#ff8a80] text-center m-0">{proofError}</p>
              )}

              {/* Hidden File Input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf"
                onChange={handleProofFileChange}
                className="hidden"
              />
            </div>
          )}

          {step === 'done' && (
            <div className="py-6 text-center flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-[#d1ea2b] text-[#030403] flex items-center justify-center">
                <CheckIcon size={22} />
              </div>
              <h4 className="text-[18px] font-bold text-[#f1f1f1]">Thank you for your order!</h4>
              <p className="text-[14px] text-[#bebfbc] max-w-xs">
                We received your payment proof for{' '}
                <strong className="text-[#f1f1f1]">{orderSnapshot?.methodTitle}</strong>. Your order
                and link will be verified shortly.
              </p>

              {orderSnapshot && (
                <div className="w-full flex items-center gap-3 p-3 rounded-[14px] bg-[#1b1e1e] border border-white/[0.08] text-left">
                  {orderSnapshot.proofIsImage && orderSnapshot.proofPreviewUrl ? (
                    <img
                      src={orderSnapshot.proofPreviewUrl}
                      alt="Submitted payment proof"
                      className="w-12 h-12 rounded-[10px] object-cover shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-[10px] bg-[#303333] text-[#d1ea2b] flex items-center justify-center shrink-0">
                      <FileText size={20} />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-[#f1f1f1] truncate">
                      {orderSnapshot.proofName}
                    </p>
                    <p className="text-[11px] text-[#bebfbc] tabular-nums">
                      Proof submitted · ${orderSnapshot.total.toFixed(2)}
                    </p>
                  </div>
                </div>
              )}

              <a
                href={orderSnapshot?.whatsappUrl ?? '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 px-5 h-11 rounded-[14px] bg-[#00E676] text-[#030403] font-bold text-[14px] inline-flex items-center gap-2"
              >
                Send to WhatsApp
              </a>
            </div>
          )}
        </div>

        {/* Footer action */}
        {step === 'cart' && items.length > 0 && (
          <div className="p-4 border-t border-white/[0.06] bg-[#1e2121] shrink-0">
            <button
              type="button"
              onClick={() => setStep('checkout')}
              className="w-full h-12 rounded-[16px] bg-[#d1ea2b] text-[#030403] font-bold text-[14px] flex items-center justify-between px-5 cursor-pointer"
            >
              <span className="tabular-nums">{totalCount} items</span>
              <span>Checkout</span>
              <span className="tabular-nums">{formatPrice(subtotal)}</span>
            </button>
          </div>
        )}

        {step === 'checkout' && (
          <div className="p-4 border-t border-white/[0.06] bg-[#1e2121] flex gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setStep('cart')}
              className="px-4 h-12 rounded-[16px] bg-[#303333] text-[#f1f1f1] font-semibold text-[14px] cursor-pointer"
            >
              Back
            </button>
            <button
              type="button"
              disabled={!canContinueCheckout}
              onClick={() => setStep('payment')}
              className={`flex-1 h-12 rounded-[16px] font-bold text-[14px] transition-opacity ${
                canContinueCheckout
                  ? 'bg-[#d1ea2b] text-[#030403] cursor-pointer'
                  : 'bg-[#d1ea2b]/40 text-[#030403]/60 cursor-not-allowed'
              }`}
            >
              Continue to Payment
            </button>
          </div>
        )}

        {step === 'payment' && (
          <div className="p-4 border-t border-white/[0.06] bg-[#1e2121] flex gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setStep('checkout')}
              className="px-4 h-12 rounded-[16px] bg-[#303333] text-[#f1f1f1] font-semibold text-[14px] cursor-pointer"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => {
                setProofError(null);
                setStep('payment-detail');
              }}
              className="flex-1 h-12 rounded-[16px] bg-[#d1ea2b] text-[#030403] font-bold text-[14px] cursor-pointer"
            >
              Continue · ${subtotal.toFixed(2)}
            </button>
          </div>
        )}

        {step === 'payment-detail' && (
          <div className="p-4 flex flex-col gap-3 shrink-0">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full h-12 rounded-[14px] bg-[#d1ea2b] text-[#030403] font-bold text-[14px] flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-[0.98]"
            >
              <ImageUp size={18} strokeWidth={2.2} />
              <span>{paymentProof ? 'Change Payment Proof' : 'Upload Payment Proof'}</span>
            </button>
            <button
              type="button"
              aria-disabled={!paymentProof}
              onClick={handleFinishOrder}
              className={`w-full h-12 rounded-[14px] font-bold text-[14px] flex items-center justify-center transition-all ${
                paymentProof
                  ? 'bg-[#d1ea2b] text-[#030403] cursor-pointer active:scale-[0.98]'
                  : 'bg-[#d1ea2b]/45 text-[#030403]/65 cursor-not-allowed'
              }`}
            >
              Confirm Payment
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------------- Share Store Modal ---------------- */

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ open, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [flipped, setFlipped] = useState(false);

  if (!open) return null;

  const shareText = encodeURIComponent(`Take Brand — Blogger Template Neon Store | ${STORE_CONFIG.storeUrl}`);
  const encodedUrl = encodeURIComponent(STORE_CONFIG.storeUrl);

  const handleCopy = () => {
    navigator.clipboard?.writeText(STORE_CONFIG.storeUrl).catch(() => undefined);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const socialLinks = [
    { label: 'WhatsApp', href: `https://api.whatsapp.com/send?text=${shareText}`, icon: <WhatsAppCircleIcon size={34} /> },
    { label: 'Facebook', href: `https://www.facebook.com/sharer.php?u=${encodedUrl}`, icon: <FacebookCircleIcon size={34} /> },
    { label: 'Twitter', href: `https://twitter.com/intent/tweet?text=${shareText}`, icon: <TwitterCircleIcon size={34} /> },
    { label: 'Linkedin', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`, icon: <LinkedInCircleIcon size={34} /> },
    { label: 'Telegram', href: `https://t.me/share/url?url=${encodedUrl}&text=${shareText}`, icon: <TelegramCircleIcon size={34} /> },
  ];

  return (
    <div className="tb-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="tb-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 h-16 border-b border-white/[0.06] shrink-0">
          <div className="w-8" />
          <h3 className="text-[16px] font-semibold text-[#f1f1f1]">Share this Store</h3>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#303333] hover:bg-[#3d4040] flex items-center justify-center text-[#f1f1f1] cursor-pointer"
          >
            <CloseIcon size={12} />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-5 overflow-y-auto tb-modal-scroll flex-1 min-h-0">
          <div className="flex flex-col sm:flex-row items-center gap-5">
            {/* 3D flip QR card */}
            <div className="tb-qris-wrap" onClick={() => setFlipped((f) => !f)}>
              <div className={`tb-qris-box ${flipped ? 'flipped' : ''}`}>
                <div className="tb-qris-face">
                  <img
                    src={STORE_CONFIG.shareQrImage}
                    alt="Store QR Code"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain rounded-[10px]"
                  />
                </div>
                <div className="tb-qris-face tb-qris-back flex-col gap-2 bg-[#1a1d1d] border border-white/10">
                  <img
                    src={STORE_CONFIG.shareQrImage}
                    alt="QR Code"
                    referrerPolicy="no-referrer"
                    className="w-24 h-24 object-contain rounded-lg opacity-40"
                  />
                  <a
                    href={STORE_CONFIG.shareQrImage}
                    download="official-store-qr.jpg"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[12px] bg-[#d1ea2b] text-[#030403] text-[12px] font-bold"
                  >
                    <CloudDownloadIcon size={14} />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Social list */}
            <div className="flex flex-col gap-2.5 w-full flex-1">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-2 pr-4 rounded-[16px] bg-[#1a1d1d] hover:bg-[#303333] transition-colors text-[14px] font-medium text-[#f1f1f1]"
                >
                  {s.icon}
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Copy link button */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 bg-[#1a1d1d] border border-white/[0.08] rounded-[16px] p-2 pl-4">
              <input
                type="text"
                readOnly
                value={STORE_CONFIG.storeUrl}
                aria-label="Store link"
                className="flex-1 bg-transparent border-0 outline-none text-[13px] text-[#bebfbc] truncate"
              />
              <button
                type="button"
                onClick={handleCopy}
                className="px-4 h-9 rounded-[12px] bg-[#d1ea2b] text-[#030403] font-bold text-[13px] cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5"
              >
                {copied ? (
                  <>
                    <CheckIcon size={12} />
                    <span>Copied!</span>
                  </>
                ) : (
                  <span>Copy</span>
                )}
              </button>
            </div>
            {copied && (
              <p className="text-[12px] text-[#d1ea2b] text-center">Link copied to clipboard!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- Email / Subscriber Modal ---------------- */

interface EmailModalProps {
  open: boolean;
  onClose: () => void;
}

export const EmailModal: React.FC<EmailModalProps> = ({ open, onClose }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="tb-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="tb-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 h-16 border-b border-white/[0.06] shrink-0">
          <p className="text-[16px] font-semibold text-[#f1f1f1]">Widget Subscriber Email</p>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#303333] hover:bg-[#3d4040] flex items-center justify-center text-[#f1f1f1] cursor-pointer"
          >
            <CloseIcon size={12} />
          </button>
        </div>

        <div className="overflow-y-auto tb-modal-scroll flex-1 min-h-0 flex flex-col">
          <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#1a1d1d]">
            <img
              src={STORE_CONFIG.emailCoverImage}
              alt="Widget Subscriber Email"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#222525] via-[#222525]/35 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 flex flex-col gap-1">
              <h3 className="text-[18px] font-bold text-[#f1f1f1]">Widget Subscriber Email</h3>
              <p className="text-[13px] text-[#bebfbc]">
                Get early access to new themes, templates, courses, and curated tech drops.
              </p>
            </div>
          </div>

          <div className="p-5 flex flex-col gap-3">
            {subscribed ? (
              <div className="p-4 rounded-[16px] bg-[#2a2f24] border border-[#d1ea2b]/40 text-center text-[14px] text-[#d1ea2b] font-medium">
                Subscribed successfully! Check your inbox soon.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="tb-input flex-1"
                />
                <button
                  type="submit"
                  className="px-4 h-12 rounded-[14px] bg-[#303333] hover:bg-[#3d4040] text-[#f1f1f1] font-semibold text-[13px] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}

            <a
              href="https://buy.temabanua.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-12 rounded-[16px] bg-[#d1ea2b] text-[#030403] font-bold text-[14px] flex items-center justify-center transition-transform active:scale-[0.98]"
            >
              Visit site
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- Menu Drawer Modal ---------------- */

interface MenuDrawerProps {
  open: boolean;
  onClose: () => void;
  onScrollToSection: (id: string) => void;
}

export const MenuDrawer: React.FC<MenuDrawerProps> = ({ open, onClose, onScrollToSection }) => {
  if (!open) return null;

  return (
    <div className="tb-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="tb-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 h-16 border-b border-white/[0.06] shrink-0">
          <p className="text-[16px] font-semibold text-[#f1f1f1]">{STORE_CONFIG.name}</p>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#303333] hover:bg-[#3d4040] flex items-center justify-center text-[#f1f1f1] cursor-pointer"
          >
            <CloseIcon size={12} />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-6 overflow-y-auto tb-modal-scroll flex-1 min-h-0">
          <ul className="flex flex-col gap-2">
            {STORE_CONFIG.menuLinks.map((item) => {
              const isExternal = item.href.startsWith('http');
              if (isExternal) {
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block py-3 px-4 rounded-[16px] bg-[#1a1d1d] hover:bg-[#303333] text-[15px] font-semibold text-[#f1f1f1] hover:text-[#d1ea2b] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                );
              }
              return (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => {
                      const targetId = item.href.startsWith('#') ? item.href.slice(1) : 'new-product';
                      onScrollToSection(targetId);
                      onClose();
                    }}
                    className="w-full text-left py-3 px-4 rounded-[16px] bg-[#1a1d1d] hover:bg-[#303333] text-[15px] font-semibold text-[#f1f1f1] hover:text-[#d1ea2b] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="pt-4 border-t border-white/[0.06] flex flex-col gap-2">
            <h3 className="text-[16px] font-bold text-[#f1f1f1]">Get In Touch</h3>
            <p className="text-[14px] leading-relaxed text-[#bebfbc]">
              {STORE_CONFIG.contactInfo.address}
              <br />
              {STORE_CONFIG.contactInfo.email}
              <br />
              {STORE_CONFIG.contactInfo.phone}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
