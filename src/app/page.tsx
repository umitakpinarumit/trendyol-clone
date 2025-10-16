'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import CategoryNavbar from '@/components/CategoryNavbar';
import { products, categories } from '@/data/products';

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      id: 1,
      title: 'Mobilya Ürünlerinde %50\'ye Varan İndirim',
      description: 'Ev dekorasyonunda yeni trend ürünler',
      image: 'https://cdn.dsmcdn.com/ty123/campaign/banners/202401/campaign-banner-1.jpg',
      link: '/mobilya',
      bgColor: 'bg-gradient-to-r from-orange-500 to-pink-500',
    },
    {
      id: 2,
      title: 'Yeni Sezon Mobilyalar',
      description: 'Modern tasarımlarla evinizi yenileyin',
      image: 'https://cdn.dsmcdn.com/ty234/campaign/banners/202401/campaign-banner-2.jpg',
      link: '/mobilya',
      bgColor: 'bg-gradient-to-r from-blue-500 to-purple-500',
    },
    {
      id: 3,
      title: 'Ücretsiz Kargo Fırsatı',
      description: 'Tüm mobilya ürünlerinde kargo bizden',
      image: 'https://cdn.dsmcdn.com/ty345/campaign/banners/202401/campaign-banner-3.jpg',
      link: '/mobilya',
      bgColor: 'bg-gradient-to-r from-green-500 to-teal-500',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  // Popüler ürünler (en yüksek puanlı ve en çok satılan)
  const popularProducts = products
    .sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount)
    .slice(0, 8);

  // İndirimli ürünler
  const discountedProducts = products
    .filter(p => p.discount)
    .sort((a, b) => (b.discount || 0) - (a.discount || 0))
    .slice(0, 8);

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <CategoryNavbar />

      {/* Hero Slider */}
      <div className="relative h-[400px] md:h-[500px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-transform duration-500 ease-in-out ${
              index === currentSlide ? 'translate-x-0' : index < currentSlide ? '-translate-x-full' : 'translate-x-full'
            }`}
          >
            <div className={`w-full h-full ${slide.bgColor} flex items-center justify-center`}>
              <div className="container mx-auto px-4">
                <div className="max-w-2xl text-white">
                  <h1 className="text-4xl md:text-6xl font-bold mb-4">{slide.title}</h1>
                  <p className="text-xl mb-8">{slide.description}</p>
                  <Link
                    href={slide.link}
                    className="inline-flex items-center gap-2 bg-white text-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  >
                    Hemen İncele
                    <ArrowRight size={20} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow-lg transition-all z-10"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow-lg transition-all z-10"
        >
          <ChevronRight size={24} />
        </button>
        
        {/* Slider Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white w-8' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Kategori Kartları */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Kategoriler</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/kategori/${category.slug}`}
              className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow text-center group"
            >
              <div className="w-16 h-16 bg-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                <span className="text-2xl">🪑</span>
              </div>
              <h3 className="font-semibold text-sm mb-1 group-hover:text-[#f27a1a] transition-colors">
                {category.name}
              </h3>
              <p className="text-xs text-gray-500">{category.count.toLocaleString('tr-TR')} ürün</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Flaş İndirimler */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Flaş İndirimler</h2>
          <Link href="/mobilya" className="text-[#f27a1a] hover:underline flex items-center gap-1">
            Tümünü Gör
            <ArrowRight size={18} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {discountedProducts.map((product) => {
            const ProductCard = require('@/components/ProductCard.jsx').default;
            return <ProductCard key={product.id} product={product} />;
          })}
        </div>
      </div>

      {/* Popüler Ürünler */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Popüler Ürünler</h2>
          <Link href="/mobilya" className="text-[#f27a1a] hover:underline flex items-center gap-1">
            Tümünü Gör
            <ArrowRight size={18} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {popularProducts.map((product) => {
            const ProductCard = require('@/components/ProductCard.jsx').default;
            return <ProductCard key={product.id} product={product} />;
          })}
        </div>
      </div>

      {/* Banner */}
      <div className="container mx-auto px-4 py-12">
        <div className="bg-gradient-to-r from-orange-500 to-pink-500 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ev Dekorasyonunda Yenilikler
          </h2>
          <p className="text-lg mb-8">Binlerce ürün, uygun fiyatlar ve ücretsiz kargo</p>
          <Link
            href="/mobilya"
            className="inline-flex items-center gap-2 bg-white text-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Alışverişe Başla
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold mb-4">Kurumsal</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-[#f27a1a]">Hakkımızda</a></li>
                <li><a href="#" className="hover:text-[#f27a1a]">Kariyer</a></li>
                <li><a href="#" className="hover:text-[#f27a1a]">İletişim</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Yardım</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-[#f27a1a]">Sıkça Sorulan Sorular</a></li>
                <li><a href="#" className="hover:text-[#f27a1a]">Canlı Destek</a></li>
                <li><a href="#" className="hover:text-[#f27a1a]">İptal & İade</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Hesabım</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="/giris" className="hover:text-[#f27a1a]">Giriş Yap</a></li>
                <li><a href="/favoriler" className="hover:text-[#f27a1a]">Favorilerim</a></li>
                <li><a href="/sepet" className="hover:text-[#f27a1a]">Sepetim</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Güvenli Alışveriş</h3>
              <p className="text-sm text-gray-600 mb-4">
                256 bit SSL sertifikası ile güvenli alışveriş
              </p>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-gray-600">
            <p>© 2025 Trendyol Mobilya Clone - Eğitim Amaçlı Proje</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
