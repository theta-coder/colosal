import React, { useState } from 'react';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../types';
import { motion } from 'motion/react';

interface ProductCardProps {
  key?: any;
  product: Product;
  onAddToCart: (product: Product, selectedSize: string, selectedColor: string) => void;
  onAddToWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onProductClick: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
  onAddToWishlist,
  isWishlisted,
  onProductClick
}: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0] || 'White');
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      id={`product-card-${product.id}`}
      className="group relative bg-white border border-stone-100 rounded-lg overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col h-full"
      whileHover={{ y: -4 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Upper Thumbnail Section */}
      <div className="relative aspect-[3/4] bg-stone-50 overflow-hidden cursor-pointer" onClick={() => onProductClick(product)}>
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
        />

        {/* Brand Badge overlay */}
        {product.badge && (
          <span
            id={`badge-${product.id}`}
            className={`absolute top-3 left-3 text-2xs uppercase tracking-wider font-semibold px-2.5 py-1 rounded-sm shadow-xs ${
              product.badge === 'New'
                ? 'bg-emerald-600 text-white'
                : product.badge === 'Sale'
                ? 'bg-rose-600 text-white'
                : 'bg-amber-700 text-white'
            }`}
          >
            {product.badge}
          </span>
        )}

        {/* Quick Size Select Overlay on Hover */}
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 via-black/40 to-transparent p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <p className="text-white text-3xs uppercase tracking-widest font-semibold mb-1 text-center">Quick Add Size</p>
          <div className="flex flex-wrap justify-center gap-1">
            {product.sizes.map((sz) => (
              <button
                key={sz}
                id={`add-size-${sz}-${product.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedSize(sz);
                  onAddToCart(product, sz, selectedColor);
                }}
                className={`text-2xs font-semibold h-7 px-2 rounded-sm border ${
                  selectedSize === sz
                    ? 'bg-amber-600 border-amber-600 text-white'
                    : 'bg-white/20 border-white/30 text-white hover:bg-white/40'
                } transition-colors`}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>

        {/* Wishlist Button Overlay */}
        <button
          id={`wishlist-btn-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onAddToWishlist(product);
          }}
          className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/95 hover:bg-white text-stone-700 hover:text-rose-600 flex items-center justify-center shadow-xs hover:scale-110 transition-all cursor-pointer"
          title="Add to Wishlist"
        >
          <Heart
            className={`h-4 w-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`}
          />
        </button>
      </div>

      {/* Product Information Section */}
      <div className="p-4 flex flex-col grow">
        <div className="flex items-center justify-between gap-1 mb-1.5">
          <span className="text-3xs uppercase tracking-widest text-stone-400 font-semibold">{product.category} / {product.subCategory}</span>
          <div className="flex items-center gap-0.5" title={`${product.rating} stars`}>
            <Star className="h-2.5 w-2.5 fill-amber-500 text-amber-500" />
            <span className="text-3xs font-medium text-stone-600">{product.rating}</span>
          </div>
        </div>

        <h3
          id={`product-title-${product.id}`}
          className="text-xs font-semibold text-stone-800 line-clamp-1 group-hover:text-amber-700 cursor-pointer mb-2"
          onClick={() => onProductClick(product)}
        >
          {product.name}
        </h3>

        <div className="mt-auto pt-3 border-t border-stone-50 flex items-end justify-between">
          <div className="flex flex-col">
            {product.originalPrice ? (
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-stone-900">Rs. {product.price.toLocaleString()}</span>
                <span className="text-3xs line-through text-stone-400 font-medium">Rs. {product.originalPrice.toLocaleString()}</span>
              </div>
            ) : (
              <span className="text-xs font-bold text-stone-900">Rs. {product.price.toLocaleString()}</span>
            )}
            <span className="text-5xs text-stone-400 uppercase tracking-wide">{product.fabric} Fabric</span>
          </div>

          <button
            id={`add-to-cart-simple-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product, selectedSize, selectedColor);
            }}
            className="h-8 px-3 rounded-sm bg-stone-900 hover:bg-amber-700 text-white font-medium text-2xs flex items-center gap-1 transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-3 w-3" />
            <span>Bag</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
