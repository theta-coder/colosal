import React, { useState } from 'react';
import { ScreenId } from '../types';
import { Layers, ChevronUp, ChevronDown, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DevScreenSelectorProps {
  currentScreen: ScreenId;
  onSelectScreen: (screenId: ScreenId) => void;
}

export default function DevScreenSelector({
  currentScreen,
  onSelectScreen
}: DevScreenSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const screensList = [
    { id: ScreenId.HOME, num: '1', name: 'Homepage' },
    { id: ScreenId.ABOUT_US, num: '2', name: 'About Us' },
    { id: ScreenId.SHOP, num: '3', name: 'Shop / All Products' },
    { id: ScreenId.CATEGORY_WOMEN, num: '4', name: "Category: Women's" },
    { id: ScreenId.PRODUCT_DETAIL, num: '5', name: 'Single Product Details' },
    { id: ScreenId.SEARCH_RESULTS, num: '6', name: 'Search Results' },
    { id: ScreenId.CART, num: '7', name: 'Shopping Cart' },
    { id: ScreenId.CHECKOUT, num: '8', name: 'Checkout Page' },
    { id: ScreenId.ORDER_CONFIRMATION, num: '9', name: 'Order Confirmation 🎉' },
    { id: ScreenId.ORDER_TRACKING, num: '10', name: 'Order Tracking' },
    { id: ScreenId.REGISTER, num: '11', name: 'Registration Page' },
    { id: ScreenId.LOGIN, num: '12', name: 'Login Page' },
    { id: ScreenId.FORGOT_PASSWORD, num: '13', name: 'Forgot Password' },
    { id: ScreenId.RESET_PASSWORD, num: '14', name: 'Reset Password' },
    { id: ScreenId.USER_DASHBOARD, num: '15', name: 'User Dashboard' },
    { id: ScreenId.MY_ORDERS, num: '16', name: 'My Orders' },
    { id: ScreenId.ORDER_DETAIL, num: '17', name: 'Single Order Details' },
    { id: ScreenId.SAVED_ADDRESSES, num: '18', name: 'Saved Addresses' },
    { id: ScreenId.WISHLIST, num: '19', name: 'My Wishlist' },
    { id: ScreenId.CONTACT_US, num: '20', name: 'Contact Us Office' },
    { id: ScreenId.FAQ, num: '21', name: 'FAQ Page' },
    { id: ScreenId.SIZE_GUIDE, num: '22', name: 'Size Guide Charts' },
    { id: ScreenId.SHIPPING_RETURNS, num: '23', name: 'Shipping & Returns Policy' },
    { id: ScreenId.PRIVACY_POLICY, num: '24', name: 'Privacy Policy' },
    { id: ScreenId.NOT_FOUND, num: '25', name: '404 Page Not Found' }
  ];

  return (
    <div id="dev-panel" className="fixed bottom-4 left-4 z-50 font-sans">
      {/* Active screen preview label */}
      <motion.button
        id="dev-panel-toggle"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2.5 bg-zinc-900 border border-zinc-800 text-white rounded-full shadow-2xl text-xs font-semibold hover:bg-zinc-800 transition-colors duration-200 cursor-pointer"
        whileTap={{ scale: 0.95 }}
      >
        <Layers className="h-4 w-4 text-amber-400 animate-pulse" />
        <span>SCREEN {screensList.find((s) => s.id === currentScreen)?.num}: {screensList.find((s) => s.id === currentScreen)?.name}</span>
        {isOpen ? <ChevronDown className="h-3 w-3" /> : <ChevronUp className="h-3 w-3" />}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="dev-panel-menu"
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-12 left-0 w-80 max-h-[380px] overflow-y-auto bg-zinc-900 border border-stone-800 text-stone-200 rounded-xl shadow-2xl p-3 flex flex-col gap-1.5 scrollbar-thin"
          >
            <div className="border-b border-zinc-800 pb-2 mb-1.5 px-1 flex items-center justify-between">
              <span className="text-3xs uppercase tracking-widest text-amber-500 font-bold">Select from 25 Screens</span>
              <span className="text-4xs bg-zinc-800 text-zinc-300 font-mono px-2 py-0.5 rounded-full">VELOUR Ecom</span>
            </div>

            {screensList.map((sc) => {
              const isActive = sc.id === currentScreen;
              return (
                <button
                  key={sc.id}
                  id={`dev-nav-${sc.id}`}
                  onClick={() => {
                    onSelectScreen(sc.id);
                    setIsOpen(false);
                  }}
                  className={`flex items-center justify-between text-left text-2xs px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-amber-600 text-white font-semibold'
                      : 'hover:bg-zinc-850 text-stone-300 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-3xs text-amber-400 font-bold w-4">#{sc.num}</span>
                    <span>{sc.name}</span>
                  </div>
                  {isActive && <CheckCircle2 className="h-3 w-3 text-white" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
