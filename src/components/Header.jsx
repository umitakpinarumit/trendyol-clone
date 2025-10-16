// components/Header.jsx
'use client';
import { Search, User, Heart, ShoppingCart, Menu } from 'lucide-react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { useState } from 'react';
import MobileMenu from './MobileMenu';

const Header = () => {
  const { getCartCount, favorites } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showLoginDropdown, setShowLoginDropdown] = useState(false);
  const [showBasketPreview, setShowBasketPreview] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    // Arama fonksiyonalitesi buraya eklenecek
    console.log('Arama:', searchQuery);
  };

  return (
    <>
      {/* Desktop Header */}
      <header className="hidden md:block sticky top-0 z-50 shadow-md">
        {/* Top Bar - Üst Menü (Beyaz) */}
        <div className="bg-white border-b border-gray-200">
          <div className="container mx-auto px-4">
            <ul className="flex justify-end items-center gap-6 py-1.5 text-xs">
              <li>
                <Link href="/indirim-kuponlari" className="text-gray-600 hover:text-[#f27a1a] transition-colors">
                  İndirim Kuponlarım
                </Link>
              </li>
              <li>
                <a href="https://partner.trendyol.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-[#f27a1a] transition-colors">
                  Trendyol'da Satış Yap
                </a>
              </li>
              <li>
                <Link href="/hakkimizda" className="text-gray-600 hover:text-[#f27a1a] transition-colors">
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link href="/yardim" className="text-gray-600 hover:text-[#f27a1a] transition-colors">
                  Yardım & Destek
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Ana Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between py-3 gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center hover:opacity-90 transition-opacity" title="Trendyol">
              <img 
                src="https://cdn.dsmcdn.com/web/logo/ty-web.svg" 
                alt="Trendyol" 
                style={{width: '146px', height: 'auto', marginBottom: '-3px', filter: 'brightness(0) saturate(100%) invert(42%) sepia(93%) saturate(1352%) hue-rotate(359deg) brightness(97%) contrast(97%)'}}
              />
            </Link>

            {/* Arama Çubuğu */}
            <form onSubmit={handleSearch} className="flex-1 max-w-3xl">
              <div className="relative bg-gray-50 rounded-lg border border-gray-200">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Aradığınız ürün, kategori veya markayı yazınız"
                  className="w-full py-3 pl-4 pr-12 rounded-lg text-gray-800 text-sm focus:outline-none focus:ring-1 focus:ring-[#f27a1a] focus:border-[#f27a1a] bg-transparent border-0"
                  tabIndex={1}
                  autoComplete="off"
                  maxLength={50}
                />
                <button 
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:opacity-70 transition-opacity"
                >
                  <Search size={20} className="text-gray-500" />
                </button>
              </div>
            </form>

            {/* Sağ Menü */}
            <div className="flex items-center gap-6">
              {/* Giriş Yap - Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setShowLoginDropdown(true)}
                onMouseLeave={() => setShowLoginDropdown(false)}
              >
                <div className="flex items-center gap-2 cursor-pointer hover:text-[#f27a1a] transition-colors">
                  <User size={20} className="text-gray-700" />
                  <span className="text-sm whitespace-nowrap text-gray-700">Giriş Yap</span>
                </div>
                
                {/* Login Dropdown */}
                {showLoginDropdown && (
                  <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-lg shadow-xl z-50 border border-gray-200">
                    <div className="p-4">
                      <Link
                        href="/giris"
                        className="block w-full bg-[#f27a1a] text-white text-center py-2.5 rounded-lg font-medium hover:bg-[#e06910] transition-colors mb-2"
                      >
                        Giriş Yap
                      </Link>
                      <Link
                        href="/giris"
                        className="block w-full border border-gray-300 text-gray-700 text-center py-2.5 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                      >
                        Üye Ol
                      </Link>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Favorilerim */}
              <Link href="/favoriler" className="flex flex-col items-center hover:text-[#f27a1a] transition-colors relative">
                <Heart size={20} className="text-gray-700" />
                <span className="text-xs mt-0.5 text-gray-700">Favorilerim</span>
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-2 bg-green-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-semibold">
                    {favorites.length}
                  </span>
                )}
              </Link>
              
              {/* Sepetim - Preview */}
              <div 
                className="relative"
                onMouseEnter={() => setShowBasketPreview(true)}
                onMouseLeave={() => setShowBasketPreview(false)}
              >
                <Link href="/sepet" className="flex flex-col items-center hover:text-[#f27a1a] transition-colors">
                  <ShoppingCart size={20} className="text-gray-700" />
                  <span className="text-xs mt-0.5 text-gray-700">Sepetim</span>
                  {getCartCount() > 0 && (
                    <span className="absolute top-0 right-0 bg-[#4caf50] text-white text-[10px] min-w-[18px] h-[18px] rounded-sm flex items-center justify-center font-semibold px-1">
                      {getCartCount()}
                    </span>
                  )}
                </Link>

                {/* Basket Preview Popup */}
                {showBasketPreview && (
                  <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-lg shadow-xl z-50 border border-gray-200">
                    {getCartCount() === 0 ? (
                      <div className="p-6 text-center">
                        <p className="text-sm text-gray-700 mb-2">Sepetinizde Ürün Bulunmamaktadır.</p>
                        <p className="text-xs text-gray-500 mb-4">
                          10.000'lerce yeni ürünü ve sezon trendlerini büyük indirimlerle yakalamak için,
                        </p>
                        <div className="flex gap-2">
                          <Link
                            href="/sepet"
                            className="flex-1 bg-gray-100 text-gray-700 text-center py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                          >
                            Sepete Git
                          </Link>
                          <Link
                            href="/"
                            className="flex-1 bg-[#f27a1a] text-white text-center py-2 rounded-lg text-sm font-medium hover:bg-[#e06910] transition-colors"
                          >
                            Alışverişe Dön
                          </Link>
                        </div>
                      </div>
                    ) : (
                      <div className="p-4">
                        <p className="text-sm font-medium mb-3">Sepetinizde {getCartCount()} ürün var</p>
                        <Link
                          href="/sepet"
                          className="block w-full bg-[#f27a1a] text-white text-center py-2.5 rounded-lg font-medium hover:bg-[#e06910] transition-colors"
                        >
                          Sepete Git
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        </div>
      </header>

      {/* Mobile Header - Beyaz */}
      <header className="md:hidden bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            {/* Hamburger Menu */}
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
            >
              <Menu size={24} className="text-gray-700" />
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center" title="Trendyol">
              <img 
                src="https://cdn.dsmcdn.com/web/logo/ty-web.svg" 
                alt="Trendyol" 
                className="h-6"
                style={{filter: 'brightness(0) saturate(100%) invert(42%) sepia(93%) saturate(1352%) hue-rotate(359deg) brightness(97%) contrast(97%)'}}
              />
            </Link>

            {/* Sağ İkonlar */}
            <div className="flex items-center gap-3">
              <Link href="/favoriler" className="relative p-1">
                <Heart size={22} className="text-gray-700" />
                {favorites.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[#f27a1a] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-semibold">
                    {favorites.length}
                  </span>
                )}
              </Link>
              
              <Link href="/sepet" className="relative p-1">
                <ShoppingCart size={22} className="text-gray-700" />
                {getCartCount() > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[#f27a1a] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-semibold">
                    {getCartCount()}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Arama Çubuğu - Mobil */}
          <form onSubmit={handleSearch}>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ürün, kategori veya marka ara"
                className="w-full py-2 pl-10 pr-4 bg-gray-100 rounded-lg text-sm text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f27a1a] focus:bg-white"
              />
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            </div>
          </form>
        </div>
      </header>

    {/* Mobile Menu */}
    <MobileMenu 
      isOpen={isMobileMenuOpen} 
      onClose={() => setIsMobileMenuOpen(false)} 
    />
  </>
  );
};

export default Header;
