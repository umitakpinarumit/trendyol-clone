// components/ProductCard.jsx
'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useApp } from '@/context/AppContext';

// Yıldızları oluşturmak için küçük bir yardımcı bileşen
const Star = ({ filled = false }) => (
  <svg className={`w-3 h-3 ${filled ? 'text-[#ffa726]' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
  </svg>
);

const ProductCard = ({ product }) => {
  const { toggleFavorite, isFavorite } = useApp();
  const isProductFavorite = isFavorite(product.id);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product);
  };

  return (
    <Link href={`/urun/${product.slug}`} className="border border-gray-200 rounded-lg group relative flex flex-col h-full bg-white transition-shadow duration-200 hover:shadow-lg">
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image 
          src={product.imageUrl}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover rounded-t-lg"
        />
        {product.hasFreeCargo && (
          <div className="absolute top-2 left-2 bg-green-50 text-green-700 text-[10px] font-semibold px-2 py-1 rounded-sm border border-green-200">
            Kargo Bedava
          </div>
        )}
        {product.discount && (
          <div className="absolute bottom-2 left-2 bg-[#f27a1a] text-white text-xs font-bold px-2 py-1 rounded">
            %{product.discount}
          </div>
        )}
        <button 
          onClick={handleFavoriteClick}
          className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-50"
        >
          <Heart 
            size={16} 
            className={isProductFavorite ? 'text-red-500 fill-red-500' : 'text-gray-600'} 
          />
        </button>
      </div>

      <div className="p-3 flex flex-col flex-grow">
        <div className="mb-2">
          <p className="text-xs font-semibold text-gray-800 mb-1">{product.brand}</p>
          <p className="text-xs text-gray-600 line-clamp-2">{product.title}</p>
        </div>
        
        <div className="flex items-center gap-1 mt-auto mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => <Star key={i} filled={i < Math.round(product.rating)} />)}
          </div>
          <span className="text-[10px] text-gray-500">({product.reviewCount})</span>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="text-base font-bold text-[#f27a1a]">{product.price.toFixed(2)} TL</span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">{product.originalPrice.toFixed(2)} TL</span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;