'use client';
import { useState } from 'react';
import Link from 'next/link';
import { 
  X, 
  User, 
  HelpCircle, 
  Globe,
  ChevronRight,
  Zap,
  ShoppingBag,
  Home,
  UtensilsCrossed,
  Sparkles,
  Laptop,
  Car,
  BookOpen
} from 'lucide-react';

const MobileMenu = ({ isOpen, onClose }) => {
  const menuItems = [
    { id: 1, name: 'KADIN', icon: '👗', href: '/kategori/kadin' },
    { id: 2, name: 'ERKEK', icon: '👔', href: '/kategori/erkek' },
    { id: 3, name: 'ANNE & ÇOCUK', icon: '👶', href: '/kategori/anne-cocuk' },
    { id: 4, name: 'SPOR & OUTDOOR', icon: '⚽', href: '/kategori/spor-outdoor' },
    { id: 5, name: 'AYAKKABI & ÇANTA', icon: '👟', href: '/kategori/ayakkabi-canta' },
    { id: 6, name: 'SAAT & AKSESUAR', icon: '⌚', href: '/kategori/saat-aksesuar' },
    { id: 7, name: 'KOZMETİK & KİŞİSEL BAKIM', icon: '💄', href: '/kategori/kozmetik' },
    { id: 8, name: 'EV & MOBİLYA', icon: '🏠', href: '/kategori/ev-yasam' },
    { id: 9, name: 'SÜPERMARKET', icon: '🛒', href: '/kategori/supermarket' },
    { id: 10, name: 'ELEKTRONİK', icon: '📱', href: '/kategori/elektronik' },
    { id: 11, name: 'MOBİLYA', icon: '🪑', href: '/mobilya' },
    { id: 12, name: 'OTO & YAPI & BAHÇE', icon: '🚗', href: '/kategori/oto-yapi' },
    { id: 13, name: 'KİTAP & KIRTASİYE', icon: '📚', href: '/kategori/kitap' },
  ];

  const footerItems = [
    { id: 1, name: 'Üye Ol / Giriş Yap', icon: User, href: '/giris' },
    { id: 2, name: 'Yardım', icon: HelpCircle, href: '/yardim' },
    { id: 3, name: 'Ülke Değiştir', icon: Globe, href: '#' },
  ];

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-60 z-50 transition-opacity md:hidden"
          onClick={onClose}
        />
      )}

      {/* Side Menu */}
      <div 
        className={`fixed top-0 left-0 h-full w-[80%] max-w-sm bg-white z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } overflow-y-auto`}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white z-10 border-b">
          <div className="flex items-center justify-between p-4">
            <Link href="/" onClick={onClose} className="flex items-center" title="Trendyol">
              <img 
                src="https://cdn.dsmcdn.com/mweb/production/trendyol-logov2.svg" 
                alt="Trendyol" 
                className="h-6"
              />
            </Link>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={24} className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* Flaş Ürünler Banner */}
        <Link
          href="/flas-urunler"
          onClick={onClose}
          className="flex items-center gap-3 p-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white"
        >
          <Zap size={32} className="flex-shrink-0" />
          <div className="flex-1">
            <p className="font-semibold">Flaş Ürünler</p>
            <p className="text-xs opacity-90">Hemen al, fırsatı kaçırma!</p>
          </div>
          <ChevronRight size={20} />
        </Link>

        {/* Menu Items */}
        <ul className="py-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href}
                onClick={onClose}
                className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full text-lg group-hover:bg-orange-100 transition-colors">
                    {item.icon}
                  </div>
                  <span className="font-medium text-sm text-gray-800 group-hover:text-[#f27a1a] transition-colors">
                    {item.name}
                  </span>
                </div>
                <ChevronRight size={18} className="text-gray-400 group-hover:text-[#f27a1a] transition-colors" />
              </Link>
            </li>
          ))}
        </ul>

        {/* Divider */}
        <div className="h-2 bg-gray-100" />

        {/* Footer Links */}
        <div className="py-2">
          {footerItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={onClose}
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <Icon size={20} className="text-gray-600" />
                <span className="text-sm text-gray-700">{item.name}</span>
              </Link>
            );
          })}
        </div>

        {/* Divider */}
        <div className="h-2 bg-gray-100" />

        {/* Cookie Preferences */}
        <div className="p-4">
          <button className="text-sm text-gray-600 hover:text-[#f27a1a] transition-colors">
            Çerez Tercihlerim
          </button>
        </div>

        {/* Bottom Padding */}
        <div className="h-8" />
      </div>
    </>
  );
};

export default MobileMenu;

