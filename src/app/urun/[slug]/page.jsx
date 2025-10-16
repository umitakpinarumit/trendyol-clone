'use client';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart, Star, ChevronLeft, ChevronRight, Truck, Shield, RotateCcw } from 'lucide-react';
import { products } from '@/data/products';
import { useApp } from '@/context/AppContext';
import Header from '@/components/Header';
import CategoryNavbar from '@/components/CategoryNavbar';
import Breadcrumb from '@/components/Breadcrumb';

export default function ProductDetailPage() {
  const params = useParams();
  const { addToCart, toggleFavorite, isFavorite } = useApp();
  
  const product = products.find(p => p.slug === params.slug);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Ürün bulunamadı</h1>
          <Link href="/mobilya" className="text-[#f27a1a] hover:underline">
            Mobilya kategorisine dön
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <CategoryNavbar />
      <Breadcrumb />

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white rounded-lg p-6 mb-8">
          {/* Resim Galerisi */}
          <div>
            <div className="relative aspect-square mb-4 bg-gray-100 rounded-lg overflow-hidden">
              <Image
                src={product.images[selectedImage]}
                alt={product.title}
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {product.discount && (
                <div className="absolute top-4 left-4 bg-[#f27a1a] text-white px-3 py-1 rounded-lg font-bold">
                  %{product.discount} İndirim
                </div>
              )}
            </div>
            
            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative w-20 h-20 flex-shrink-0 rounded border-2 transition-all ${
                      selectedImage === index ? 'border-[#f27a1a]' : 'border-gray-200'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.title} ${index + 1}`}
                      fill
                      className="object-cover rounded"
                      sizes="80px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Ürün Bilgileri */}
          <div>
            <div className="mb-4">
              <p className="text-sm text-gray-500 mb-1">{product.brand}</p>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">{product.title}</h1>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < Math.round(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  {product.rating} ({product.reviewCount} değerlendirme)
                </span>
              </div>
            </div>

            {/* Fiyat */}
            <div className="mb-6 pb-6 border-b">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-3xl font-bold text-[#f27a1a]">
                  {product.price.toFixed(2)} TL
                </span>
                {product.originalPrice && (
                  <span className="text-lg text-gray-400 line-through">
                    {product.originalPrice.toFixed(2)} TL
                  </span>
                )}
              </div>
              {product.hasFreeCargo && (
                <div className="flex items-center gap-2 text-green-600 text-sm">
                  <Truck size={16} />
                  <span className="font-medium">Kargo Bedava</span>
                </div>
              )}
            </div>

            {/* Miktar ve Sepete Ekle */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Miktar
              </label>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-gray-50"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 border-x">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                    addedToCart
                      ? 'bg-green-500 text-white'
                      : 'bg-[#f27a1a] text-white hover:bg-[#e06910]'
                  }`}
                >
                  {addedToCart ? (
                    <span className="flex items-center justify-center gap-2">
                      <ShoppingCart size={20} />
                      Sepete Eklendi!
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <ShoppingCart size={20} />
                      Sepete Ekle
                    </span>
                  )}
                </button>
                <button
                  onClick={() => toggleFavorite(product)}
                  className={`p-3 border-2 rounded-lg transition-all ${
                    isFavorite(product.id)
                      ? 'border-red-500 bg-red-50'
                      : 'border-gray-300 hover:border-[#f27a1a]'
                  }`}
                >
                  <Heart
                    size={24}
                    className={isFavorite(product.id) ? 'text-red-500 fill-red-500' : 'text-gray-600'}
                  />
                </button>
              </div>
            </div>

            {/* Özellikler */}
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-gray-700">
                <Shield size={20} className="text-[#f27a1a]" />
                <span>Güvenli Ödeme</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <RotateCcw size={20} className="text-[#f27a1a]" />
                <span>14 Gün İçinde İade</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <Truck size={20} className="text-[#f27a1a]" />
                <span>Hızlı Kargo</span>
              </div>
            </div>
          </div>
        </div>

        {/* Ürün Açıklaması */}
        <div className="bg-white rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">Ürün Açıklaması</h2>
          <p className="text-gray-700">{product.description}</p>
        </div>

        {/* Benzer Ürünler */}
        {relatedProducts.length > 0 && (
          <div className="bg-white rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Benzer Ürünler</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  href={`/urun/${relatedProduct.slug}`}
                  className="border rounded-lg p-3 hover:shadow-lg transition-shadow"
                >
                  <div className="relative aspect-square mb-2">
                    <Image
                      src={relatedProduct.imageUrl}
                      alt={relatedProduct.title}
                      fill
                      className="object-cover rounded"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  </div>
                  <p className="text-xs font-semibold text-gray-800 mb-1">
                    {relatedProduct.brand}
                  </p>
                  <p className="text-xs text-gray-600 line-clamp-2 mb-2">
                    {relatedProduct.title}
                  </p>
                  <p className="text-sm font-bold text-[#f27a1a]">
                    {relatedProduct.price.toFixed(2)} TL
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

