'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Header from '@/components/Header';
import CategoryNavbar from '@/components/CategoryNavbar';

export default function FavoritesPage() {
  const { favorites, removeFromFavorites, addToCart } = useApp();

  if (favorites.length === 0) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <Header />
        <CategoryNavbar />
        
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto bg-white rounded-lg p-8 text-center">
            <Heart size={64} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-bold mb-2">Favorileriniz Boş</h2>
            <p className="text-gray-600 mb-6">
              Henüz favori ürün eklemediniz.
            </p>
            <Link
              href="/mobilya"
              className="inline-block bg-[#f27a1a] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#e06910] transition-colors"
            >
              Ürünleri Keşfet
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <CategoryNavbar />
      
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-6">Favorilerim ({favorites.length} Ürün)</h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
          {favorites.map((product) => (
            <div key={product.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden group">
              <Link href={`/urun/${product.slug}`} className="block relative aspect-square">
                <Image
                  src={product.imageUrl}
                  alt={product.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                />
                {product.discount && (
                  <div className="absolute top-2 left-2 bg-[#f27a1a] text-white text-xs font-bold px-2 py-1 rounded">
                    %{product.discount}
                  </div>
                )}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    removeFromFavorites(product.id);
                  }}
                  className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Heart size={16} className="text-red-500 fill-red-500" />
                </button>
              </Link>

              <div className="p-3">
                <Link href={`/urun/${product.slug}`}>
                  <p className="text-xs font-semibold text-gray-800 mb-1">
                    {product.brand}
                  </p>
                  <p className="text-xs text-gray-600 line-clamp-2 mb-2">
                    {product.title}
                  </p>
                </Link>

                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-base font-bold text-[#f27a1a]">
                    {product.price.toFixed(2)} TL
                  </span>
                  {product.originalPrice && (
                    <span className="text-xs text-gray-400 line-through">
                      {product.originalPrice.toFixed(2)} TL
                    </span>
                  )}
                </div>

                <button
                  onClick={() => {
                    addToCart(product, 1);
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-[#f27a1a] text-white py-2 rounded-lg text-sm font-medium hover:bg-[#e06910] transition-colors"
                >
                  <ShoppingCart size={16} />
                  Sepete Ekle
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

