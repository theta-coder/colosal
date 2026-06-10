import React, { useState, useMemo } from 'react';
import { ScreenId, Product } from '../types';
import { products } from '../data';
import { Filter, SlidersHorizontal, Search, RotateCcw, AlertCircle, ShoppingBag, X } from 'lucide-react';
import { motion } from 'motion/react';
import ProductCard from './ProductCard';

interface ShopViewProps {
  screenId: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
  onAddToWishlist: (product: Product) => void;
  wishlist: Product[];
  searchQuery?: string;
  onSearchSubmit?: (q: string) => void;
}

export default function ShopView({
  screenId,
  onNavigate,
  onSelectProduct,
  onAddToCart,
  onAddToWishlist,
  wishlist,
  searchQuery = '',
  onSearchSubmit
}: ShopViewProps) {
  // Filters State
  const [filterCategory, setFilterCategory] = useState<string[]>([]);
  const [filterSize, setFilterSize] = useState<string[]>([]);
  const [filterColor, setFilterColor] = useState<string[]>([]);
  const [filterFabric, setFilterFabric] = useState<string[]>([]);
  const [priceMax, setPriceMax] = useState<number>(10000);
  const [inStockOnly, setInStockOnly] = useState<boolean>(true);
  const [sortOption, setSortOption] = useState<string>('Featured');

  // Sub-category filters for Women collection tab (Pill State)
  const [activeWomenSub, setActiveWomenSub] = useState<string>('All');

  // Interactive Local search for the Page
  const [localSearchInput, setLocalSearchInput] = useState(searchQuery);

  const handleNav = (screen: ScreenId) => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    onNavigate(screen);
  };

  // Preset Filters lists
  const categoriesList = ['Men', 'Women', 'Kids', 'Unstitched'];
  const sizesList = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'];
  const colorsList = ['White', 'Navy', 'Beige', 'Olive', 'Red', 'Pink', 'Sky Blue', 'Mustard', 'Maroon', 'Charcoal', 'Khaki', 'Black'];
  const fabricsList = ['Lawn', 'Linen', 'Cotton', 'Chiffon', 'Khaddar', 'Silk-Blend'];

  // Toggle helpers
  const handleToggleCategory = (cat: string) => {
    setFilterCategory(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]);
  };
  const handleToggleSize = (size: string) => {
    setFilterSize(prev => prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]);
  };
  const handleToggleColor = (col: string) => {
    setFilterColor(prev => prev.includes(col) ? prev.filter(c => c !== col) : [...prev, col]);
  };
  const handleToggleFabric = (fab: string) => {
    setFilterFabric(prev => prev.includes(fab) ? prev.filter(f => f !== fab) : [...prev, fab]);
  };

  const clearAllFilters = () => {
    setFilterCategory([]);
    setFilterSize([]);
    setFilterColor([]);
    setFilterFabric([]);
    setPriceMax(10000);
    setInStockOnly(false);
    setSortOption('Featured');
    setActiveWomenSub('All');
    setLocalSearchInput('');
  };

  // Filter & Sort Logic execution
  const processedProducts = useMemo(() => {
    let result = [...products];

    // 1. Filter by General Screen Scope
    if (screenId === ScreenId.CATEGORY_WOMEN) {
      result = result.filter(p => p.category === 'Women' || p.category === 'Unstitched');
      
      // Horizontal Pill filtering for sub-categories
      if (activeWomenSub !== 'All') {
        const subMap: Record<string, string> = {
          'Lawn Suits': 'Lawn Suits',
          'Unstitched': 'Lawn Suits', // Map unstitched category
          'Kurtis': 'Kurtis',
          'Dresses': 'Dresses',
          'Dupattas': 'Dupattas',
          'Trousers': 'Trousers'
        };
        const targetSub = subMap[activeWomenSub];
        if (targetSub) {
          result = result.filter(p => p.subCategory === targetSub);
        }
      }
    }

    // 2. Filter by Search Query
    const activeQuery = (screenId === ScreenId.SEARCH_RESULTS) ? searchQuery : localSearchInput;
    if (activeQuery) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(activeQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(activeQuery.toLowerCase()) ||
        p.subCategory.toLowerCase().includes(activeQuery.toLowerCase()) ||
        p.fabric.toLowerCase().includes(activeQuery.toLowerCase())
      );
    }

    // 3. User Filter Sidebar Checkboxes
    if (filterCategory.length > 0) {
      result = result.filter(p => filterCategory.includes(p.category));
    }
    if (filterSize.length > 0) {
      // Any match inside arrays
      result = result.filter(p => p.sizes.some(s => filterSize.includes(s)));
    }
    if (filterColor.length > 0) {
      result = result.filter(p => p.colors.some(col => filterColor.includes(col)));
    }
    if (filterFabric.length > 0) {
      result = result.filter(p => filterFabric.includes(p.fabric));
    }

    // Price Filter
    result = result.filter(p => p.price <= priceMax);

    // Availability Filter
    if (inStockOnly) {
      result = result.filter(p => p.inStock);
    }

    // 4. Sort Options Sorting
    if (sortOption === 'Price: Low to High') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'Price: High to Low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'Newest First') {
      result.sort((a, b) => (a.badge === 'New' ? -1 : 1));
    } else if (sortOption === 'Best Sellers') {
      result.sort((a, b) => (a.badge === 'Best Seller' ? -1 : 1));
    } else if (sortOption === 'Most Reviewed') {
      result.sort((a, b) => b.reviewsCount - a.reviewsCount);
    }

    return result;
  }, [screenId, searchQuery, localSearchInput, filterCategory, filterSize, filterColor, filterFabric, priceMax, inStockOnly, sortOption, activeWomenSub]);

  const handleLocalSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(localSearchInput);
    }
  };

  // Breadcrumbs title helper
  const getPageTitle = () => {
    switch (screenId) {
      case ScreenId.CATEGORY_WOMEN:
        return "Women's Collection";
      case ScreenId.SEARCH_RESULTS:
        return "Search Results";
      default:
        return "All Products";
    }
  };

  const getBreadcrumbLabel = () => {
    switch (screenId) {
      case ScreenId.CATEGORY_WOMEN:
        return "Women";
      case ScreenId.SEARCH_RESULTS:
        return "Search";
      default:
        return "Shop";
    }
  };

  return (
    <div id="shop-page-wrapper" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 font-sans">
      {/* 1. Page Header and Breadcrumb */}
      <div className="py-4 text-3xs uppercase tracking-widest text-[#C5A880] flex items-center gap-1.5 font-sans">
        <span onClick={() => handleNav(ScreenId.HOME)} className="cursor-pointer hover:text-amber-700">Home</span>
        <span>&gt;</span>
        <span className="text-stone-850 font-bold">{getBreadcrumbLabel()}</span>
      </div>

      <div className="text-center pt-2 pb-10">
        <h1 id="shop-page-heading" className="text-2xl md:text-4xl font-display font-medium text-stone-900 tracking-tight">{getPageTitle()}</h1>
        <p className="text-xs text-stone-500 mt-2">
          {screenId === ScreenId.CATEGORY_WOMEN
            ? "From casual everyday wear to festive occasion dresses — curated just for you."
            : "Explore our complete collection — premium, breathable, stitched with love in Lahore."}
        </p>
      </div>

      {/* 2. Interactive Page Elements unique to each screen */}

      {/* A. Search prefilled header if Search Page */}
      {screenId === ScreenId.SEARCH_RESULTS && (
        <div id="search-view-header" className="max-w-xl mx-auto mb-10 text-center">
          <form onSubmit={handleLocalSearchSubmit} className="relative bg-white border border-stone-250 rounded-lg p-2 shadow-xs flex items-center mb-4">
            <Search className="absolute left-4.5 h-4 w-4 text-stone-400" />
            <input
              type="text"
              value={localSearchInput}
              onChange={(e) => setLocalSearchInput(e.target.value)}
              placeholder="Search for clothes (e.g. lawn suit, white kurta)..."
              className="w-full text-xs pl-11 pr-4 py-2 outline-none text-stone-850"
            />
            {localSearchInput && (
              <X className="h-4 w-4 text-stone-400 hover:text-stone-700 ml-1 cursor-pointer mr-2" onClick={() => setLocalSearchInput('')} />
            )}
            <button type="submit" className="px-5 py-2 bg-stone-900 text-white rounded font-bold text-3xs uppercase tracking-widest hover:bg-amber-700 shadow-sm">Search</button>
          </form>
          {processedProducts.length > 0 ? (
            <p className="text-2xs font-semibold text-stone-605">
              Showing {processedProducts.length} results matching "<strong>{searchQuery || localSearchInput}</strong>"
            </p>
          ) : null}
        </div>
      )}

      {/* B. Horizontal Subcategory Pills if Women Category Page */}
      {screenId === ScreenId.CATEGORY_WOMEN && (
        <div className="space-y-8 mb-12">
          {/* Pill navigation */}
          <div id="women-sub-category-pills" className="flex flex-wrap items-center justify-center gap-1.5 border-b border-stone-100 pb-3">
            {['All', 'Lawn Suits', 'Unstitched', 'Kurtis', 'Dresses', 'Dupattas', 'Trousers'].map((pill) => (
              <button
                key={pill}
                onClick={() => {
                  setActiveWomenSub(pill);
                  window.scrollTo({ top: 220, behavior: 'smooth' });
                }}
                className={`px-4.5 py-2 rounded-full text-4xs uppercase tracking-wider font-bold transition-all cursor-pointer ${
                  activeWomenSub === pill
                    ? 'bg-stone-900 text-white shadow-xs'
                    : 'bg-white hover:bg-stone-55 border border-stone-150 text-stone-600 hover:text-stone-900'
                }`}
              >
                {pill}
              </button>
            ))}
          </div>

          {/* Special Feature Summer Edit Banner */}
          <div className="bg-linear-to-r from-stone-50 via-stone-100/30 to-amber-50/20 rounded-xl p-8 border border-stone-100 flex flex-col md:flex-row items-center justify-between gap-6 max-w-5xl mx-auto shadow-xs">
            <div className="space-y-2">
              <span className="text-4xs uppercase tracking-widest text-[#C5A880] font-bold block">Exclusive Capsule</span>
              <h3 className="text-lg md:text-2xl font-display font-semibold text-stone-900">Summer Edit is Here</h3>
              <p className="text-3xs text-stone-600 leading-relaxed max-w-md">
                Master the season’s heat in double-washed, breathable Lawn, cotton, and linen coordinate sets pre-locked against dye-run shrinking.
              </p>
            </div>
            <button
              onClick={() => {
                setActiveWomenSub('Lawn Suits');
                window.scrollTo({ top: 380, behavior: 'smooth' });
              }}
              className="shrink-0 px-6 py-3 bg-[#1F1F1F] hover:bg-amber-700 text-white text-3xs font-bold uppercase tracking-widest transition rounded-sm cursor-pointer"
            >
              Shop Summer Edit
            </button>
          </div>
        </div>
      )}

      {/* 3. Main Filter & Grid Sidebar Split */}
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Filters Sidebar (Left, 1/4 width on desktop) */}
        <aside id="filters-sidebar" className="w-full lg:w-64 shrink-0 flex flex-col gap-6 bg-white p-5 border border-stone-150 rounded-lg shadow-xs h-fit self-start">
          <div className="flex items-center justify-between pb-3 border-b border-stone-100">
            <span className="flex items-center gap-1.5 text-3xs uppercase tracking-widest font-bold text-stone-900">
              <SlidersHorizontal className="h-4 w-4 text-[#C5A880]" />
              Filter Options
            </span>
            <button onClick={clearAllFilters} className="text-4xs text-amber-700 hover:underline font-semibold cursor-pointer">
              Clear All
            </button>
          </div>

          {/* Section: Category (Unless preset to category page) */}
          {screenId !== ScreenId.CATEGORY_WOMEN && (
            <div className="space-y-2 pb-4 border-b border-stone-100">
              <h4 className="text-3xs uppercase tracking-wider font-bold text-stone-905">Category</h4>
              <div className="space-y-1.5">
                {categoriesList.map(cat => (
                  <label key={cat} className="flex items-center gap-2 text-2xs cursor-pointer select-none text-stone-605">
                    <input
                      type="checkbox"
                      checked={filterCategory.includes(cat)}
                      onChange={() => handleToggleCategory(cat)}
                      className="rounded text-amber-600 border-stone-300 focus:ring-amber-500 h-3.5 w-3.5 cursor-pointer"
                    />
                    <span>{cat} Collection</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Section: Size */}
          <div className="space-y-2 pb-4 border-b border-stone-100">
            <h4 className="text-3xs uppercase tracking-wider font-bold text-stone-905">Sizes Available</h4>
            <div className="grid grid-cols-4 gap-1.5">
              {sizesList.map(size => {
                const isSelected = filterSize.includes(size);
                return (
                  <button
                    key={size}
                    onClick={() => handleToggleSize(size)}
                    className={`h-7 text-4xs font-bold border transition rounded-sm cursor-pointer ${
                      isSelected
                        ? 'bg-stone-900 border-stone-900 text-white'
                        : 'bg-white border-stone-200 hover:border-stone-500 text-stone-600'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section: Fabric */}
          <div className="space-y-2 pb-4 border-b border-stone-100">
            <h4 className="text-3xs uppercase tracking-wider font-bold text-[#C5A880]">Fabric Weaves</h4>
            <div className="space-y-1.5">
              {fabricsList.map(fab => (
                <label key={fab} className="flex items-center gap-2 text-2xs cursor-pointer select-none text-stone-605">
                  <input
                    type="checkbox"
                    checked={filterFabric.includes(fab)}
                    onChange={() => handleToggleFabric(fab)}
                    className="rounded text-amber-600 border-stone-300 focus:ring-amber-500 h-3.5 w-3.5 cursor-pointer"
                  />
                  <span>{fab}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Section: Color Swatches */}
          <div className="space-y-2 pb-4 border-b border-stone-100">
            <h4 className="text-3xs uppercase tracking-wider font-bold text-stone-905">Color Presets</h4>
            <div className="flex flex-wrap gap-1.5">
              {colorsList.map(col => {
                const isSelected = filterColor.includes(col);
                return (
                  <button
                    key={col}
                    onClick={() => handleToggleColor(col)}
                    className={`px-2.5 py-1 text-5xs font-bold tracking-wider rounded border transition flex items-center justify-center uppercase cursor-pointer ${
                      isSelected
                        ? 'bg-amber-600 border-amber-600 text-white shadow-xs'
                        : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-600'
                    }`}
                  >
                    {col}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section: Price Range */}
          <div className="space-y-2.5 pb-4 border-b border-stone-100">
            <div className="flex items-center justify-between text-3xs font-bold uppercase">
              <span className="text-stone-905">Price Caps</span>
              <span className="text-amber-700 font-mono">Max Rs. {priceMax.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="500"
              max="10000"
              step="250"
              value={priceMax}
              onChange={(e) => setPriceMax(Number(e.target.value))}
              className="w-full accent-amber-600 cursor-pointer"
            />
            <div className="flex items-center justify-between text-4xs text-stone-400 font-mono">
              <span>Rs. 500</span>
              <span>Rs. 10,000</span>
            </div>
          </div>

          {/* Status availability setting */}
          <div className="flex items-center justify-between">
            <label htmlFor="avail-toggle" className="text-2xs font-semibold text-stone-605 cursor-pointer">In Stock Only</label>
            <input
              type="checkbox"
              id="avail-toggle"
              checked={inStockOnly}
              onChange={e => setInStockOnly(e.target.checked)}
              className="rounded text-amber-600 border-stone-300 focus:ring-amber-500 cursor-pointer h-4 w-4"
            />
          </div>

          <button onClick={clearAllFilters} className="w-full py-2 bg-stone-50 hover:bg-stone-100 border border-stone-200 rounded text-4xs uppercase tracking-widest font-bold text-stone-700 flex items-center justify-center gap-1.5 cursor-pointer">
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Filters
          </button>
        </aside>

        {/* Product Grid Area (right, 3/4 width on desktop) */}
        <div className="flex-grow space-y-6">
          {/* Top Sort / Utilities Bar */}
          <div className="bg-white border border-stone-150 p-3 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4 text-2xs text-stone-550 shadow-2xs font-sans">
            <span className="font-semibold text-stone-800 uppercase tracking-widest leading-none">
              Showing 1–{processedProducts.length} of {processedProducts.length === 16 ? '148' : processedProducts.length} Products
            </span>
            
            <div className="flex items-center gap-2">
              <span className="text-4xs uppercase tracking-wider font-bold">Sort By</span>
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="text-stone-800 text-2xs px-2.5 py-1.5 bg-stone-50 border border-stone-200 outline-none rounded-sm min-w-44 focus:ring-1 focus:ring-amber-500"
              >
                <option value="Featured">Featured Collection</option>
                <option value="Price: Low to High">Price: Low to High</option>
                <option value="Price: High to Low">Price: High to Low</option>
                <option value="Newest First">Newest First</option>
                <option value="Best Sellers">Best Sellers</option>
                <option value="Most Reviewed">Most Reviewed</option>
              </select>
            </div>
          </div>

          {/* Product Cards Grid layout */}
          {processedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {processedProducts.map((p) => (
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
          ) : (
            /* ZERO SEARCH STATE DESIGN */
            <div id="zero-state-grid" className="bg-white border border-stone-150 rounded-lg p-16 text-center max-w-lg mx-auto font-sans mt-8 flex flex-col items-center">
              <AlertCircle className="h-12 w-12 text-stone-300 mb-4 animate-bounce" />
              <h3 className="text-sm font-bold uppercase tracking-widest text-stone-900 mb-1">No Results State Found</h3>
              <p className="text-3xs text-stone-500 max-w-sm mb-6 leading-relaxed">
                We couldn't locate any wardrobe items matching "{searchQuery || localSearchInput || 'your filters'}".
              </p>
              
              <div className="text-left w-full border-t border-stone-100 pt-5 space-y-2">
                <span className="block text-4xs uppercase tracking-wider text-stone-400 font-bold mb-1">Helpful suggestions:</span>
                <ul className="list-disc pl-5 text-4xs text-stone-500 space-y-1.5 leading-normal font-medium">
                  <li>Check your spelling for typos.</li>
                  <li>Try a broader search term (e.g. use "kurta" instead of "Sage green Linen kurta").</li>
                  <li>Browse our core collections instead.</li>
                </ul>
              </div>

              {/* Popular categories buttons */}
              <div className="grid grid-cols-2 gap-2 w-full mt-6">
                <button onClick={() => { clearAllFilters(); setFilterCategory(['Women']); }} className="p-2 border border-stone-200 hover:bg-stone-50 rounded text-4xs font-bold uppercase tracking-wide cursor-pointer text-stone-700">Women's Lawn</button>
                <button onClick={() => { clearAllFilters(); setFilterCategory(['Men']); }} className="p-2 border border-stone-200 hover:bg-stone-50 rounded text-4xs font-bold uppercase tracking-wide cursor-pointer text-stone-700">Men's Kurtas</button>
              </div>
            </div>
          )}

          {/* Pagination Footer bar */}
          {processedProducts.length > 0 && (
            <div id="shop-pagination" className="border-t border-stone-100 pt-7 flex items-center justify-between text-3xs text-stone-500 select-none">
              <span>Showing 1–{processedProducts.length} of {processedProducts.length} garments</span>
              <div className="flex items-center gap-1 font-sans">
                <button disabled className="px-3 py-1.5 border border-stone-200 text-stone-300 rounded cursor-not-allowed">Previous</button>
                <button className="px-3 py-1.5 bg-stone-900 text-white rounded font-bold">1</button>
                <button className="px-3 py-1.5 border border-stone-200 hover:bg-stone-50 text-stone-700 rounded font-semibold cursor-pointer">2</button>
                <button className="px-3 py-1.5 border border-stone-200 hover:bg-stone-50 text-stone-700 rounded font-semibold cursor-pointer">3</button>
                <span>...</span>
                <button className="px-3 py-1.5 border border-stone-200 hover:bg-stone-50 text-stone-700 rounded font-semibold cursor-pointer">7</button>
                <button className="px-3 py-1.5 border border-stone-200 hover:bg-stone-50 text-stone-700 rounded font-bold cursor-pointer">Next</button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
