import React, { useState, useEffect } from 'react';
import { ScreenId, CartItem, Product } from './types';
import { products } from './data';
import Header from './components/Header';
import Footer from './components/Footer';
import DevScreenSelector from './components/DevScreenSelector';
import PolicyViews from './components/PolicyViews';
import AccountViews from './components/AccountViews';
import HomeView from './components/HomeView';
import ShopView from './components/ShopView';
import ProductDetailView from './components/ProductDetailView';
import CartCheckoutTrackingView from './components/CartCheckoutTrackingView';

export default function App() {
  // Global Navigation State
  const [currentScreen, setCurrentScreen] = useState<ScreenId>(ScreenId.HOME);
  
  // Custom Product detail selection state
  const [currentProduct, setCurrentProduct] = useState<Product>(products[0]);

  // Search queries state
  const [searchQuery, setSearchQuery] = useState<string>('lawn suit');

  // Customer Account session simulator
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  // 1. Preload specified 3 items in cart to match requested bills:
  // - Printed Lawn 3-Piece suit Sage Green size M Qty 1 Rs 2,999
  // - Men's Linen Kurta White Size L Qty 2 Rs 4,998 (2 * 2499)
  // - Girls Summer Frock pink Qty 1 Rs 1,499
  const initialCart: CartItem[] = [
    {
      id: 'p1-M-Sage Green',
      product: products[0], // Printed Lawn 3-Piece Suit (Rs. 2999)
      selectedSize: 'M',
      selectedColor: 'Sage Green',
      quantity: 1
    },
    {
      id: 'p2-L-White',
      product: products[1], // Men's Linen Kurta (Rs. 2499)
      selectedSize: 'L',
      selectedColor: 'White',
      quantity: 2
    },
    {
      id: 'p3-6-7Y-Pink',
      product: products[2], // Girls Summer Frock (Rs. 1499)
      selectedSize: '6-7Y',
      selectedColor: 'Pink',
      quantity: 1
    }
  ];

  const [cart, setCart] = useState<CartItem[]>(initialCart);

  // 2. Preload specified items into Wishlist for realism
  const [wishlist, setWishlist] = useState<Product[]>([
    products[3], // Boys Cargo Shorts
    products[4]  // Women's Wrap Dress
  ]);

  // Quick helper to scroll to top smoothly when navigation triggers
  const executeNavigation = (screen: ScreenId) => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setCurrentScreen(screen);
  };

  // ------------------------------------------------------------------------
  // CART ACTIONS STATE HANDLERS
  // ------------------------------------------------------------------------
  const handleAddToCart = (product: Product, size: string, color: string) => {
    const compositeId = `${product.id}-${size}-${color}`;
    setCart((prev) => {
      const match = prev.find((item) => item.id === compositeId);
      if (match) {
        return prev.map((item) =>
          item.id === compositeId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: compositeId,
          product,
          selectedSize: size,
          selectedColor: color,
          quantity: 1
        }
      ];
    });
  };

  const handleRemoveFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUpdateCartQty = (id: string, qty: number) => {
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: qty } : item))
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // ------------------------------------------------------------------------
  // WISHLIST ACTIONS STATE HANDLERS
  // ------------------------------------------------------------------------
  const handleAddToWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        // Toggle action: if exists, remove it
        return prev.filter((p) => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  // ------------------------------------------------------------------------
  // SEARCH SUBMISSION HANDLER
  // ------------------------------------------------------------------------
  const handleSearchSubmit = (q: string) => {
    setSearchQuery(q);
    executeNavigation(ScreenId.SEARCH_RESULTS);
  };

  // ------------------------------------------------------------------------
  // SELECT PRODUCT FOR DETAIL VIEW
  // ------------------------------------------------------------------------
  const handleSelectProduct = (product: Product) => {
    setCurrentProduct(product);
    executeNavigation(ScreenId.PRODUCT_DETAIL);
  };

  // Derived counts for the Header notification badges
  const cartBadgeCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const wishlistBadgeCount = wishlist.length;

  return (
    <div id="velour-react-root" className="min-h-screen flex flex-col bg-[#FAF9F6] text-stone-900 selection:bg-amber-100 selection:text-amber-900 scrollbar-none">
      
      {/* Brand Header */}
      <Header
        currentScreen={currentScreen}
        onNavigate={executeNavigation}
        cartCount={cartBadgeCount}
        wishlistCount={wishlistBadgeCount}
        isLoggedIn={isLoggedIn}
        onSearch={handleSearchSubmit}
      />

      {/* Main Screen Router Box */}
      <main className="flex-grow">
        {(() => {
          switch (currentScreen) {
            // ----------------------------------------------------------------
            // SPECIALIST VIEWS: HOMEPAGE, SHOP & DETAIL
            // ----------------------------------------------------------------
            case ScreenId.HOME:
              return (
                <HomeView
                  onNavigate={executeNavigation}
                  onSelectProduct={handleSelectProduct}
                  onAddToCart={handleAddToCart}
                  onAddToWishlist={handleAddToWishlist}
                  wishlist={wishlist}
                />
              );

            case ScreenId.SHOP:
            case ScreenId.CATEGORY_WOMEN:
            case ScreenId.SEARCH_RESULTS:
              return (
                <ShopView
                  screenId={currentScreen}
                  onNavigate={executeNavigation}
                  onSelectProduct={handleSelectProduct}
                  onAddToCart={handleAddToCart}
                  onAddToWishlist={handleAddToWishlist}
                  wishlist={wishlist}
                  searchQuery={searchQuery}
                  onSearchSubmit={handleSearchSubmit}
                />
              );

            case ScreenId.PRODUCT_DETAIL:
              return (
                <ProductDetailView
                  product={currentProduct}
                  onAddToCart={handleAddToCart}
                  onAddToWishlist={handleAddToWishlist}
                  wishlist={wishlist}
                  onNavigate={executeNavigation}
                  onSelectProduct={handleSelectProduct}
                />
              );

            // ----------------------------------------------------------------
            // CHECKOUT FLOW & TEXT-SUPPORT VIEWS
            // ----------------------------------------------------------------
            case ScreenId.CART:
            case ScreenId.CHECKOUT:
            case ScreenId.ORDER_CONFIRMATION:
            case ScreenId.ORDER_TRACKING:
            case ScreenId.CONTACT_US:
              return (
                <CartCheckoutTrackingView
                  screenId={currentScreen}
                  onNavigate={executeNavigation}
                  cart={cart}
                  setCart={setCart}
                  onRemoveFromCart={handleRemoveFromCart}
                  onUpdateCartQty={handleUpdateCartQty}
                  onClearCart={handleClearCart}
                />
              );

            // ----------------------------------------------------------------
            // LEGAL & FAQ POLICY PAGES
            // ----------------------------------------------------------------
            case ScreenId.ABOUT_US:
            case ScreenId.FAQ:
            case ScreenId.SIZE_GUIDE:
            case ScreenId.SHIPPING_RETURNS:
            case ScreenId.PRIVACY_POLICY:
            case ScreenId.NOT_FOUND:
              return (
                <PolicyViews
                  screenId={currentScreen}
                  onNavigate={executeNavigation}
                />
              );

            // ----------------------------------------------------------------
            // USER ACCOUNT SIGNUP, MY ORDERS & PANEL DASHBOARD VIEWS
            // ----------------------------------------------------------------
            case ScreenId.REGISTER:
            case ScreenId.LOGIN:
            case ScreenId.FORGOT_PASSWORD:
            case ScreenId.RESET_PASSWORD:
            case ScreenId.USER_DASHBOARD:
            case ScreenId.MY_ORDERS:
            case ScreenId.ORDER_DETAIL:
            case ScreenId.SAVED_ADDRESSES:
            case ScreenId.WISHLIST:
              return (
                <AccountViews
                  screenId={currentScreen}
                  onNavigate={executeNavigation}
                  isLoggedIn={isLoggedIn}
                  setIsLoggedIn={setIsLoggedIn}
                  wishlist={wishlist}
                  onRemoveFromWishlist={(product) => handleAddToWishlist(product)}
                  onAddToCart={handleAddToCart}
                />
              );

            default:
              return (
                <PolicyViews
                  screenId={ScreenId.NOT_FOUND}
                  onNavigate={executeNavigation}
                />
              );
          }
        })()}
      </main>

      {/* Brand Footer */}
      <Footer onNavigate={executeNavigation} />

      {/* Floating Developer Screen Selector control panel */}
      <DevScreenSelector
        currentScreen={currentScreen}
        onSelectScreen={executeNavigation}
      />
    </div>
  );
}
