import React, { useState } from 'react';
import { Product, ScreenId } from '../types';
import { products } from '../data';
import { Star, Heart, ShoppingBag, Truck, RotateCcw, Share2, Ruler, MessageSquare, Plus, Minus, Check } from 'lucide-react';
import { motion } from 'motion/react';
import ProductCard from './ProductCard';

interface ProductDetailViewProps {
  product: Product;
  onAddToCart: (product: Product, size: string, color: string) => void;
  onAddToWishlist: (product: Product) => void;
  wishlist: Product[];
  onNavigate: (screen: ScreenId) => void;
  onSelectProduct: (product: Product) => void;
}

export default function ProductDetailView({
  product,
  onAddToCart,
  onAddToWishlist,
  wishlist,
  onNavigate,
  onSelectProduct
}: ProductDetailViewProps) {
  const [activeImg, setActiveImg] = useState<string>(product.image);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0] || 'Sage Green');
  const [qty, setQty] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'sizes' | 'care' | 'shipping'>('desc');

  // Customer Written Reviews form state
  const [rvName, setRvName] = useState('');
  const [rvText, setRvText] = useState('');
  const [rvRating, setRvRating] = useState(5);
  const [rvSubmitted, setRvSubmitted] = useState(false);

  // Social share toggled state
  const [copiedLink, setCopiedLink] = useState(false);

  const handleNav = (screen: ScreenId) => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    onNavigate(screen);
  };

  // Pre-load custom related items (Products in the same category)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleShareClick = () => {
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div id="product-detail-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 font-sans">
      {/* Breadcrumb row */}
      <div className="py-4 text-3xs uppercase tracking-widest text-[#C5A880] flex items-center gap-1.5 font-sans mb-6 mb-10">
        <span onClick={() => handleNav(ScreenId.HOME)} className="cursor-pointer hover:text-amber-700">Home</span>
        <span>&gt;</span>
        <span onClick={() => handleNav(ScreenId.SHOP)} className="cursor-pointer hover:text-amber-700">{product.category}</span>
        <span>&gt;</span>
        <span className="text-stone-850 font-bold">{product.subCategory}</span>
      </div>

      {/* Two Column details split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-20">
        
        {/* Left Column — Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-[3/4] overflow-hidden bg-stone-50 border border-stone-100 rounded-lg group">
            <img
              src={activeImg}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            
            {/* Overlay Badge */}
            {product.badge && (
              <span className="absolute top-4 left-4 bg-emerald-600 text-white text-3xs uppercase tracking-widest font-bold px-3 py-1 rounded-sm shadow-sm font-mono">
                {product.badge} Arrival
              </span>
            )}
          </div>

          {/* Thumbnails below */}
          <div className="grid grid-cols-4 gap-3">
            {product.images?.map((img, index) => (
              <button
                key={index}
                onClick={() => setActiveImg(img)}
                className={`relative aspect-[3/4] bg-stone-50 rounded-sm overflow-hidden border cursor-pointer ${
                  activeImg === img ? 'border-amber-600 border-2 shadow-xs' : 'border-stone-200'
                }`}
              >
                <img
                  src={img}
                  alt={`Thumbnail ${index}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column — Product Details */}
        <div id="product-details-pane" className="space-y-6">
          <div className="space-y-1">
            <span className="text-3xs uppercase tracking-widest text-stone-400 font-bold block">
              {product.category} / {product.subCategory}
            </span>
            <h1 id="product-title" className="text-base sm:text-lg md:text-xl font-semibold text-stone-900 leading-tight">
              {product.name}
            </h1>
            
            {/* Rating Star Lines */}
            <div className="flex items-center gap-2 pt-1">
              <div className="flex items-center gap-0.5" title={`${product.rating} stars`}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <span className="text-3xs text-stone-500 font-semibold">{product.rating} Rating</span>
              <span className="text-stone-300">|</span>
              <a href="#reviews-anchor" className="text-3xs text-amber-700 hover:underline font-bold">({product.reviewsCount} Customer Reviews)</a>
            </div>
          </div>

          {/* Price selection */}
          <div className="py-4 border-y border-stone-100 flex items-center gap-3">
            {product.originalPrice ? (
              <div className="flex items-end gap-2.5 font-sans">
                <span className="text-base sm:text-lg font-bold text-stone-950">Rs. {product.price.toLocaleString()}</span>
                <span className="text-2xs text-stone-400 line-through font-medium">Rs. {product.originalPrice.toLocaleString()}</span>
                <span className="bg-rose-50 text-rose-600 text-5xs uppercase tracking-wider font-bold px-2 py-0.5 border border-rose-100 rounded-sm">
                  Save Rs. {(product.originalPrice - product.price).toLocaleString()}
                </span>
              </div>
            ) : (
              <span className="text-base sm:text-lg font-bold text-stone-950">Rs. {product.price.toLocaleString()}</span>
            )}
          </div>

          <p className="text-3xs text-stone-605 leading-relaxed bg-stone-50/70 p-3 rounded-sm border-l-2 border-stone-200">
            {product.description}
          </p>

          {/* Color Selector */}
          <div className="space-y-2">
            <span className="block text-4xs uppercase tracking-wider text-stone-700 font-bold">Color: {selectedColor}</span>
            <div className="flex items-center gap-2.5">
              {product.colors?.map((col) => {
                const colorsMap: Record<string, string> = {
                  'Sage Green': 'bg-emerald-800',
                  'Dusty Rose': 'bg-rose-450',
                  'Sky Blue': 'bg-sky-400',
                  'White': 'bg-stone-100',
                  'Navy Blue': 'bg-blue-900',
                  'Silver Gray': 'bg-stone-350',
                  'Olive Green': 'bg-stone-605',
                  'Pink': 'bg-pink-400',
                  'Off-White': 'bg-yellow-50',
                  'Crimson': 'bg-rose-700',
                  'Gold': 'bg-yellow-600'
                };
                return (
                  <button
                    key={col}
                    onClick={() => setSelectedColor(col)}
                    className={`h-7 px-3 text-5xs uppercase font-bold border rounded-sm tracking-wider cursor-pointer transition ${
                      selectedColor === col ? 'border-amber-600 bg-stone-100 text-stone-900 ring-1 ring-amber-600' : 'border-stone-200 text-stone-600 bg-white hover:bg-stone-50'
                    }`}
                  >
                    {col}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sizing selector XS S M L XL XXL with Size Guide link */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-4xs uppercase tracking-wider text-stone-700 font-bold">Size: {selectedSize}</span>
              <button
                onClick={() => handleNav(ScreenId.SIZE_GUIDE)}
                className="text-4xs text-[#C5A880] hover:text-amber-700 font-bold flex items-center gap-1 cursor-pointer"
              >
                <Ruler className="h-3 w-3" />
                <span>Size Guide Charts</span>
              </button>
            </div>
            
            <div className="flex flex-wrap gap-1.5">
              {product.sizes?.map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`h-9 w-12 text-3xs font-bold border transition rounded-sm cursor-pointer ${
                    selectedSize === sz
                      ? 'bg-stone-900 border-stone-910 text-white font-bold'
                      : 'bg-white border-stone-200 text-stone-600 hover:border-stone-600'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Steppers & Cart trigger buttons */}
          <div className="pt-4 border-t border-stone-100 space-y-4">
            <div className="flex flex-col sm:flex-row items-center gap-3">
              {/* Quantity select */}
              <div id="qty-stepper" className="flex items-center border border-stone-300 rounded-sm bg-white overflow-hidden h-11 w-full sm:w-32">
                <button
                  onClick={() => setQty(prev => Math.max(1, prev - 1))}
                  className="flex-1 h-full hover:bg-stone-50 flex items-center justify-center text-stone-500 cursor-pointer"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="w-10 text-center font-bold text-xs text-stone-900">{qty}</span>
                <button
                  onClick={() => setQty(prev => prev + 1)}
                  className="flex-1 h-full hover:bg-stone-50 flex items-center justify-center text-stone-500 cursor-pointer"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>

              {/* Add to Cart button */}
              <button
                id="detail-add-cart"
                onClick={() => {
                  for (let i = 0; i < qty; i++) {
                    onAddToCart(product, selectedSize, selectedColor);
                  }
                  alert(`Added ${qty} x ${product.name} (${selectedSize}) to shop bag successfully!`);
                }}
                className="flex-2 h-11 bg-[#1F1F1F] hover:bg-amber-750 text-white rounded-sm font-bold uppercase text-2xs tracking-widest flex items-center justify-center gap-1.5 shadow-sm transition w-full cursor-pointer"
              >
                <ShoppingBag className="h-4.5 w-4.5" />
                Add to Shopping Cart
              </button>
            </div>

            {/* Wishlist triggers */}
            <button
              onClick={() => onAddToWishlist(product)}
              className="w-full py-2.5 bg-white border border-stone-200 hover:border-rose-500 hover:bg-rose-50 rounded-sm text-3xs font-bold uppercase tracking-wider text-stone-750 hover:text-rose-600 flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <Heart className={`h-4 w-4 ${wishlist.some(w => w.id === product.id) ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span>{wishlist.some(w => w.id === product.id) ? 'Saved in Wishlist' : 'Add to My Wishlist'}</span>
            </button>
          </div>

          {/* Delivery & refund parameters */}
          <div className="bg-stone-50/50 p-4 border border-stone-150 rounded text-4xs text-stone-600 space-y-2 leading-relaxed">
            <p className="flex items-center gap-1.5">
              <Truck className="h-4 w-4 text-[#C5A880] shrink-0" />
              <span>🚚 <strong>Free Shipping:</strong> nationwide for orders above Rs. 2,999. Dispatch time: 3–5 working days.</span>
            </p>
            <p className="flex items-center gap-1.5 font-sans">
              <RotateCcw className="h-4 w-4 text-[#C5A880] shrink-0" />
              <span>↩ <strong>Easy Returns:</strong> 7-day hassle-free pickup returns. No questions asked.</span>
            </p>
          </div>

          {/* Share links */}
          <div className="pt-2 flex items-center gap-3">
            <span className="text-4xs uppercase tracking-wider font-bold text-stone-400">Share garment:</span>
            <button
              onClick={handleShareClick}
              className="px-3.5 py-1.5 border border-stone-200 hover:bg-stone-50 rounded text-4xs font-semibold text-stone-700 flex items-center gap-1.5 transition cursor-pointer"
            >
              <Share2 className="h-3.5 w-3.5 text-stone-400" />
              <span>{copiedLink ? 'Copied Link!' : 'Copy Link'}</span>
            </button>
          </div>
        </div>

      </div>

      {/* Product Details Tabs (Description, Care, Shipping) */}
      <div id="product-details-tabs" className="mb-20">
        <div className="flex border-b border-stone-200 overflow-x-auto gap-2 mb-6">
          <button
            onClick={() => setActiveTab('desc')}
            className={`py-3 px-5 text-2xs uppercase tracking-widest font-bold transition-all border-b-2 cursor-pointer ${
              activeTab === 'desc' ? 'border-amber-600 text-amber-700' : 'border-transparent text-stone-400 hover:text-stone-700'
            }`}
          >
            Description
          </button>
          <button
            onClick={() => setActiveTab('sizes')}
            className={`py-3 px-5 text-2xs uppercase tracking-widest font-bold transition-all border-b-2 cursor-pointer ${
              activeTab === 'sizes' ? 'border-amber-600 text-amber-700' : 'border-transparent text-stone-400 hover:text-stone-700'
            }`}
          >
            Fitting Size details
          </button>
          <button
            onClick={() => setActiveTab('care')}
            className={`py-3 px-5 text-2xs uppercase tracking-widest font-bold transition-all border-b-2 cursor-pointer ${
              activeTab === 'care' ? 'border-amber-600 text-amber-700' : 'border-transparent text-stone-400 hover:text-stone-700'
            }`}
          >
            Fabric & Care
          </button>
          <button
            onClick={() => setActiveTab('shipping')}
            className={`py-3 px-5 text-2xs uppercase tracking-widest font-bold transition-all border-b-2 cursor-pointer ${
              activeTab === 'shipping' ? 'border-amber-600 text-amber-700' : 'border-transparent text-stone-400 hover:text-stone-700'
            }`}
          >
            Shipping & Returns
          </button>
        </div>

        {/* Tab content renders */}
        <div className="bg-white p-6 border border-stone-150 rounded-lg shadow-2xs min-h-36 text-3xs text-stone-605 leading-relaxed font-sans">
          {activeTab === 'desc' && (
            <div className="space-y-3">
              <p>
                Our signature <strong>{product.name}</strong> exemplifies tactile luxury. Designed by founders in Gulberg studio, Lahore, every thread reflects contemporary styling combined with comfort.
              </p>
              <ul className="list-disc pl-5 space-y-1 mt-1 font-medium">
                <li>Package includes: digitally printed top, solid dyed bottom lengths, embroidered lace overlays.</li>
                <li>Best suited for: lightweight daytime family gatherings, casual dinners, formal office wear.</li>
                <li>Premium high thread weave helps lock dyes from bleeding.</li>
              </ul>
            </div>
          )}

          {activeTab === 'sizes' && (
            <div className="space-y-3">
              <p className="font-bold text-stone-900 border-b border-stone-100 pb-1 mb-2 uppercase">Size Flat Measurement Chart</p>
              <p>Measurements are taken from flat relaxed clothing models. Please allow 1-2 cm deviations.</p>
              <table className="w-56 text-left border divide-y divide-stone-100 text-4xs">
                <thead>
                  <tr className="bg-stone-50 text-stone-500 font-bold uppercase">
                    <th className="p-2">Size</th>
                    <th className="p-2">Chest</th>
                    <th className="p-2">Shirt Length</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-stone-700">
                  <tr><td className="p-2 bg-stone-50">S</td><td className="p-2">88 cm</td><td className="p-2">71 cm</td></tr>
                  <tr><td className="p-2 bg-stone-50">M</td><td className="p-2">92 cm</td><td className="p-2">72 cm</td></tr>
                  <tr><td className="p-2 bg-stone-50">L</td><td className="p-2">96 cm</td><td className="p-2">73 cm</td></tr>
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'care' && (
            <div className="space-y-2">
              <p><strong>Fabric Blend:</strong> 100% premium density {product.fabric} weave cotton fibers.</p>
              <p><strong>Washing instructions:</strong> Machine wash cold on a gentle spin cycle. Rinse separately to avoid adjacent contamination. Do not use strong bleach agents. Warm flat iron on low temperature only. Hang dry in shaded outdoor segments.</p>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="space-y-2">
              <p>
                All packaging is completed under double-seal IT boxes, protecting clothes from dust or shipping moisture. Standard nationwide TCS deliveries are fulfilled within 3–5 working days.
              </p>
              <p>
                Exchanges / pickups for sizing errors are facilitated completely free within 7 calendar days of shipping receipt. Write order details directly to support@velour.pk to initiate.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Reviews Section */}
      <section id="reviews-anchor" className="border-t border-stone-200 pt-12 mb-20 max-w-4xl">
        <h2 className="text-xl font-display font-medium text-stone-900 mb-8 flex items-center gap-2">
          <MessageSquare className="h-5.5 w-5.5 text-amber-600" />
          <span>Customer Reviews ({product.reviewsCount})</span>
        </h2>

        {/* Rating star summary bars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-white border border-stone-150 rounded-lg p-6 shadow-2xs mb-10">
          <div className="text-center flex flex-col justify-center space-y-1 pt-2">
            <span className="text-4xl font-bold text-stone-905">{product.rating}</span>
            <div className="flex items-center justify-center gap-0.5">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />)}
            </div>
            <p className="text-4xs tracking-widest text-stone-400 font-bold uppercase">Standard Rating</p>
          </div>

          {/* Rating bars */}
          <div className="md:col-span-2 space-y-2 text-4xs font-sans text-stone-605">
            <div className="flex items-center gap-3">
              <span className="w-8">5 stars</span>
              <div className="flex-grow h-2 bg-stone-100 rounded-sm overflow-hidden">
                <div className="h-full bg-amber-500" style={{ width: '78%' }} />
              </div>
              <span className="w-6 text-right">78%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-8 font-sans">4 stars</span>
              <div className="flex-grow h-2 bg-stone-100 rounded-sm overflow-hidden">
                <div className="h-full bg-amber-500" style={{ width: '14%' }} />
              </div>
              <span className="w-6 text-right">14%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-8">3 stars</span>
              <div className="flex-grow h-2 bg-stone-100 rounded-sm overflow-hidden">
                <div className="h-full bg-amber-500" style={{ width: '5%' }} />
              </div>
              <span className="w-6 text-right">5%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-8">2 stars</span>
              <div className="flex-grow h-2 bg-stone-100 rounded-sm overflow-hidden">
                <div className="h-full bg-amber-500" style={{ width: '2%' }} />
              </div>
              <span className="w-6 text-right font-sans">2%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-8">1 star</span>
              <div className="flex-grow h-2 bg-stone-100 rounded-sm overflow-hidden">
                <div className="h-full bg-amber-500" style={{ width: '1%' }} />
              </div>
              <span className="w-6 text-right">1%</span>
            </div>
          </div>
        </div>

        {/* Existing review cards list */}
        <div className="space-y-6 mb-12">
          {/* Card 1 */}
          <div className="bg-white border border-stone-100 p-5 rounded-lg shadow-5xs space-y-2">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <h4 className="text-2xs font-bold text-stone-900 uppercase">Ayesha K.</h4>
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-amber-500 text-amber-500" />)}
                </div>
              </div>
              <span className="text-5xs bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-sm uppercase tracking-wide">Verified Purchase</span>
            </div>
            <p className="text-3xs text-stone-605 leading-relaxed italic">
              "Absolutely love the quality! It feels so lightweight and comfortable in the summer heat waves. The print is vibrant and TCS delivered in 2 working days!"
            </p>
            <span className="block text-5xs text-stone-400 font-mono">Date: 12 June 2026</span>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-stone-100 p-5 rounded-lg shadow-5xs space-y-2">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <h4 className="text-2xs font-bold text-stone-900 uppercase">Sana M.</h4>
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-amber-500 text-amber-500" />)}
                </div>
              </div>
              <span className="text-5xs bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-sm uppercase tracking-wide">Verified Purchase</span>
            </div>
            <p className="text-3xs text-stone-605 leading-relaxed italic">
              "Ordered a size M and it fits incredibly well. The stitching detail along the placket and collar is immaculate. Will definitely add more lawn suits soon!"
            </p>
            <span className="block text-5xs text-stone-400 font-mono">Date: 28 May 2026</span>
          </div>

          {/* User Submitted mock Review card */}
          {rvSubmitted && (
            <div className="bg-amber-50/50 border border-amber-100 p-5 rounded-lg shadow-5xs space-y-2 animate-fade-in">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <h4 className="text-2xs font-bold text-stone-900 uppercase">{rvName || 'Ahmed Khan'}</h4>
                  <div className="flex items-center gap-0.5">
                    {[...Array(rvRating)].map((_, i) => <Star key={i} className="h-3 w-3 fill-amber-500 text-amber-500" />)}
                  </div>
                </div>
                <span className="text-5xs bg-stone-900 text-white font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">Verified Contributor</span>
              </div>
              <p className="text-3xs text-stone-655 leading-relaxed font-sans italic">
                "{rvText || 'Impressed with standard lawn structures. Very comfortable.'}"
              </p>
              <span className="block text-5xs text-stone-400 font-mono">Date: Just Now</span>
            </div>
          )}
        </div>

        {/* Written review submission form */}
        <div className="bg-stone-50 border border-stone-200 p-6 rounded-lg">
          <h3 className="text-xs font-bold uppercase tracking-widest text-stone-900 border-b border-stone-150 pb-2 mb-4">Write a Product Review</h3>
          
          {!rvSubmitted ? (
            <form onSubmit={(e) => { e.preventDefault(); setRvSubmitted(true); }} className="space-y-4 font-sans">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    value={rvName}
                    onChange={(e) => setRvName(e.target.value)}
                    required
                    placeholder="Ahmed Khan"
                    className="w-full text-xs px-3 py-2 bg-white border border-stone-200 outline-none rounded h-8"
                  />
                </div>
                <div>
                  <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1">Star Rating</label>
                  <select
                    value={rvRating}
                    onChange={(e) => setRvRating(Number(e.target.value))}
                    className="w-full text-stone-850 text-xs px-2.5 py-1 bg-white border border-stone-200 outline-none rounded h-8"
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
                    <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
                    <option value={3}>⭐⭐⭐ (3 Stars)</option>
                    <option value={2}>⭐⭐ (2 Stars)</option>
                    <option value={1}>⭐ (1 Star)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1">Written Review</label>
                <textarea
                  value={rvText}
                  onChange={(e) => setRvText(e.target.value)}
                  required
                  placeholder="Write your review here... minimum 20 characters please."
                  rows={4}
                  className="w-full text-xs p-3 bg-white border border-stone-200 outline-none rounded text-stone-850"
                />
              </div>

              <button type="submit" className="px-5 py-2.5 bg-stone-900 border border-stone-900 text-white hover:bg-amber-700 hover:border-amber-700 rounded-sm text-3xs font-bold uppercase tracking-widest cursor-pointer transition">
                Submit review
              </button>
            </form>
          ) : (
            <div className="text-center p-4">
              <span className="text-xs font-bold text-emerald-700 flex items-center justify-center gap-1.5 font-sans"><Check className="h-5 w-5 bg-emerald-50 rounded-full" /> Review Submitted Successfully!</span>
              <p className="text-4xs text-stone-500 mt-1">Thank you. Your comments have been indexed under verification pipelines.</p>
            </div>
          )}
        </div>
      </section>

      {/* Related Products Section */}
      <section id="related-products" className="border-t border-stone-150 pt-16">
        <div className="text-center mb-10">
          <span className="text-4xs uppercase tracking-widest text-[#C5A880] font-bold block mb-1">Recommended</span>
          <h2 className="text-xl md:text-3xl font-display font-semibold text-stone-900">You Might Also Like</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onAddToCart={onAddToCart}
              onAddToWishlist={onAddToWishlist}
              isWishlisted={wishlist.some(w => w.id === p.id)}
              onProductClick={onSelectProduct}
            />
          ))}
        </div>
      </section>

    </div>
  );
}
