import React, { useState } from 'react';
import { ScreenId, Product } from '../types';
import { products } from '../data';
import { ShoppingBag, Heart, Star, Instagram, Send, Sparkles, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import ProductCard from './ProductCard';

interface HomeViewProps {
  onNavigate: (screen: ScreenId) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
  onAddToWishlist: (product: Product) => void;
  wishlist: Product[];
}

export default function HomeView({
  onNavigate,
  onSelectProduct,
  onAddToCart,
  onAddToWishlist,
  wishlist
}: HomeViewProps) {
  const [newsEmail, setNewsEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // New Arrivals Segment — First 8 products from the dataset
  const newArrivals = products.slice(0, 8);

  // Best Sellers Segment — Next 8 products from the dataset
  const bestSellers = products.slice(8, 16);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsEmail.trim()) {
      setSubscribed(true);
      setNewsEmail('');
    }
  };

  const handleNav = (screen: ScreenId) => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    onNavigate(screen);
  };

  return (
    <div id="home-page-container" className="font-sans">
      {/* Hero Section */}
      <section id="hero-banner" className="relative w-full aspect-16/9 md:aspect-21/9 bg-[#FAF9F6] border-b border-stone-100 overflow-hidden flex items-center pr-3">
        {/* Ambient Hero Background Img */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/velourhero/1920/1080?blur=1"
            alt="Vibrant Model banner"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-linear-to-r from-stone-950/75 via-stone-900/40 to-transparent" />
        </div>

        {/* Hero Content Overlay */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left text-white space-y-4 md:space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-2 md:space-y-4"
          >
            <span className="text-amber-400 text-4xs uppercase tracking-widest font-bold block">COLLECTION 2026 // LIVE</span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-medium tracking-tight text-[#FAF9F6] max-w-2xl leading-none">
              Dress Like You Mean It
            </h1>
            <p className="text-stone-300 text-xs sm:text-sm max-w-xl leading-relaxed">
              New Summer Collection — lightweight breathable fabrics, bold contemporary cuts, designed and stitched right here in Lahore, made for you.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex items-center gap-4 flex-wrap"
          >
            <button
              id="hero-shop-women"
              onClick={() => handleNav(ScreenId.CATEGORY_WOMEN)}
              className="px-6 py-2.5 sm:px-8 sm:py-3.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-2xs uppercase tracking-widest rounded-sm shadow-lg transition-transform cursor-pointer"
            >
              Shop Women
            </button>
            <button
              id="hero-shop-men"
              onClick={() => handleNav(ScreenId.SHOP)}
              className="px-6 py-2.5 sm:px-8 sm:py-3.5 border border-white hover:bg-white/10 text-white font-bold text-2xs uppercase tracking-widest rounded-sm transition-all cursor-pointer"
            >
              Shop Men
            </button>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories Section */}
      <section id="featured-categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <span className="text-3xs uppercase tracking-widest text-amber-600 font-bold mb-1 block">Selections</span>
          <h2 className="text-xl md:text-3xl font-display font-semibold text-stone-900">Shop by Category</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Men */}
          <div className="group relative aspect-[3/4] rounded-lg overflow-hidden border border-stone-100 shadow-xs bg-stone-100">
            <img src="https://picsum.photos/seed/men-cat/600/800" alt="Men's collection" referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-linear-to-t from-stone-950/80 via-transparent to-transparent flex flex-col justify-end p-5 text-white">
              <h3 className="font-display font-medium text-base mb-1">Men's Collection</h3>
              <p className="text-5xs text-stone-300 uppercase tracking-wider mb-3">Premium Lawn & Khaddar Kurtas</p>
              <button onClick={() => handleNav(ScreenId.SHOP)} className="w-28 py-1.5 bg-white text-stone-900 border border-white rounded-sm text-4xs uppercase tracking-widest font-bold group-hover:bg-amber-600 group-hover:text-white group-hover:border-amber-600 transition duration-300 transition-colors cursor-pointer">Explore Now</button>
            </div>
          </div>

          {/* Card 2: Women */}
          <div className="group relative aspect-[3/4] rounded-lg overflow-hidden border border-stone-100 shadow-xs bg-stone-100">
            <img src="https://picsum.photos/seed/women-cat/600/800" alt="Women's collection" referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-linear-to-t from-stone-950/80 via-transparent to-transparent flex flex-col justify-end p-5 text-white">
              <h3 className="font-display font-medium text-base mb-1">Women's Collection</h3>
              <p className="text-5xs text-stone-300 uppercase tracking-wider mb-3">Lawn Suits & Embroidered Dupattas</p>
              <button onClick={() => handleNav(ScreenId.CATEGORY_WOMEN)} className="w-28 py-1.5 bg-white text-stone-900 border border-white rounded-sm text-4xs uppercase tracking-widest font-bold group-hover:bg-amber-600 group-hover:text-white group-hover:border-amber-600 transition duration-300 transition-colors cursor-pointer">Explore Now</button>
            </div>
          </div>

          {/* Card 3: Kids */}
          <div className="group relative aspect-[3/4] rounded-lg overflow-hidden border border-stone-100 shadow-xs bg-stone-100">
            <img src="https://picsum.photos/seed/kids-cat/600/800" alt="Kids' collection" referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-linear-to-t from-stone-950/80 via-transparent to-transparent flex flex-col justify-end p-5 text-white">
              <h3 className="font-display font-medium text-base mb-1">Kids' Collection</h3>
              <p className="text-5xs text-stone-300 uppercase tracking-wider mb-3">Comfortable Cotton Sets</p>
              <button onClick={() => handleNav(ScreenId.SHOP)} className="w-28 py-1.5 bg-white text-stone-900 border border-white rounded-sm text-4xs uppercase tracking-widest font-bold group-hover:bg-amber-600 group-hover:text-white group-hover:border-amber-600 transition duration-300 transition-colors cursor-pointer">Explore Now</button>
            </div>
          </div>

          {/* Card 4: Sale */}
          <div className="group relative aspect-[3/4] rounded-lg overflow-hidden border border-stone-100 shadow-xs bg-stone-100">
            <img src="https://picsum.photos/seed/sale-cat/600/800" alt="Sale & Offers" referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-linear-to-t from-stone-950/80 via-transparent to-transparent flex flex-col justify-end p-5 text-white">
              <h3 className="font-display font-medium text-base text-rose-500 mb-1">Sale & Offers</h3>
              <p className="text-5xs text-stone-300 uppercase tracking-wider mb-3">Flat 20% off Summer catalog</p>
              <button onClick={() => handleNav(ScreenId.SHOP)} className="w-28 py-1.5 bg-rose-600 text-white border border-rose-600 rounded-sm text-4xs uppercase tracking-widest font-bold group-hover:bg-rose-700 transition duration-300 transition-colors cursor-pointer">Explore Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section id="new-arrivals" className="bg-stone-50 border-y border-stone-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-stone-200 pb-5 mb-10 gap-3">
            <div className="space-y-1">
              <span className="text-4xs uppercase tracking-widest text-[#C5A880] font-bold">FEATHERLIGHT DROPS</span>
              <h2 className="text-xl md:text-3xl font-display font-semibold text-stone-900">New Arrivals</h2>
              <p className="text-xs text-stone-500">Fresh design drops every single week — be the first to wear them.</p>
            </div>
            <button onClick={() => handleNav(ScreenId.SHOP)} className="text-xs font-bold text-amber-700 hover:underline shrink-0 font-sans uppercase tracking-wider">
              View All New Arrivals
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onAddToWishlist={onAddToWishlist}
                isWishlisted={wishlist.some(w => w.id === product.id)}
                onProductClick={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section id="best-sellers" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-stone-100 pb-5 mb-10 gap-3">
            <div className="space-y-1">
              <span className="text-4xs uppercase tracking-widest text-amber-600 font-bold">CLIENT FAVORITES</span>
              <h2 className="text-xl md:text-3xl font-display font-semibold text-stone-900">Best Sellers</h2>
              <p className="text-xs text-stone-500">Our customer base can\'t stop buying these comfort garments.</p>
            </div>
            <button onClick={() => handleNav(ScreenId.SHOP)} className="text-xs font-bold text-amber-700 hover:underline shrink-0 uppercase tracking-widest font-mono">
              Explore Best Sellers
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onAddToWishlist={onAddToWishlist}
                isWishlisted={wishlist.some(w => w.id === product.id)}
                onProductClick={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section id="brand-story-home" className="bg-[#FAF9F6] border-t border-stone-100 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
          {/* Logo element description / seal layout */}
          <div className="w-1/3 shrink-0 flex flex-col items-center justify-center p-6 border-2 border-stone-200 aspect-square rounded-full font-display bg-white text-stone-900 uppercase">
            <Sparkles className="h-5 w-5 text-amber-600 mb-2" />
            <span className="text-xl font-bold tracking-widest leading-none">VLR</span>
            <span className="text-5xs tracking-widest text-[#C5A880] mt-1">Est. 2019</span>
          </div>
          <div className="space-y-4">
            <span className="text-4xs uppercase tracking-widest text-[#C5A880] font-bold">LARENE HERITAGE</span>
            <h2 id="brand-story-title" className="text-xl md:text-3xl font-display font-semibold text-stone-900 leading-tight">Born in Lahore. Worn Everywhere.</h2>
            <p className="text-xs text-stone-605 leading-relaxed">
              VELOUR started with one simple belief — great clothing shouldn't cost a fortune. We design every piece with care, using checked breathable fabrics that breathe, last, and feel beautiful on skin. From the buzzing streets of MM Alam Road to your final wardrobe drawer, we're here to make you look effortlessly complete every single day.
            </p>
            <button onClick={() => handleNav(ScreenId.ABOUT_US)} className="px-6 py-2.5 bg-stone-900 hover:bg-amber-700 text-white font-bold text-3xs uppercase tracking-widest rounded-sm transition cursor-pointer shadow-sm">
              Read Our Story
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="bg-stone-50 border-y border-stone-105 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-3xs text-[#C5A880] uppercase tracking-widest font-bold">Verified client notes</span>
            <h2 className="text-xl md:text-3xl font-display font-semibold text-stone-900 mt-1">What Our Customers Say</h2>
          </div>

          <div id="testimonials-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white border border-stone-100 rounded-lg p-6 shadow-2xs space-y-3">
              <div className="flex items-center gap-0.5" title="5 Stars">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-amber-500 text-amber-500" />)}
              </div>
              <p className="text-3xs text-stone-600 leading-relaxed italic">
                "Absolutely love the quality! The linen kurta is so comfortable for summer. Fast delivery too."
              </p>
              <div className="border-t border-stone-100 pt-3 flex items-center justify-between text-4xs">
                <span className="font-bold text-stone-800">Ayesha K.</span>
                <span className="text-stone-400 font-mono">Karachi, PK</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white border border-stone-100 rounded-lg p-6 shadow-2xs space-y-3">
              <div className="flex items-center gap-0.5" title="5 Stars">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-amber-500 text-amber-500" />)}
              </div>
              <p className="text-3xs text-stone-605 leading-relaxed italic">
                "Finally a Pakistani brand that gets sizing right. Ordered for my whole family and everything fit perfectly."
              </p>
              <div className="border-t border-stone-100 pt-3 flex items-center justify-between text-4xs">
                <span className="font-bold text-stone-800">Usman T.</span>
                <span className="text-stone-400 font-mono">Lahore, PK</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white border border-stone-100 rounded-lg p-6 shadow-2xs space-y-3">
              <div className="flex items-center gap-0.5" title="5 Stars">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-amber-500 text-amber-500" />)}
              </div>
              <p className="text-3xs text-stone-600 leading-relaxed italic">
                "The lawn suit I ordered was even better than the photos. Will definitely order again!"
              </p>
              <div className="border-t border-stone-100 pt-3 flex items-center justify-between text-4xs">
                <span className="font-bold text-stone-800">Sana M.</span>
                <span className="text-stone-400 font-mono">Islamabad, PK</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Feed Grid section */}
      <section id="instagram-feed" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-1">
            <span className="text-4xs uppercase tracking-widest text-[#C5A880] font-bold">@velour.pk // INSTA</span>
            <h2 className="text-xl md:text-3xl font-display font-semibold text-stone-900">Follow Us @velour.pk</h2>
            <p className="text-xs text-stone-500">Tag us in your fits for a chance to be featured on our feeds.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 pt-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="relative aspect-square rounded-md overflow-hidden bg-stone-100 group">
                <img src={`https://picsum.photos/seed/insta${i}/400/400`} alt="Insta Post" referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2">
                  <Instagram className="h-5 w-5 text-white" />
                </div>
              </div>
            ))}
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 border border-stone-300 hover:bg-stone-50 text-stone-800 text-3xs font-bold uppercase tracking-widest transition cursor-pointer"
          >
            <Instagram className="h-4 w-4" />
            <span>Follow on Instagram</span>
          </a>
        </div>
      </section>

      {/* Newsletter Section */}
      <section id="newsletter-segment" className="relative bg-stone-900 text-white py-16 scrollbar-none overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-6 relative z-10">
          <div className="space-y-1">
            <span className="text-3xs uppercase tracking-widest text-[#C5A880] font-bold">VIP REGISTRY</span>
            <h2 className="text-xl md:text-3xl font-display font-medium">Get Early Access</h2>
            <p className="text-xs text-stone-300 leading-relaxed max-w-lg mx-auto font-sans">
              Subscribe to the Velour dispatch list, and be the first to know about new weekly drops, private trunk-shows, and exclusive flash styling campaigns.
            </p>
          </div>

          {!subscribed ? (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2">
              <input
                type="email"
                placeholder="Enter your email address"
                value={newsEmail}
                onChange={(e) => setNewsEmail(e.target.value)}
                required
                className="flex-grow text-xs px-4 py-3 bg-white/10 border border-white/20 text-white rounded-sm outline-none focus:bg-white/15 focus:border-white/50 text-left font-sans"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-white text-stone-900 hover:bg-amber-600 hover:text-white transition rounded-sm text-3xs font-bold uppercase tracking-widest shrink-0 flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>Subscribe Now</span>
                <Send className="h-3 w-3" />
              </button>
            </form>
          ) : (
            <div className="p-4 bg-white/10 border border-white/20 rounded max-w-md mx-auto text-center space-y-2">
              <span className="text-xs font-bold text-amber-400">✓ Registration complete!</span>
              <p className="text-4xs text-stone-300">You have been subscribed successfully. Your personal discount coupon is on its way!</p>
            </div>
          )}

          <p className="text-5xs text-stone-400 font-sans">
            We values your envelope. No spam ever. Unsubscribe with 1 click anytime.
          </p>
        </div>
      </section>
    </div>
  );
}
