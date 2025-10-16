'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, ShoppingBag, ChevronRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Header from '@/components/Header';
import CategoryNavbar from '@/components/CategoryNavbar';

export default function CartPage() {
  const { cart, removeFromCart, updateCartQuantity, getCartTotal, clearCart } = useApp();
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const shippingCost = 0; // Ücretsiz kargo
  const total = getCartTotal();

  if (cart.length === 0) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <Header />
        <CategoryNavbar />
        
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto bg-white rounded-lg p-8 text-center">
            <ShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-bold mb-2">Sepetiniz Boş</h2>
            <p className="text-gray-600 mb-6">
              Henüz sepetinize ürün eklemediniz.
            </p>
            <Link
              href="/mobilya"
              className="inline-block bg-[#f27a1a] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#e06910] transition-colors"
            >
              Alışverişe Başla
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
        <h1 className="text-2xl font-bold mb-6">Sepetim ({cart.length} Ürün)</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sepet Ürünleri */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="bg-white rounded-lg p-4 flex gap-4">
                <Link href={`/urun/${item.slug}`} className="relative w-24 h-24 flex-shrink-0">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover rounded"
                    sizes="96px"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <Link href={`/urun/${item.slug}`} className="hover:text-[#f27a1a]">
                    <p className="font-semibold text-sm mb-1">{item.brand}</p>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                      {item.title}
                    </p>
                  </Link>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-gray-300 rounded">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-1 hover:bg-gray-50"
                      >
                        -
                      </button>
                      <span className="px-3 py-1 border-x">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1 hover:bg-gray-50"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 p-2"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <p className="text-lg font-bold text-[#f27a1a]">
                    {(item.price * item.quantity).toFixed(2)} TL
                  </p>
                  {item.originalPrice && (
                    <p className="text-xs text-gray-400 line-through">
                      {(item.originalPrice * item.quantity).toFixed(2)} TL
                    </p>
                  )}
                </div>
              </div>
            ))}

            <button
              onClick={() => setShowClearConfirm(true)}
              className="w-full py-2 text-sm text-red-500 hover:text-red-700 font-medium"
            >
              Sepeti Temizle
            </button>

            {showClearConfirm && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg p-6 max-w-sm mx-4">
                  <h3 className="text-lg font-bold mb-2">Sepeti Temizle</h3>
                  <p className="text-gray-600 mb-6">
                    Tüm ürünleri sepetinizden kaldırmak istediğinizden emin misiniz?
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowClearConfirm(false)}
                      className="flex-1 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      İptal
                    </button>
                    <button
                      onClick={() => {
                        clearCart();
                        setShowClearConfirm(false);
                      }}
                      className="flex-1 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                    >
                      Temizle
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sipariş Özeti */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 sticky top-24">
              <h3 className="text-lg font-bold mb-4">Sipariş Özeti</h3>
              
              <div className="space-y-3 mb-4 pb-4 border-b">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Ürün Toplamı</span>
                  <span className="font-medium">{total.toFixed(2)} TL</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Kargo Toplam</span>
                  <span className="font-medium text-green-600">Ücretsiz</span>
                </div>
              </div>

              <div className="flex justify-between text-lg font-bold mb-6">
                <span>Toplam</span>
                <span className="text-[#f27a1a]">{total.toFixed(2)} TL</span>
              </div>

              <Link
                href="/odeme"
                className="block w-full bg-[#f27a1a] text-white text-center py-3 rounded-lg font-medium hover:bg-[#e06910] transition-colors mb-3"
              >
                Sepeti Onayla
              </Link>

              <Link
                href="/mobilya"
                className="block w-full border border-gray-300 text-center py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Alışverişe Devam Et
              </Link>

              <div className="mt-6 pt-6 border-t text-sm text-gray-600 space-y-2">
                <p className="flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  Ücretsiz Kargo
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  Güvenli Ödeme
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  14 Gün İade Garantisi
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

