import React, { useState } from 'react';
import { Search, Heart, ShoppingBag, User, Menu, X } from 'lucide-react';
import { ScreenId } from '../types';

interface HeaderProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  cartCount: number;
  wishlistCount: number;
  isLoggedIn: boolean;
  onSearch: (query: string) => void;
}

export default function Header({
  currentScreen,
  onNavigate,
  cartCount,
  wishlistCount,
  isLoggedIn,
  onSearch,
}: HeaderProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const navItems = [
    { label: 'Home', screen: ScreenId.HOME },
    { label: 'Shop', screen: ScreenId.SHOP },
    { label: 'Women', screen: ScreenId.CATEGORY_WOMEN },
    { label: 'Men', screen: ScreenId.SHOP, filterCategory: 'Men' },
    { label: 'Kids', screen: ScreenId.SHOP, filterCategory: 'Kids' },
    { label: 'Sale', screen: ScreenId.SHOP, filterCategory: 'Sale', isSale: true },
    { label: 'About', screen: ScreenId.ABOUT_US },
    { label: 'Contact', screen: ScreenId.CONTACT_US }
  ];

  return (
    <header className="sticky top-0 z-40 w-full font-sans shadow-sm bg-white border-b border-stone-100">
      {/* Top Announcement Bar */}
      <div id="announcement-bar" className="w-full bg-[#1F1F1F] text-[#FAF9F6] text-center py-2 px-4 text-3xs font-medium tracking-widest uppercase flex items-center justify-center gap-1">
        <span>Free shipping on orders above Rs. 2,999</span>
        <span className="hidden md:inline">|</span>
        <span className="hidden md:inline">Easy 7-day returns</span>
        <span>|</span>
        <span className="text-amber-400">New Summer Collection is Live 🌿</span>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Mobile menu gate */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-stone-700 hover:text-amber-700 p-1 cursor-pointer"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {/* Brand Logo */}
        <div
          id="brand-logo"
          onClick={() => onNavigate(ScreenId.HOME)}
          className="cursor-pointer flex flex-col justify-center select-none"
        >
          <span className="text-2xl md:text-3xl font-display font-semibold tracking-widest text-stone-900 leading-none">
            VELOUR
          </span>
          <span className="text-5xs tracking-[0.25em] text-amber-600 font-semibold uppercase text-center mt-0.5">
            Wear the feeling
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navItems.map((item, idx) => {
            const isTarget = currentScreen === item.screen;
            return (
              <button
                key={idx}
                id={`nav-${item.label.toLowerCase()}`}
                onClick={() => onNavigate(item.screen)}
                className={`text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer relative py-1.5 ${
                  item.isSale
                    ? 'text-rose-600 hover:text-rose-700'
                    : isTarget
                    ? 'text-amber-700 font-bold'
                    : 'text-stone-600 hover:text-stone-950'
                }`}
              >
                {item.label}
                {isTarget && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-600 rounded-sm" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Action Icons */}
        <div className="flex items-center space-x-4 md:space-x-5">
          {/* Quick Search */}
          <div className="relative">
            {isSearchOpen ? (
              <form onSubmit={handleSearchSubmit} className="absolute right-0 top-1/2 -translate-y-1/2 bg-white border border-stone-200 rounded-md p-1.5 flex items-center shadow-lg w-56 md:w-64 z-50">
                <input
                  type="text"
                  placeholder="Search 'lawn suit', 'kurta'..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-xs px-2 py-1 outline-none text-stone-800 placeholder-stone-400 font-sans"
                  autoFocus
                />
                <button type="submit" className="p-1 text-stone-600 hover:text-amber-700 cursor-pointer">
                  <Search className="h-4 w-4" />
                </button>
                <X className="h-4 w-4 text-stone-400 hover:text-stone-600 ml-1 cursor-pointer" onClick={() => setIsSearchOpen(false)} />
              </form>
            ) : (
              <button
                id="search-icon-btn"
                onClick={() => setIsSearchOpen(true)}
                className="text-stone-700 hover:text-amber-700 p-1 cursor-pointer relative"
                title="Search Products"
              >
                <Search className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Wishlist Icon */}
          <button
            id="wishlist-icon-btn"
            onClick={() => onNavigate(ScreenId.WISHLIST)}
            className="text-stone-700 hover:text-amber-700 p-1 cursor-pointer relative"
            title="My Wishlist"
          >
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <span id="wishlist-badge" className="absolute -top-1 -right-1 bg-amber-600 text-white font-bold font-mono text-4xs h-4 w-4 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Shopping Cart Icon */}
          <button
            id="cart-icon-btn"
            onClick={() => onNavigate(ScreenId.CART)}
            className="text-stone-700 hover:text-amber-700 p-1 cursor-pointer relative"
            title="My Cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span id="cart-badge" className="absolute -top-1 -right-1 bg-amber-600 text-white font-bold font-mono text-4xs h-4 w-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Account Icon (Redirects to Account/Dashboard or Login page) */}
          <button
            id="account-icon-btn"
            onClick={() => onNavigate(isLoggedIn ? ScreenId.USER_DASHBOARD : ScreenId.LOGIN)}
            className="text-stone-700 hover:text-amber-700 p-1 cursor-pointer relative"
            title={isLoggedIn ? "My Account" : "Login"}
          >
            <User className={`h-5 w-5 ${isLoggedIn ? 'text-amber-700' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-stone-100 z-50 p-4 flex flex-col gap-3">
          {navItems.map((item, idx) => (
            <button
              key={idx}
              id={`mobile-nav-${item.label.toLowerCase()}`}
              onClick={() => {
                onNavigate(item.screen);
                setMobileMenuOpen(false);
              }}
              className="text-left py-2 px-4 hover:bg-stone-50 text-xs font-semibold uppercase tracking-wider rounded-md text-stone-700 hover:text-amber-700 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
