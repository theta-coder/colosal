import React from 'react';
import { ScreenId } from '../types';
import { Instagram, Facebook, Twitter, Pin as Pinterest } from 'lucide-react';
// We'll simulate Tiktok icon via SVG inside code custom styled to look identical.

interface FooterProps {
  onNavigate: (screen: ScreenId) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="footer bg-stone-900 text-stone-300 font-sans border-t border-stone-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Column 1 — Brand */}
          <div className="flex flex-col gap-4">
            <div onClick={() => onNavigate(ScreenId.HOME)} className="cursor-pointer select-none">
              <span className="text-2xl font-display font-semibold tracking-widest text-[#FAF9F6] leading-none">
                VELOUR
              </span>
              <p className="text-5xs tracking-[0.25em] text-amber-500 font-semibold uppercase mt-0.5">
                Wear the feeling.
              </p>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed max-w-xs mt-2">
              VELOUR is a Pakistani clothing brand crafting premium everyday wear for men, women, and kids since 2019.
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-white mb-5">Quick Links</h4>
            <div className="flex flex-col gap-3.5 text-xs text-stone-400">
              <button onClick={() => onNavigate(ScreenId.HOME)} className="text-left hover:text-amber-400 transition-colors cursor-pointer">Home</button>
              <button onClick={() => onNavigate(ScreenId.SHOP)} className="text-left hover:text-amber-400 transition-colors cursor-pointer">Shop All Products</button>
              <button onClick={() => onNavigate(ScreenId.ABOUT_US)} className="text-left hover:text-amber-400 transition-colors cursor-pointer">About Us</button>
              <button onClick={() => onNavigate(ScreenId.CONTACT_US)} className="text-left hover:text-amber-400 transition-colors cursor-pointer">Contact Us</button>
              <button onClick={() => onNavigate(ScreenId.FAQ)} className="text-left hover:text-amber-400 transition-colors cursor-pointer">FAQs Accordion</button>
              <button onClick={() => onNavigate(ScreenId.SIZE_GUIDE)} className="text-left hover:text-amber-400 transition-colors cursor-pointer">Flat Size Guide</button>
            </div>
          </div>

          {/* Column 3 — Customer Care */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-white mb-5">Customer Care</h4>
            <div className="flex flex-col gap-3.5 text-xs text-stone-400">
              <button onClick={() => onNavigate(ScreenId.SHIPPING_RETURNS)} className="text-left hover:text-amber-400 transition-colors cursor-pointer">Shipping & Returns</button>
              <button onClick={() => onNavigate(ScreenId.PRIVACY_POLICY)} className="text-left hover:text-amber-400 transition-colors cursor-pointer">Privacy Policy</button>
              <button onClick={() => onNavigate(ScreenId.SHIPPING_RETURNS)} className="text-left hover:text-amber-400 transition-colors cursor-pointer">Terms & Conditions</button>
              <button onClick={() => onNavigate(ScreenId.ORDER_TRACKING)} className="text-left hover:text-amber-400 transition-colors cursor-pointer">Track My Order (TCS)</button>
              <button onClick={() => onNavigate(ScreenId.USER_DASHBOARD)} className="text-left hover:text-amber-400 transition-colors cursor-pointer">My Account Profile</button>
            </div>
          </div>

          {/* Column 4 — Contact Info */}
          <div className="flex flex-col">
            <h4 className="text-xs uppercase tracking-widest font-bold text-white mb-5">Contact Info</h4>
            <div className="flex flex-col gap-4 text-xs text-stone-400">
              <div>
                <span className="block font-semibold text-stone-300">Email Address:</span>
                <a href="mailto:support@velour.pk" className="hover:text-amber-400 transition-colors">support@velour.pk</a>
              </div>
              <div>
                <span className="block font-semibold text-stone-300">Helper Hotline:</span>
                <a href="tel:+923001234567" className="hover:text-amber-400 transition-colors">+92 300 1234567</a>
              </div>
              <div>
                <span className="block font-semibold text-stone-300">Flagship Store Lahore:</span>
                <p className="leading-relaxed text-stone-400">24-B, MM Alam Road, Gulberg III, Lahore, Pakistan</p>
              </div>
            </div>
          </div>

          {/* Column 5 — Social Media */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-white mb-5">Follow Us</h4>
            <p className="text-xs text-stone-400 mb-4 leading-relaxed">Tag us in your wardrobe photos for a chance to be featured!</p>
            <div className="flex items-center gap-3.5">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="h-9 w-9 rounded-full bg-stone-800 hover:bg-amber-600 hover:text-white flex items-center justify-center transition-colors text-stone-400 shadow-sm" title="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="h-9 w-9 rounded-full bg-stone-800 hover:bg-amber-600 hover:text-white flex items-center justify-center transition-colors text-stone-400 shadow-sm" title="Facebook">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="h-9 w-9 rounded-full bg-stone-800 hover:bg-amber-600 hover:text-white flex items-center justify-center transition-colors text-stone-400 shadow-sm" title="TikTok">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.09-1.47-.17-.12-.32-.26-.47-.4-.06 3.12-.04 6.24-.07 9.35-.07 1.83-.58 3.74-1.8 5.12-1.41 1.62-3.67 2.45-5.78 2.39-2.37-.07-4.75-1.14-6.09-3.1-1.52-2.19-1.74-5.26-.58-7.67.97-2.07 3.01-3.66 5.3-3.98v4.11c-.95.12-1.95.53-2.52 1.32-.73 1.01-.63 2.57.24 3.48.81.87 2.14 1.07 3.14.49.88-.51 1.25-1.54 1.21-2.53-.02-3.41-.01-6.82-.01-10.23z" />
                </svg>
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="h-9 w-9 rounded-full bg-stone-800 hover:bg-amber-600 hover:text-white flex items-center justify-center transition-colors text-stone-400 shadow-sm" title="Pinterest">
                <Pinterest className="h-4 w-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="border-t border-stone-800 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© 2026 VELOUR. All rights reserved. | Designed with love in Lahore 🇵🇰</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-stone-300 transition-colors cursor-pointer" onClick={() => onNavigate(ScreenId.PRIVACY_POLICY)}>Privacy policy</span>
            <span className="hover:text-stone-300 transition-colors cursor-pointer" onClick={() => onNavigate(ScreenId.SHIPPING_RETURNS)}>Terms of sale</span>
            <span className="hover:text-stone-300 transition-colors cursor-pointer">Sitemap</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
