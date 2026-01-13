"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { Search, X } from "lucide-react";
import ProductHeader from "@/components/selections/products-deals/ProductHeader";
import { ProductGrid } from "@/components/selections/products-deals/ProductGrid";
import { useShopStore } from "@/store/useShopStore";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DEMO_PRODUCTS from "@/components/selections/products-deals/data";


// keep static demo products outside


export default function ProductsDealsPage() {
  const {
    products,
    cart,
    wishlist,
    
    setProducts,
    toggleCart,
    toggleWishlist,
    toggleDarkMode,
    updateQuantity,
  } = useShopStore();

  // prevent hydration mismatch
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    setMounted(true);
    // only set once
    setProducts(DEMO_PRODUCTS);
  }, [setProducts]);

  // guard against undefined
  const safeProducts = products ?? [];
  const safeCart = cart ?? [];
  const safeWishlist = wishlist ?? [];

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = ["All", ...new Set(DEMO_PRODUCTS.map(p => p.category))];
    return cats;
  }, []);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = [...safeProducts];

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(product => 
        product.title.toLowerCase().includes(query) ||
        product.desc.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.price.toLowerCase().includes(query) ||
        (product.tags && product.tags.some(tag => tag.toLowerCase().includes(query)))
      );
    }

    // Apply category filter
    if (activeCategory !== "All") {
      filtered = filtered.filter(product => product.category === activeCategory);
    }

    // Apply sorting
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => {
          const priceA = parseInt(a.price.replace(/[^0-9]/g, ''));
          const priceB = parseInt(b.price.replace(/[^0-9]/g, ''));
          return priceA - priceB;
        });
        break;
      case "price-high":
        filtered.sort((a, b) => {
          const priceA = parseInt(a.price.replace(/[^0-9]/g, ''));
          const priceB = parseInt(b.price.replace(/[^0-9]/g, ''));
          return priceB - priceA;
        });
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "name":
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        // Keep original order
        break;
    }

    return filtered;
  }, [safeProducts, searchQuery, activeCategory, sortBy]);

  // memo helper functions
  const inCart = useCallback(
    (id: number) => safeCart.some((p) => p.id === id),
    [safeCart]
  );

  const inWishlist = useCallback(
    (id: number) => safeWishlist.some((p) => p.id === id),
    [safeWishlist]
  );

  // Clear search function
  const clearSearch = () => {
    setSearchQuery("");
    setActiveCategory("All");
    setSortBy("default");
  };

  // Get search results count
  const searchResultsCount = filteredProducts.length;
  const totalProducts = safeProducts.length;

  if (!mounted) return null;

  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <ProductHeader
        />

        {/* Search Bar with Filters */}
        <div className="mb-8">
          <div className="max-w-2xl mx-auto">
            {/* Search Input */}
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                type="text"
                placeholder="Search products by name, category, description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-12 py-6 text-lg rounded-2xl border-2 focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Filters Row */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
              {/* Category Filters */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Badge
                    key={category}
                    variant={activeCategory === category ? "default" : "outline"}
                    className={`cursor-pointer px-4 py-2 rounded-full transition-all ${
                      activeCategory === category
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </Badge>
                ))}
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 rounded-lg border bg-white dark:bg-slate-800 text-sm"
                >
                  <option value="default">Default</option>
                  <option value="name">Name (A-Z)</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Search Results Summary */}
        <div className="mx-auto mb-6 px-4">
          <div className="flex justify-center items-center text-center">
            <div>
              <h2 className="text-xl font-semibold">
                {searchQuery || activeCategory !== "All" ? "Search Results" : "All Products"}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {searchQuery || activeCategory !== "All" 
                  ? `Found ${searchResultsCount} of ${totalProducts} products`
                  : `Showing all ${totalProducts} products`}
              </p>
            </div>
            
            {(searchQuery || activeCategory !== "All" || sortBy !== "default") && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearSearch}
                className="flex items-center gap-2"
              >
                <X className="w-4 h-4" />
                Clear Filters
              </Button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <ProductGrid
            products={filteredProducts}
            toggleCart={toggleCart}
            toggleWishlist={toggleWishlist}
            inCart={inCart}
            inWishlist={inWishlist}
            updateQuantity={updateQuantity}
            cart={safeCart}
          />
        ) : (
          // No Results Found
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <Search className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
              <h3 className="text-2xl font-semibold mb-2">No products found</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-6">
                {searchQuery 
                  ? `No products match "${searchQuery}". Try different keywords or categories.`
                  : "No products available in this category."}
              </p>
              <Button onClick={clearSearch} variant="outline">
                Clear Search & Filters
              </Button>
            </div>
          </div>
        )}

        {/* Popular Search Suggestions */}
        {searchQuery && filteredProducts.length === 0 && (
          <div className="mt-8 max-w-2xl mx-auto">
            <h4 className="font-medium mb-3">Try searching for:</h4>
            <div className="flex flex-wrap gap-2">
              {["premium", "business", "starter", "tools", "subscription"].map((suggestion) => (
                <Badge
                  key={suggestion}
                  variant="secondary"
                  className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 px-3 py-1"
                  onClick={() => setSearchQuery(suggestion)}
                >
                  {suggestion}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}