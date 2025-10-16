'use client';
import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import FilterSidebar from "@/components/FilterSidebar.jsx";
import Header from "@/components/Header.jsx";
import CategoryNavbar from "@/components/CategoryNavbar.jsx";
import Breadcrumb from "@/components/Breadcrumb.jsx";
import ProductGrid from "@/components/ProductGrid.jsx";
import QuickFilters from "@/components/QuickFilters.jsx";
import SortDropdown from "@/components/SortDropdown.jsx";
import { products } from '@/data/products';

export default function MobilyaPage() {
  const [filters, setFilters] = useState({
    categories: [],
    brands: [],
    freeShipping: false,
  });
  const [sortBy, setSortBy] = useState('recommended');
  const [quickFilters, setQuickFilters] = useState(['free-shipping']);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filtreleme ve sıralama
  let filteredProducts = products.filter(product => {
    // Kategori filtresi
    if (filters.categories.length > 0) {
      if (!filters.categories.includes(product.category)) return false;
    }

    // Marka filtresi
    if (filters.brands.length > 0) {
      if (!filters.brands.includes(product.brand)) return false;
    }

    // Ücretsiz kargo filtresi
    if (filters.freeShipping && !product.hasFreeCargo) return false;

    // Hızlı filtreler
    if (quickFilters.includes('free-shipping') && !product.hasFreeCargo) return false;
    if (quickFilters.includes('flash') && !product.discount) return false;

    return true;
  });

  // Sıralama
  switch (sortBy) {
    case 'price-asc':
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filteredProducts.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      filteredProducts.sort((a, b) => b.id - a.id);
      break;
    default:
      // Önerilen (varsayılan sıralama)
      break;
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <CategoryNavbar />
      <Breadcrumb />
      
      <div className="container mx-auto px-4 py-4">
        {/* MOBİL İÇİN FİLTRE BUTONU */}
        <button 
          onClick={() => setShowMobileFilters(true)}
          className="md:hidden w-full bg-white border border-gray-300 rounded-lg py-2.5 mb-4 text-sm font-semibold shadow-sm hover:shadow flex items-center justify-center gap-2"
        >
          <SlidersHorizontal size={18} />
          Filtrele
        </button>
        
        {/* Mobil Filtre Modal */}
        {showMobileFilters && (
          <div className="md:hidden fixed inset-0 bg-black bg-opacity-60 z-50">
            <div className="absolute right-0 top-0 bottom-0 w-80 max-w-[90vw] bg-white overflow-y-auto">
              <div className="p-4 border-b sticky top-0 bg-white z-10 flex justify-between items-center">
                <h2 className="font-bold text-lg">Filtreler</h2>
                <button 
                  onClick={() => setShowMobileFilters(false)}
                  className="text-gray-600 hover:text-gray-800"
                >
                  ✕
                </button>
              </div>
              <div className="p-4">
                <FilterSidebar onFilterChange={setFilters} />
              </div>
              <div className="p-4 border-t sticky bottom-0 bg-white">
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="w-full bg-[#f27a1a] text-white py-3 rounded-lg font-medium"
                >
                  Sonuçları Gör ({filteredProducts.length})
                </button>
              </div>
            </div>
          </div>
        )}
        
        <div className="flex flex-col md:flex-row gap-4">
          {/* FİLTRE MENÜSÜ (SOL) */}
          <div className="w-full md:w-1/4 lg:w-1/5 hidden md:block">
            <FilterSidebar onFilterChange={setFilters} />
          </div>
          
          {/* ÜRÜN LİSTESİ (SAĞ) */}
          <div className="w-full md:w-3/4 lg:w-4/5">
            <main className="w-full">
              <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h1 className="text-xl font-bold text-gray-800">Mobilya</h1>
                    <p className="text-xs text-gray-500 mt-1">
                      {filteredProducts.length.toLocaleString('tr-TR')} sonuç listeleniyor
                    </p>
                  </div>
                  <SortDropdown onSortChange={setSortBy} />
                </div>
                
                <div>
                  <QuickFilters onFilterChange={setQuickFilters} />
                </div>
              </div>
              
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredProducts.map((product) => {
                    const ProductCard = require('@/components/ProductCard.jsx').default;
                    return <ProductCard key={product.id} product={product} />;
                  })}
                </div>
              ) : (
                <div className="bg-white rounded-lg p-12 text-center">
                  <p className="text-gray-600 mb-4">Filtrelere uygun ürün bulunamadı</p>
                  <button
                    onClick={() => {
                      setFilters({ categories: [], brands: [], freeShipping: false });
                      setQuickFilters([]);
                    }}
                    className="text-[#f27a1a] hover:underline font-medium"
                  >
                    Filtreleri Temizle
                  </button>
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}

