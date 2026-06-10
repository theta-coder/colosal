import React, { useState } from 'react';
import { ScreenId, CartItem, Product, Order, OrderAddress } from '../types';
import { Trash2, ShoppingBag, ArrowRight, ShieldCheck, CheckCircle2, Ticket, MapPin, Truck, Mail, Phone, Calendar, Send, Copy, AlertCircle, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

interface CartCheckoutTrackingViewProps {
  screenId: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  cart: CartItem[];
  setCart: (cart: CartItem[]) => void;
  onRemoveFromCart: (id: string) => void;
  onUpdateCartQty: (id: string, qty: number) => void;
  onClearCart: () => void;
}

export default function CartCheckoutTrackingView({
  screenId,
  onNavigate,
  cart,
  setCart,
  onRemoveFromCart,
  onUpdateCartQty,
  onClearCart
}: CartCheckoutTrackingViewProps) {
  const handleNav = (screen: ScreenId) => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    onNavigate(screen);
  };

  // ------------------------------------------------------------------------
  // CART / CHECKOUT GLOBAL BILL CALCS
  // ------------------------------------------------------------------------
  const [couponCode, setCouponCode] = useState('VELOUR10');
  const [appliedCoupon, setAppliedCoupon] = useState('VELOUR10');

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discount = appliedCoupon === 'VELOUR10' ? Math.round(subtotal * 0.1) : 0;
  const shippingCharge = subtotal > 2999 ? 0 : 199;
  const grandTotal = subtotal - discount + shippingCharge;

  // ------------------------------------------------------------------------
  // CHECKOUT INFO FORM STATE
  // ------------------------------------------------------------------------
  const [chkName, setChkName] = useState('Ahmed Khan');
  const [chkEmail, setChkEmail] = useState('ahmed@email.com');
  const [chkPhone, setChkPhone] = useState('+92 300 1234567');
  const [chkAddr1, setChkAddr1] = useState('24-B Street 5, DHA Phase 4');
  const [chkAddr2, setChkAddr2] = useState('Near DHA Sector Park');
  const [chkCity, setChkCity] = useState('Lahore');
  const [chkProvince, setChkProvince] = useState('Punjab');
  const [chkPostal, setChkPostal] = useState('54000');
  const [chkSaveAddress, setChkSaveAddress] = useState(true);

  const [chkShippingMethod, setChkShippingMethod] = useState<'Standard' | 'Express'>('Standard');
  const [chkPaymentMethod, setChkPaymentMethod] = useState<'COD' | 'JazzCash' | 'EasyPaisa' | 'Bank'>('COD');
  const [chkMobileWalletNum, setChkMobileWalletNum] = useState('+92 300 1234567');

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    // Move to Screen 9 (Confirmation status page)
    handleNav(ScreenId.ORDER_CONFIRMATION);
  };

  // ------------------------------------------------------------------------
  // MOCK TRACKING STATE
  // ------------------------------------------------------------------------
  const [trackingIdInput, setTrackingIdInput] = useState('VLR-2024-008472');
  const [trackingEmailInput, setTrackingEmailInput] = useState('ahmed@email.com');
  const [hasSearchedTrack, setHasSearchedTrack] = useState(true);

  // ------------------------------------------------------------------------
  // CONTACT US FORM STATE
  // ------------------------------------------------------------------------
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactSubject, setContactSubject] = useState('Order Issue');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
  };

  const renderBreadcrumb = (currentLabel: string) => (
    <div className="py-4 text-3xs uppercase tracking-widest text-[#C5A880] flex items-center gap-1.5 font-sans mb-6">
      <span onClick={() => handleNav(ScreenId.HOME)} className="cursor-pointer hover:text-amber-700 font-sans">Home</span>
      <span>&gt;</span>
      <span className="text-stone-850 font-bold font-sans">{currentLabel}</span>
    </div>
  );

  // ------------------------------------------------------------------------
  // SCREEN 7 — CART PAGE
  // ------------------------------------------------------------------------
  if (screenId === ScreenId.CART) {
    return (
      <div id="cart-page-wrapper" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 font-sans">
        {renderBreadcrumb('Cart')}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-150 pb-5 mb-10">
          <h1 id="cart-heading" className="text-xl md:text-2xl font-display font-semibold text-stone-900">
            Your Cart ({cart.reduce((a, b) => a + b.quantity, 0)} Items)
          </h1>
          <p className="text-5xs text-stone-500 uppercase font-bold">Review and update garments</p>
        </div>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Left Column — Cart items row details */}
            <div className="lg:col-span-2 space-y-4">
              <div className="border border-stone-150 bg-white rounded-lg p-4 md:p-6 space-y-5 shadow-xs">
                {cart.map((item) => (
                  <div key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-stone-100 last:border-b-0 last:pb-0">
                    <div className="flex items-center gap-3.5">
                      {/* Image */}
                      <img src={item.product.image} alt={item.product.name} className="h-16 w-12 object-cover object-center bg-stone-50 rounded" referrerPolicy="no-referrer" />
                      
                      <div className="space-y-0.5">
                        <h4 className="text-xs font-bold text-stone-850 line-clamp-1">{item.product.name}</h4>
                        <div className="text-4xs text-stone-500 font-medium">Color: {item.selectedColor || 'White'} | Size: {item.selectedSize}</div>
                        <span className="block text-3xs font-bold text-stone-950 font-mono">Rs. {item.product.price.toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Stepper + Total row */}
                    <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-t-0 pt-3 sm:pt-0">
                      
                      {/* Stepper */}
                      <div className="flex items-center border border-stone-305 rounded h-8 overflow-hidden bg-white w-24">
                        <button onClick={() => onUpdateCartQty(item.id, Math.max(1, item.quantity - 1))} className="flex-1 h-full hover:bg-stone-55 flex items-center justify-center text-stone-400 font-sans cursor-pointer">-</button>
                        <span className="w-8 text-center text-2xs font-bold text-stone-900">{item.quantity}</span>
                        <button onClick={() => onUpdateCartQty(item.id, item.quantity + 1)} className="flex-1 h-full hover:bg-stone-55 flex items-center justify-center text-stone-400 font-sans cursor-pointer">+</button>
                      </div>

                      {/* Total and delete */}
                      <div className="text-right whitespace-nowrap min-w-24">
                        <strong className="block text-2xs text-stone-900">Rs. {(item.product.price * item.quantity).toLocaleString()}</strong>
                        <button onClick={() => onRemoveFromCart(item.id)} className="text-5xs text-rose-500 hover:text-rose-700 font-bold uppercase hover:underline inline-flex items-center gap-0.5 mt-0.5 cursor-pointer">
                          <Trash2 className="h-3 w-3" /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center bg-[#FAF9F6]">
                <button onClick={() => handleNav(ScreenId.SHOP)} className="px-5 py-2.5 bg-white border border-stone-250 text-stone-705 font-bold text-3xs uppercase tracking-wider rounded-sm hover:bg-stone-55 cursor-pointer">
                  Continue Shopping
                </button>
                <button onClick={onClearCart} className="text-2xs text-stone-400 hover:text-stone-700 font-semibold cursor-pointer">Clear bag</button>
              </div>
            </div>

            {/* Right Column — Order Summary bill */}
            <div className="bg-white border border-stone-150 p-6 rounded-lg shadow-xs space-y-6">
              <h3 className="text-xs font-bold text-stone-900 uppercase tracking-widest border-b border-stone-100 pb-3">Order Summary</h3>
              
              <div className="text-3xs space-y-3.5 border-b border-stone-100 pb-4">
                <div className="flex items-center justify-between text-stone-500">
                  <span>Subtotal</span>
                  <span className="font-bold">Rs. {subtotal.toLocaleString()}</span>
                </div>
                {discount > 0 && (
                  <div className="flex items-center justify-between text-rose-600 font-semibold">
                    <span>Discount (Coupon VELOUR10)</span>
                    <span>- Rs. {discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-stone-500 font-sans">
                  <span>Shipping Fee</span>
                  {shippingCharge === 0 ? (
                    <span className="text-emerald-600 font-bold uppercase tracking-wider text-4xs">Free Shipment</span>
                  ) : (
                    <span>Rs. {shippingCharge.toLocaleString()}</span>
                  )}
                </div>
                <div className="flex items-center justify-between text-stone-500 font-sans">
                  <span>Estimated Sales Tax</span>
                  <span>Rs. 0</span>
                </div>
              </div>

              {/* Coupon form */}
              <div className="space-y-2">
                <span className="text-4xs uppercase tracking-wider font-bold text-stone-400 flex items-center gap-1">
                  <Ticket className="h-3 w-3 text-amber-600" /> Promotional Coupon
                </span>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    placeholder="Enter coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    className="flex-grow text-xs px-3 py-1.5 bg-stone-50 border border-stone-200 outline-none rounded text-stone-900"
                  />
                  <button
                    onClick={() => setAppliedCoupon(couponCode)}
                    className="px-4 py-1.5 bg-stone-900 text-white rounded text-3xs font-bold uppercase tracking-wider hover:bg-amber-700 cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {appliedCoupon === 'VELOUR10' && (
                  <p className="text-5xs bg-emerald-50 text-emerald-700 p-1 rounded font-semibold text-center border border-emerald-100">
                    ✓ Code <strong>VELOUR10</strong> applied: 10% Off flat savings!
                  </p>
                )}
              </div>

              {/* Final Sum paid */}
              <div className="pt-2 flex items-center justify-between font-bold text-xs uppercase text-stone-900 border-t border-stone-100 pt-4">
                <span>Grand Total</span>
                <span className="text-sm font-sans">Rs. {grandTotal.toLocaleString()}</span>
              </div>

              {/* Proceeds button */}
              <button
                id="cart-checkout-btn"
                onClick={() => handleNav(ScreenId.CHECKOUT)}
                className="w-full h-11 bg-stone-900 hover:bg-amber-700 text-white font-bold uppercase text-2xs tracking-widest rounded-sm flex items-center justify-center gap-1 cursor-pointer shadow transition-colors"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              {/* Payment Methods icons */}
              <div className="pt-4 border-t border-stone-100 text-center font-sans space-y-2 select-none">
                <p className="text-5xs text-stone-400 uppercase tracking-widest">Flexible Payments Supported</p>
                <div className="flex items-center justify-center gap-3.5 opacity-65">
                  <span className="text-4xs bg-zinc-800 text-[#FAF9F6] border border-zinc-700 px-2 py-0.5 rounded font-mono font-bold leading-none">JazzCash</span>
                  <span className="text-4xs bg-[#C5A880] text-white px-2 py-0.5 rounded font-mono font-bold leading-none">EasyPaisa</span>
                  <span className="text-4xs bg-stone-100 text-stone-800 border px-2 py-0.5 rounded font-bold leading-none whitespace-nowrap text-align cursor-pointer">Direct Bank</span>
                  <span className="text-4xs bg-emerald-600 text-white px-2 py-0.5 rounded font-bold leading-none">C.O.D</span>
                </div>
              </div>

              <p className="text-5xs text-stone-400 text-center flex items-center justify-center gap-1">
                <ShieldCheck className="h-3 w-3 text-emerald-600 inline" /> Secure integrated payment servers. Your credentials are safe.
              </p>
            </div>

          </div>
        ) : (
          /* Empty cart placeholder */
          <div className="text-center py-20 max-w-sm mx-auto">
            <ShoppingBag className="h-10 w-10 text-stone-300 mx-auto mb-4" />
            <h3 className="text-xs font-bold text-stone-750 uppercase tracking-widest">Your shopping cart is empty</h3>
            <p className="text-3xs text-stone-500 mt-1.5 mb-6">Browse our lightweight lawns and embroidered kurtas to pre-fill bags.</p>
            <button
              onClick={() => handleNav(ScreenId.SHOP)}
              className="px-6 py-2.5 bg-stone-900 text-white hover:bg-amber-700 font-bold text-3xs uppercase tracking-widest rounded-sm transition cursor-pointer"
            >
              Browse Shop Collection
            </button>
          </div>
        )}
      </div>
    );
  }

  // ------------------------------------------------------------------------
  // SCREEN 8 — CHECKOUT PAGE
  // ------------------------------------------------------------------------
  if (screenId === ScreenId.CHECKOUT) {
    return (
      <div id="checkout-page-wrapper" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 font-sans">
        {renderBreadcrumb('Cart > Checkout')}

        {/* Progress steps row */}
        <div id="checkout-steps" className="flex items-center justify-center gap-6 md:gap-12 pb-8 border-b border-stone-100 mb-10 text-center">
          <div className="flex items-center gap-1.5 text-4xs uppercase tracking-wider font-bold text-stone-400">
            <span className="h-5 w-5 bg-stone-200 text-stone-600 rounded-full flex items-center justify-center">1</span>
            <span>Bag</span>
          </div>
          <span className="text-stone-300">&rarr;</span>
          <div className="flex items-center gap-1.5 text-4xs uppercase tracking-wider font-bold text-stone-900">
            <span className="h-5 w-5 bg-amber-600 text-white rounded-full flex items-center justify-center">2</span>
            <span>Details</span>
          </div>
          <span className="text-stone-300">&rarr;</span>
          <div className="flex items-center gap-1.5 text-4xs uppercase tracking-wider font-bold text-stone-400">
            <span className="h-5 w-5 bg-stone-100 text-stone-400 rounded-full flex items-center justify-center">3</span>
            <span>Confirmation</span>
          </div>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left Column — Detailed Checkout Forms */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Sec 1: Contact details */}
            <div className="bg-white border border-stone-150 rounded-lg p-5 shadow-xs space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#C5A880] border-b border-stone-100 pb-2 flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" />
                01 / Contact Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1">Full Name</label>
                  <input type="text" value={chkName} onChange={(e) => setChkName(e.target.value)} required placeholder="Ahmed Khan" className="w-full text-xs px-3 py-1.5 border border-stone-200 rounded outline-none h-8 font-sans" />
                </div>
                <div>
                  <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1 font-sans">Email Address</label>
                  <input type="email" value={chkEmail} onChange={(e) => setChkEmail(e.target.value)} required placeholder="ahmed@email.com" className="w-full text-xs px-3 py-1.5 border border-stone-200 rounded outline-none h-8" />
                </div>
                <div>
                  <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1 font-sans">Phone Number</label>
                  <input type="text" value={chkPhone} onChange={(e) => setChkPhone(e.target.value)} required placeholder="+92 300 0000000" className="w-full text-xs px-3 py-1.5 border border-stone-200 rounded outline-none h-8" />
                </div>
              </div>
            </div>

            {/* Sec 2: Shipping details */}
            <div className="bg-white border border-stone-150 rounded-lg p-5 shadow-xs space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#C5A880] border-b border-stone-100 pb-2 flex items-center gap-1.5">
                <MapPin className="h-4 w-4 animate-bounce" />
                02 / Shipping Address
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1 font-sans">Address Line 1</label>
                  <input type="text" value={chkAddr1} onChange={(e) => setChkAddr1(e.target.value)} required placeholder="House No., Street Name, Phase" className="w-full text-xs px-3 py-1.5 border border-stone-200 rounded outline-none h-8" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1 font-sans">Address Line 2 (Optional)</label>
                  <input type="text" value={chkAddr2} onChange={(e) => setChkAddr2(e.target.value)} placeholder="Area / Sector — optional" className="w-full text-xs px-3 py-1.5 border border-stone-200 rounded outline-none h-8" />
                </div>
                <div>
                  <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1 font-sans">City</label>
                  <select value={chkCity} onChange={(e) => setChkCity(e.target.value)} className="w-full text-neutral-800 text-xs px-2 py-1.5 border border-stone-200 rounded outline-none h-8">
                    <option value="Lahore">Lahore</option>
                    <option value="Karachi">Karachi</option>
                    <option value="Islamabad">Islamabad</option>
                    <option value="Rawalpindi">Rawalpindi</option>
                    <option value="Faisalabad">Faisalabad</option>
                    <option value="Multan">Multan</option>
                    <option value="Peshawar">Peshawar</option>
                    <option value="Quetta">Quetta</option>
                  </select>
                </div>
                <div>
                  <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1 font-sans">Province</label>
                  <select value={chkProvince} onChange={(e) => setChkProvince(e.target.value)} className="w-full text-neutral-800 text-xs px-2 py-1.5 border border-stone-200 rounded outline-none h-8">
                    <option value="Punjab">Punjab</option>
                    <option value="Sindh">Sindh</option>
                    <option value="KPK">KPK</option>
                    <option value="Balochistan">Balochistan</option>
                    <option value="Gilgit-Baltistan">Gilgit-Baltistan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1 font-sans">Postal Code</label>
                  <input type="text" value={chkPostal} onChange={(e) => setChkPostal(e.target.value)} required placeholder="Postal Index code" className="w-full text-xs px-3 py-1.5 border border-stone-200 rounded outline-none h-8" />
                </div>
                <div className="sm:col-span-2 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={chkSaveAddress} onChange={(e) => setChkSaveAddress(e.target.checked)} className="rounded text-amber-600 border-stone-300 focus:ring-amber-500 cursor-pointer h-3.5 w-3.5" />
                    <span className="text-4xs text-stone-500 font-bold uppercase tracking-wider">Save this address to my account</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Sec 3: Shipping method */}
            <div className="bg-white border border-stone-150 rounded-lg p-5 shadow-xs space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#C5A880] border-b border-stone-100 pb-2 flex items-center gap-1.5">
                <Truck className="h-4 w-4" />
                03 / Shipping Method
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className={`p-4 border rounded cursor-pointer transition flex items-center justify-between ${chkShippingMethod === 'Standard' ? 'border-amber-600 bg-amber-50/20' : 'border-stone-200 hover:bg-stone-50'}`}>
                  <div className="flex items-center gap-2">
                    <input type="radio" value="Standard" checked={chkShippingMethod === 'Standard'} onChange={() => setChkShippingMethod('Standard')} className="text-amber-600 focus:ring-amber-500 cursor-pointer" />
                    <div>
                      <span className="block text-2xs font-bold text-stone-900">Standard Delivery</span>
                      <span className="block text-4xs text-stone-400 mt-0.5">3–5 working days nationwide</span>
                    </div>
                  </div>
                  <span className="text-3xs font-bold text-emerald-600 uppercase">Free</span>
                </label>

                <label className={`p-4 border rounded cursor-pointer transition flex items-center justify-between ${chkShippingMethod === 'Express' ? 'border-amber-600 bg-amber-50/20' : 'border-stone-200 hover:bg-stone-50'}`}>
                  <div className="flex items-center gap-2">
                    <input type="radio" value="Express" checked={chkShippingMethod === 'Express'} onChange={() => setChkShippingMethod('Express')} className="text-amber-600 focus:ring-amber-500 cursor-pointer" />
                    <div>
                      <span className="block text-2xs font-bold text-stone-905 font-sans">Express Delivery</span>
                      <span className="block text-4xs text-stone-405 mt-0.5">1–2 working days (Major Cities)</span>
                    </div>
                  </div>
                  <span className="text-3xs font-mono font-bold text-stone-900">Rs. 399</span>
                </label>
              </div>
            </div>

            {/* Sec 4: Payment method */}
            <div className="bg-white border border-stone-150 rounded-lg p-5 shadow-xs space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#C5A880] border-b border-stone-100 pb-2 flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4" />
                04 / Payment Method
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { key: 'COD', label: 'C.O.D', desc: 'Cash on Delivery' },
                  { key: 'JazzCash', label: 'JazzCash', desc: 'Secure Mobile Wallet' },
                  { key: 'EasyPaisa', label: 'EasyPaisa', desc: 'Secure Wallet transfer' },
                  { key: 'Bank', label: 'Bank Wire', desc: 'Direct Transfer details' }
                ].map((pay) => {
                  const isSelected = chkPaymentMethod === pay.key;
                  return (
                    <div
                      key={pay.key}
                      onClick={() => setChkPaymentMethod(pay.key as any)}
                      className={`p-3 border rounded-lg text-center cursor-pointer transition flex flex-col justify-between ${
                        isSelected ? 'border-amber-600 bg-amber-50/15' : 'border-stone-200 hover:bg-stone-50/50'
                      }`}
                    >
                      <span className="text-3xs font-bold uppercase block tracking-wider mb-1 font-sans">{pay.label}</span>
                      <span className="text-5xs text-stone-400 block leading-tight">{pay.desc}</span>
                    </div>
                  );
                })}
              </div>

              {/* Conditional wallet fields */}
              {(chkPaymentMethod === 'JazzCash' || chkPaymentMethod === 'EasyPaisa') && (
                <div className="p-4 bg-stone-50 border border-stone-150 rounded text-left animate-fade-in space-y-2">
                  <span className="block text-4xs uppercase tracking-wider font-bold text-stone-700">Enter Mobile Wallet Number</span>
                  <input
                    type="text"
                    value={chkMobileWalletNum}
                    onChange={(e) => setChkMobileWalletNum(e.target.value)}
                    required
                    placeholder="+92 3XX XXXXXXX"
                    className="w-full sm:w-64 text-xs px-3 py-1.5 bg-white border border-stone-200 outline-none rounded h-8"
                  />
                  <p className="text-5xs text-stone-400">Confirmation prompt will be sent directly to your mobile wallet for pin authorisation.</p>
                </div>
              )}

              {chkPaymentMethod === 'Bank' && (
                <div className="p-4 bg-stone-55 border border-stone-200 rounded text-left text-5xs text-stone-605 leading-relaxed space-y-1 animate-fade-in">
                  <p className="font-bold text-stone-900 border-b pb-1 mb-1.5 uppercase tracking-wide">Direct Transfer details</p>
                  <p>🔹 Bank Name: Habib Bank Limited (HBL)</p>
                  <p>🔹 Account Heading: VELOUR CLOTHING STORE PVT LTD</p>
                  <p>🔹 Account Number: 1245-7890-4122-0014</p>
                  <p>🔹 IBAN Code: PK42HABB1245789041220014</p>
                  <p className="text-amber-700 font-bold mt-1.5">* Please email receipt screenshots directly to support@velour.pk stating Order ID inside subject header.</p>
                </div>
              )}
            </div>

            <button
              id="checkout-place-order"
              type="submit"
              className="w-full h-11 bg-stone-900 hover:bg-amber-700 text-white font-bold uppercase text-2xs tracking-widest rounded-sm transition cursor-pointer shadow-md"
            >
              Place Order & Proceed &rarr;
            </button>
          </div>

          {/* Right Column — Compact Order summary */}
          <div className="bg-white border border-stone-150 p-5 rounded-lg shadow-xs space-y-4">
            <h3 className="text-xs font-bold text-stone-900 uppercase tracking-widest border-b border-stone-100 pb-2">Your Items</h3>
            
            <div className="divide-y divide-stone-100 max-h-56 overflow-y-auto scrollbar-thin py-1">
              {cart.map((item) => (
                <div key={item.id} className="py-2.5 flex items-center justify-between gap-3 text-3xs">
                  <div className="flex items-center gap-2">
                    <img src={item.product.image} alt={item.product.name} className="h-10 w-7 object-cover rounded bg-stone-50 shrink-0" referrerPolicy="no-referrer" />
                    <div>
                      <h4 className="font-bold text-stone-850 line-clamp-1">{item.product.name}</h4>
                      <span className="text-stone-400 text-5xs uppercase">{item.selectedSize} Size | Qty: {item.quantity}</span>
                    </div>
                  </div>
                  <strong className="text-stone-900 shrink-0 whitespace-nowrap">Rs. {(item.product.price * item.quantity).toLocaleString()}</strong>
                </div>
              ))}
            </div>

            <div className="border-t border-stone-150 pt-4 space-y-2 text-3xs">
              <div className="flex items-center justify-between text-stone-500">
                <span>Subtotal</span>
                <span>Rs. {subtotal.toLocaleString()}</span>
              </div>
              {discount > 0 && (
                <div className="flex items-center justify-between text-rose-600 font-semibold font-sans">
                  <span>Coupon discount</span>
                  <span>- Rs. {discount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-stone-500 font-sans">
                <span>Shipping Fees</span>
                <span>{chkShippingMethod === 'Express' ? 'Rs. 399' : shippingCharge === 0 ? 'Free' : `Rs. ${shippingCharge}`}</span>
              </div>
              <div className="border-t border-stone-100 pt-3 flex items-center justify-between text-stone-900 font-bold text-2xs uppercase">
                <span>Estimated amount</span>
                <span className="text-amber-700 font-sans">Rs. {(grandTotal + (chkShippingMethod === 'Express' ? 399 : 0)).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    );
  }

  // ------------------------------------------------------------------------
  // SCREEN 9 — ORDER CONFIRMATION PAGE
  // ------------------------------------------------------------------------
  if (screenId === ScreenId.ORDER_CONFIRMATION) {
    const confirmationTotal = grandTotal + (chkShippingMethod === 'Express' ? 399 : 0);

    return (
      <div id="order-confirmation-wrapper" className="max-w-2xl mx-auto px-4 py-16 text-center font-sans space-y-8">
        
        {/* Checkmark icon */}
        <div className="h-16 w-16 bg-emerald-50 rounded-full border border-emerald-100 flex items-center justify-center text-emerald-600 mx-auto animate-bounce">
          <CheckCircle2 className="h-9 w-9 stroke-[2]" />
        </div>

        <div className="space-y-2">
          <h1 id="order-confirm-title" className="text-xl md:text-3xl font-display font-medium text-stone-900">Order Placed Successfully! 🎉</h1>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            Thank you for shopping with VELOUR, Ahmed! Your checkout processing is cleared.
          </p>
        </div>

        {/* Confirmation Billing Info Box */}
        <div className="bg-white border border-stone-150 p-6 rounded-lg text-left shadow-sm space-y-4">
          <div className="border-b border-stone-100 pb-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-3xs">
            <span className="text-stone-400 font-mono">Invoice reference: <strong className="text-stone-850">#VLR-2024-008472</strong></span>
            <span className="bg-amber-600 text-[#FAF9F6] px-2.5 py-0.5 rounded font-bold font-sans uppercase text-4xs">C.O.D Collected</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-3xs text-stone-605">
            <div>
              <span className="block text-stone-400 font-bold uppercase text-4xs">Bill date</span>
              <strong className="text-stone-900 font-medium">10 June 2026</strong>
            </div>
            <div>
              <span className="block text-stone-400 font-bold uppercase text-4xs font-sans">Payment Method</span>
              <strong className="text-stone-900 font-medium">Cash on Delivery</strong>
            </div>
            <div className="sm:col-span-2">
              <span className="block text-stone-400 font-bold uppercase text-4xs">Deliver coordinates</span>
              <strong className="text-stone-900 font-medium">{chkAddr1}, {chkCity}, {chkProvince} {chkPostal}</strong>
            </div>
            <div>
              <span className="block text-stone-400 font-bold uppercase text-4xs">Liaison Agent / Courier</span>
              <strong className="text-stone-900 font-medium text-blue-700">TCS Express Logistics (TCS-987654321)</strong>
            </div>
            <div>
              <span className="block text-stone-400 font-bold uppercase text-4xs">Total Amount Charged</span>
              <strong className="text-xs font-bold text-amber-700">Rs. {confirmationTotal.toLocaleString()}</strong>
            </div>
          </div>

          <div className="border-t border-stone-100 pt-3.5 mt-4 text-5xs text-stone-400">
            * We have dispatched a confirming receipt copy containing tracking URLs directly to your registered mailbox.
          </div>
        </div>

        {/* Action triggers */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4 max-w-sm mx-auto">
          <button
            onClick={() => handleNav(ScreenId.ORDER_TRACKING)}
            className="flex-1 px-5 py-3 bg-stone-900 hover:bg-amber-700 text-white rounded-sm text-3xs font-bold uppercase tracking-wider cursor-pointer shadow-sm"
          >
            Track My Order
          </button>
          <button
            onClick={() => { onClearCart(); handleNav(ScreenId.SHOP); }}
            className="flex-1 px-5 py-3 border border-stone-300 bg-white hover:bg-stone-50 rounded-sm text-3xs font-bold uppercase tracking-wider text-stone-705 cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>

        <div className="pt-6 text-5xs text-stone-450 border-t border-stone-150">
          Encountering ordering snags? Email the Lahore Desk at <a href="mailto:support@velour.pk" className="text-stone-600 font-bold hover:underline">support@velour.pk</a> or dial hotlines +92 300 1234567.
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------------
  // SCREEN 10 — ORDER TRACKING PAGE
  // ------------------------------------------------------------------------
  if (screenId === ScreenId.ORDER_TRACKING) {
    const handleTrackSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setHasSearchedTrack(true);
    };

    return (
      <div id="order-tracking-wrapper" className="max-w-3xl mx-auto px-4 pb-20 font-sans">
        {renderBreadcrumb('Track Order')}

        {/* Page Header */}
        <div className="text-center mb-12">
          <Truck className="h-8 w-8 text-amber-600 mx-auto mb-3" />
          <h1 id="track-heading" className="text-2xl md:text-3xl font-display font-medium text-stone-900">Track Your Order</h1>
          <p className="text-sm text-stone-500 mt-2 font-sans">Enter your order details to track your shipment across major courier partners.</p>
        </div>

        {/* Search form parameters */}
        <form onSubmit={handleTrackSubmit} className="bg-white border border-stone-150 rounded-lg p-5 md:p-6 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-4 items-end mb-10 max-w-2xl mx-auto">
          <div className="md:col-span-1 space-y-1 text-left">
            <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700">Order Number</label>
            <input
              type="text"
              value={trackingIdInput}
              onChange={(e) => setTrackingIdInput(e.target.value)}
              placeholder="VLR-2024-XXXXXX"
              required
              className="w-full text-xs px-3 py-1.5 border border-stone-200 outline-none rounded h-8"
            />
          </div>
          <div className="md:col-span-1 space-y-1 text-left">
            <label className="block text-4xs uppercase tracking-wider font-bold text-[#C5A880]">Email / Phone</label>
            <input
              type="text"
              value={trackingEmailInput}
              onChange={(e) => setTrackingEmailInput(e.target.value)}
              placeholder="Email used at checkout"
              required
              className="w-full text-xs px-3 py-1.5 border border-stone-200 outline-none rounded h-8"
            />
          </div>
          <button
            type="submit"
            className="md:col-span-1 h-8 bg-stone-900 hover:bg-amber-700 text-white font-bold text-3xs uppercase tracking-widest rounded-sm transition cursor-pointer"
          >
            Track Order Status
          </button>
        </form>

        {/* Timelines result container */}
        {hasSearchedTrack && (
          <div className="bg-white border border-stone-150 rounded-xl p-6 md:p-8 shadow-sm space-y-8 animate-fade-in max-w-2xl mx-auto text-left">
            <div className="border-b border-stone-100 pb-4 flex items-center justify-between flex-wrap gap-2 text-3xs text-stone-605">
              <span>Order ID Checked: <strong className="text-stone-900 font-mono">#VLR-2024-008472</strong></span>
              <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-sm font-bold border border-blue-100 text-5xs uppercase tracking-wide">In Transit</span>
            </div>

            {/* Timelines structure */}
            <div id="tracking-timeline-diagram" className="space-y-6 relative pl-5 border-l-2 border-stone-150">
              {/* Node 1 */}
              <div className="relative pl-3">
                <div className="absolute -left-7.5 top-0 h-4.5 w-4.5 bg-emerald-600 rounded-full border border-white flex items-center justify-center text-white text-5xs">✓</div>
                <h4 className="text-2xs font-bold text-stone-900">Order Placed</h4>
                <p className="text-3xs text-stone-500 font-mono mt-0.5">14 Nov, 2:34 PM &bull; "Your order has been received by our Lahore warehouse."</p>
              </div>

              {/* Node 2 */}
              <div className="relative pl-3">
                <div className="absolute -left-7.5 top-0 h-4.5 w-4.5 bg-emerald-600 rounded-full border border-white flex items-center justify-center text-white text-5xs">✓</div>
                <h4 className="text-2xs font-bold text-stone-900">Payment Confirmed</h4>
                <p className="text-3xs text-stone-500 font-mono mt-0.5">14 Nov, 2:35 PM &bull; "Cash on delivery confirmed and indexed."</p>
              </div>

              {/* Node 3 */}
              <div className="relative pl-3">
                <div className="absolute -left-7.5 top-0 h-4.5 w-4.5 bg-emerald-600 rounded-full border border-white flex items-center justify-center text-white text-5xs">✓</div>
                <h4 className="text-2xs font-bold text-stone-900">Processing & Pack</h4>
                <p className="text-3xs text-stone-500 font-mono mt-0.5">15 Nov, 10:00 AM &bull; "Your garments are cleanly boxed under double insulation."</p>
              </div>

              {/* Node 4 */}
              <div className="relative pl-3">
                <div className="absolute -left-7.5 top-0 h-4.5 w-4.5 bg-blue-600 rounded-full border border-white flex items-center justify-center text-white text-5xs animate-pulse">&bull;</div>
                <h4 className="text-2xs font-bold text-blue-700">In Transit</h4>
                <p className="text-3xs text-stone-500 font-mono mt-0.5">15 Nov, 4:00 PM &bull; "Your order is dispatched on delivery with TCS Courier. Tracking Ref: TCS-987654321"</p>
              </div>

              {/* Node 5 */}
              <div className="relative pl-3 text-stone-400">
                <div className="absolute -left-7.5 top-0 h-4.5 w-4.5 bg-stone-100 rounded-full border border-white flex items-center justify-center text-4xs"></div>
                <h4 className="text-2xs font-bold">Out for Delivery</h4>
                <p className="text-3xs font-mono mt-0.5">Pending courier dispatch</p>
              </div>
            </div>

            {/* TCS courier direct routing */}
            <div className="border-t border-stone-100 pt-5 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-3xs text-stone-500 font-sans">
                <span>Courier Representative: <strong>TCS Express</strong></span>
                <span className="block text-4xs text-stone-400">Tracking Code: TCS-987654321</span>
              </div>
              <a
                href="https://www.tcsexpress.com"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 border border-stone-300 hover:bg-stone-50 rounded text-4xs font-bold uppercase tracking-wider transition flex items-center gap-1 cursor-pointer text-stone-700"
              >
                Track on TCS Website
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ------------------------------------------------------------------------
  // SCREEN 20 — CONTACT US PAGE
  // ------------------------------------------------------------------------
  if (screenId === ScreenId.CONTACT_US) {
    return (
      <div id="contact-us-page-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 font-sans">
        {renderBreadcrumb('Contact Us')}

        <div className="text-center pt-2 pb-12">
          <span className="text-3xs uppercase tracking-widest text-[#C5A880] font-bold block mb-1">Helpdesk Lines</span>
          <h1 id="contact-heading" className="text-2xl md:text-4xl font-display font-medium text-stone-900 tracking-tight">Get in Touch</h1>
          <p className="text-xs text-stone-500 mt-2 max-w-sm mx-auto leading-relaxed">
            We are here to help. Reach out to our Lahore support crew and we will get back to you within 24 working hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Left Column — Contact Us Form */}
          <div className="bg-white border border-stone-150 rounded-lg p-6 md:p-8 shadow-xs text-left">
            <h3 className="text-xs font-bold uppercase tracking-widest text-stone-900 border-b border-stone-100 pb-3 mb-6">Write to Us</h3>
            
            {!contactSubmitted ? (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1">Full Name</label>
                    <input type="text" value={contactName} onChange={e => setContactName(e.target.value)} required placeholder="Your name" className="w-full text-xs px-3 py-1.5 border border-stone-200 outline-none rounded h-8" />
                  </div>
                  <div>
                    <label className="block text-4xs uppercase tracking-wider font-bold text-[#C5A880] mb-1">Email address</label>
                    <input type="email" value={contactEmail} onChange={e => setContactEmail(e.target.value)} required placeholder="your@email.com" className="w-full text-xs px-3 py-1.5 border border-stone-200 outline-none rounded h-8" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1">Phone (Optional)</label>
                    <input type="text" value={contactPhone} onChange={e => setContactPhone(e.target.value)} placeholder="+92 3XX XXXXXXX" className="w-full text-xs px-3 py-1.5 border border-stone-200 outline-none rounded h-8" />
                  </div>
                  <div>
                    <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1">Subject Matter</label>
                    <select value={contactSubject} onChange={e => setContactSubject(e.target.value)} className="w-full text-neutral-800 text-xs px-2.5 py-1.5 border border-stone-200 outline-none rounded h-8">
                      <option value="Order Issue">📦 Order Issue & Delay</option>
                      <option value="Return/Exchange">↩ Return / Sizing Exchange</option>
                      <option value="Product Query">👕 Fabric & Sizing info</option>
                      <option value="Wholesale Inquiry">💼 Wholesale / Bulk ordering</option>
                      <option value="General Feedback">💬 General feedback notes</option>
                      <option value="Other">❓ Other inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1">Your message</label>
                  <textarea
                    value={contactMsg}
                    onChange={e => setContactMsg(e.target.value)}
                    required
                    placeholder="Write your message here... (minimum 20 characters please)"
                    rows={5}
                    className="w-full text-xs p-3 border border-stone-200 outline-none rounded text-stone-850"
                  />
                </div>

                <button type="submit" className="px-6 py-3 bg-stone-900 border border-stone-900 text-white hover:bg-amber-700 hover:border-amber-700 rounded-sm text-3xs font-bold uppercase tracking-widest cursor-pointer transition">
                  Send Message
                </button>
              </form>
            ) : (
              <div className="text-center py-10 space-y-3">
                <div className="h-12 w-12 bg-emerald-50 rounded-full border border-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h4 className="text-xs font-bold text-stone-900 uppercase">Message Sent Successfully!</h4>
                <p className="text-3xs text-stone-500 leading-relaxed max-w-xs mx-auto">
                  Thank you. Your feedback or assistance ticket was queued on our Lahore CRM servers. We respond within 24 business hours.
                </p>
                <button onClick={() => setContactSubmitted(false)} className="mt-4 text-3xs font-bold text-[#C5A880] uppercase tracking-wider hover:underline cursor-pointer">Submit another ticket</button>
              </div>
            )}
          </div>

          {/* Right Column — Contact Info Details */}
          <div className="space-y-8 text-left">
            <div className="bg-white border border-stone-150 rounded-lg p-6 md:p-8 shadow-xs space-y-6 text-3xs">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#C5A880] border-b border-stone-105 pb-3">Support Registers</h3>
              
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-amber-600 shrink-0" />
                <div>
                  <strong className="block text-stone-900 uppercase tracking-widest text-4xs mb-0.5">Email Support</strong>
                  <a href="mailto:support@velour.pk" className="text-xs font-semibold text-stone-800 hover:underline">support@velour.pk</a>
                  <span className="block text-stone-400 mt-0.5">General response timeframe: 24 working hours.</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-amber-600 shrink-0" />
                <div>
                  <strong className="block text-stone-400 uppercase tracking-widest text-4xs mb-0.5 font-sans">Helper Hotline</strong>
                  <a href="tel:+923001234567" className="text-xs font-semibold text-stone-800 hover:underline">+92 300 1234567</a>
                  <span className="block text-stone-400 mt-0.5">Line support available: Monday to Saturday, 10am to 7pm local time.</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-amber-600 shrink-0" />
                <div>
                  <strong className="block text-stone-400 uppercase tracking-widest text-4xs mb-0.5 font-sans">Boutique Coordinates</strong>
                  <p className="text-stone-700 font-medium">24-B, MM Alam Road, Gulberg III, Lahore, Pakistan</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-amber-600 shrink-0" />
                <div>
                  <strong className="block text-stone-450 uppercase tracking-widest text-4xs mb-0.5">Flagship Operating Schedule</strong>
                  <p className="text-stone-750">Monday to Saturday: 11:00 AM – 9:00 PM</p>
                  <p className="text-rose-600 mt-0.5 font-semibold">Sunday Callouts: CLOSED</p>
                </div>
              </div>
            </div>

            {/* MOCK MAP BLOCK */}
            <div className="border border-stone-200 rounded-lg overflow-hidden shadow-xs h-40 relative bg-stone-100 flex items-center justify-center text-center">
              {/* Map embed simulator */}
              <div id="mock-map-view" className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-75" />
              <div className="relative z-10 p-4 space-y-1.5">
                <MapPin className="h-6 w-6 text-amber-600 mx-auto" />
                <span className="text-2xs font-bold text-stone-850 block font-sans">MM ALAM ROAD - GULBERG III - LAHORE</span>
                <p className="text-5xs text-stone-500 max-w-xs mx-auto text-align leading-normal font-medium">Simulated Google Map Embed. Head directly standard directions click on Flagship boutique blocks.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
