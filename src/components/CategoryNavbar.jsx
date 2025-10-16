// components/CategoryNavbar.jsx
'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';

const CategoryNavbar = () => {
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [activeCategory, setActiveCategory] = useState('kadin');

  const categories = [
    { name: 'Kadın', href: '/butik/liste/1/kadin', badge: null },
    { name: 'Erkek', href: '/butik/liste/2/erkek', badge: null },
    { name: 'Anne & Çocuk', href: '/butik/liste/3/anne-cocuk', badge: null },
    { name: 'Ev & Yaşam', href: '/butik/liste/12/ev-yasam', badge: null },
    { name: 'Süpermarket', href: '/butik/liste/16/supermarket', badge: null },
    { name: 'Kozmetik', href: '/butik/liste/11/kozmetik', badge: null },
    { name: 'Ayakkabı & Çanta', href: '/butik/liste/9/ayakkabi-canta', badge: null },
    { name: 'Elektronik', href: '/butik/liste/5/elektronik', badge: null },
    { name: 'Çok Satanlar', href: '/cok-satanlar?type=bestSeller&webGenderId=1', badge: 'Yeni' },
    { name: 'Flaş Ürünler', href: '/flas-indirimler', badge: 'Yeni' }
  ];

  // TÜM KATEGORİLER için detaylı kategori listesi
  const allCategoriesData = {
    kadin: {
      name: 'Kadın',
      icon: '👗',
      subcategories: [
        {
          title: 'Giyim',
          items: ['Elbise', 'Tişört', 'Gömlek', 'Bluz', 'Pantolon', 'Şort', 'Etek', 'Sweatshirt', 'Hırka', 'Kazak', 'Mont', 'Kaban', 'Yelek', 'Ceket', 'Trençkot', 'Tunik', 'Eşofman', 'Pijama', 'İç Giyim']
        },
        {
          title: 'Ayakkabı',
          items: ['Spor Ayakkabı', 'Sneaker', 'Topuklu Ayakkabı', 'Bot & Bootie', 'Sandalet', 'Terlik', 'Babet', 'Loafer', 'Oxford', 'Espadril']
        },
        {
          title: 'Çanta',
          items: ['Omuz Çantası', 'El Çantası', 'Sırt Çantası', 'Bel Çantası', 'Cüzdan', 'Clutch', 'Postacı Çantası', 'Laptop Çantası', 'Valiz & Bavul']
        },
        {
          title: 'Aksesuar & Takı',
          items: ['Kolye', 'Küpe', 'Bileklik', 'Yüzük', 'Broş', 'Saç Aksesuarı', 'Kemer', 'Şapka', 'Bere', 'Eldiven', 'Atkı', 'Güneş Gözlüğü', 'Şemsiye']
        },
        {
          title: 'Saat',
          items: ['Kol Saati', 'Akıllı Saat', 'Duvar Saati']
        }
      ]
    },
    erkek: {
      name: 'Erkek',
      icon: '👔',
      subcategories: [
        {
          title: 'Giyim',
          items: ['Tişört', 'Gömlek', 'Polo', 'Pantolon', 'Şort', 'Sweatshirt', 'Hırka', 'Kazak', 'Mont', 'Kaban', 'Yelek', 'Ceket', 'Takım Elbise', 'Eşofman', 'Pijama', 'İç Giyim', 'Çorap']
        },
        {
          title: 'Ayakkabı',
          items: ['Spor Ayakkabı', 'Sneaker', 'Bot', 'Sandalet', 'Terlik', 'Klasik Ayakkabı', 'Loafer', 'Oxford', 'Günlük Ayakkabı', 'Outdoor']
        },
        {
          title: 'Çanta',
          items: ['Sırt Çantası', 'Laptop Çantası', 'Postacı Çantası', 'Spor Çanta', 'Cüzdan', 'Kartlık', 'Valiz & Bavul', 'El Çantası']
        },
        {
          title: 'Aksesuar',
          items: ['Kemer', 'Kravat', 'Papyon', 'Kol Düğmesi', 'Şapka', 'Bere', 'Eldiven', 'Atkı', 'Güneş Gözlüğü', 'Cüzdan', 'Anahtarlık']
        },
        {
          title: 'Saat',
          items: ['Kol Saati', 'Akıllı Saat', 'Kronograf', 'Dijital Saat']
        }
      ]
    },
    'anne-cocuk': {
      name: 'Anne & Çocuk',
      icon: '👶',
      subcategories: [
        {
          title: 'Bebek Giyim',
          items: ['Bebek Tulum', 'Bebek Body', 'Bebek Tişört', 'Bebek Pantolon', 'Bebek Elbise', 'Bebek Mont', 'Bebek Hırka', 'Bebek Pijama', 'Bebek Çorap', 'Bebek Şapka']
        },
        {
          title: 'Çocuk Giyim',
          items: ['Çocuk Tişört', 'Çocuk Gömlek', 'Çocuk Pantolon', 'Çocuk Elbise', 'Çocuk Etek', 'Çocuk Mont', 'Çocuk Sweatshirt', 'Çocuk Pijama', 'Çocuk Eşofman']
        },
        {
          title: 'Bebek Ayakkabı',
          items: ['Bebek Bot', 'Bebek Patik', 'İlk Adım Ayakkabı', 'Bebek Sandalet', 'Bebek Spor Ayakkabı']
        },
        {
          title: 'Çocuk Ayakkabı',
          items: ['Çocuk Spor Ayakkabı', 'Çocuk Bot', 'Çocuk Sandalet', 'Çocuk Terlik', 'Çocuk Sneaker']
        },
        {
          title: 'Oyuncak',
          items: ['Eğitici Oyuncak', 'Bebek & Oyuncak Bebek', 'Araba & Araç', 'Lego & Yapı', 'Puzzle', 'Oyun Hamuru', 'Peluş Oyuncak', 'Aksiyon Figür', 'Oyun Çadırı']
        },
        {
          title: 'Bebek Bakım',
          items: ['Bebek Bezi', 'Bebek Islak Mendil', 'Şampuan & Sabun', 'Krem & Losyon', 'Emzik', 'Biberon', 'Mama Sandalyesi', 'Puset', 'Oto Koltuğu']
        },
        {
          title: 'Hamile Giyim',
          items: ['Hamile Elbise', 'Hamile Pantolon', 'Hamile Tişört', 'Hamile Tunik', 'Emzirme Sütyeni', 'Hamile İç Giyim']
        }
      ]
    },
    'ev-yasam': {
      name: 'Ev & Yaşam',
      icon: '🏠',
      subcategories: [
        {
          title: 'Mobilya',
          items: ['Koltuk Takımı', 'Yatak', 'Baza', 'Gardırop', 'Şifonyer', 'Çalışma Masası', 'Yemek Masası', 'Kitaplık', 'TV Ünitesi', 'Kanepe', 'Berjer', 'Sandalye', 'Dolap', 'Komodin']
        },
        {
          title: 'Dekorasyon',
          items: ['Tablo', 'Ayna', 'Vazo', 'Mumluk', 'Duvar Saati', 'Perde', 'Halı', 'Kilim', 'Biblo', 'Saksı', 'Yapay Çiçek', 'Led Işık', 'Duvar Rafı']
        },
        {
          title: 'Ev Tekstili',
          items: ['Nevresim Takımı', 'Pike Takımı', 'Çarşaf', 'Yorgan', 'Yastık', 'Battaniye', 'Yatak Örtüsü', 'Havlu', 'Bornoz', 'Paspas', 'Masa Örtüsü', 'Runner']
        },
        {
          title: 'Mutfak',
          items: ['Tencere Seti', 'Tava', 'Bıçak Seti', 'Kesme Tahtası', 'Kaşık Çatal Seti', 'Tabak Seti', 'Bardak', 'Kupa', 'Çay Seti', 'Kahve Makinesi', 'Blender', 'Mikser']
        },
        {
          title: 'Ev Gereçleri',
          items: ['Süpürge', 'Paspas', 'Çöp Kovası', 'Çamaşır Sepeti', 'Kurutmalık', 'Ütü Masası', 'Merdiven', 'Temizlik Ürünleri', 'Deterjan']
        },
        {
          title: 'Banyo',
          items: ['Havlu', 'Bornoz', 'Banyo Paspası', 'Sabunluk', 'Diş Fırçalığı', 'Banyo Rafı', 'Duş Perdesi', 'Banyo Aksesuarı']
        },
        {
          title: 'Aydınlatma',
          items: ['Avize', 'Lambader', 'Abajur', 'Aplik', 'Masa Lambası', 'Gece Lambası', 'LED Ampul', 'Spot', 'Şerit LED']
        }
      ]
    },
    supermarket: {
      name: 'Süpermarket',
      icon: '🛒',
      subcategories: [
        {
          title: 'Gıda',
          items: ['Temel Gıda', 'Atıştırmalık', 'Çikolata', 'Kahvaltılık', 'Süt Ürünleri', 'Konserve', 'Makarna', 'Pirinç', 'Un', 'Şeker', 'Yağ', 'Baharat']
        },
        {
          title: 'İçecek',
          items: ['Su', 'Meyve Suyu', 'Gazlı İçecek', 'Çay', 'Kahve', 'Enerji İçeceği', 'Soğuk Çay', 'Bitki Çayı']
        },
        {
          title: 'Kişisel Bakım',
          items: ['Şampuan', 'Sabun', 'Diş Macunu', 'Diş Fırçası', 'Tıraş', 'Parfüm', 'Deodorant', 'Kağıt Havlu', 'Islak Mendil']
        },
        {
          title: 'Temizlik',
          items: ['Çamaşır Deterjanı', 'Bulaşık Deterjanı', 'Yumuşatıcı', 'Cam Silici', 'Yüzey Temizleyici', 'Tuvalet Temizleyici', 'Çöp Torbası']
        },
        {
          title: 'Petshop',
          items: ['Kedi Maması', 'Köpek Maması', 'Kedi Kumu', 'Oyuncak', 'Tasma', 'Mama Kabı']
        }
      ]
    },
    kozmetik: {
      name: 'Kozmetik',
      icon: '💄',
      subcategories: [
        {
          title: 'Makyaj',
          items: ['Ruj', 'Fondöten', 'Pudra', 'Allık', 'Rimel', 'Eyeliner', 'Kaş Kalemi', 'Far', 'Makyaj Fırçası', 'Makyaj Süngeri', 'Makyaj Temizleyici']
        },
        {
          title: 'Cilt Bakımı',
          items: ['Yüz Temizleyici', 'Tonik', 'Nemlendirici', 'Serum', 'Maske', 'Peeling', 'Göz Kremi', 'Güneş Kremi', 'Anti-Aging', 'Leke Kremi']
        },
        {
          title: 'Parfüm',
          items: ['Kadın Parfüm', 'Erkek Parfüm', 'Unisex Parfüm', 'Deodorant', 'Vücut Spreyi', 'Oto Kokusu']
        },
        {
          title: 'Saç Bakımı',
          items: ['Şampuan', 'Saç Kremi', 'Saç Maskesi', 'Saç Bakım Yağı', 'Saç Açıcı', 'Saç Boyası', 'Saç Spreyi', 'Saç Köpüğü', 'Saç Jölesi']
        },
        {
          title: 'Kişisel Bakım',
          items: ['Diş Beyazlatma', 'Ağda', 'Epilasyon', 'Tıraş', 'Vücut Losyonu', 'El Kremi', 'Ayak Kremi', 'Duş Jeli', 'Banyo Tuzları']
        }
      ]
    },
    'ayakkabi-canta': {
      name: 'Ayakkabı & Çanta',
      icon: '👟',
      subcategories: [
        {
          title: 'Kadın Ayakkabı',
          items: ['Spor Ayakkabı', 'Sneaker', 'Topuklu', 'Bot', 'Sandalet', 'Terlik', 'Babet', 'Loafer', 'Espadril', 'Oxford']
        },
        {
          title: 'Erkek Ayakkabı',
          items: ['Spor Ayakkabı', 'Sneaker', 'Bot', 'Sandalet', 'Terlik', 'Klasik', 'Loafer', 'Oxford', 'Outdoor']
        },
        {
          title: 'Kadın Çanta',
          items: ['Omuz Çantası', 'El Çantası', 'Sırt Çantası', 'Bel Çantası', 'Cüzdan', 'Clutch', 'Postacı Çantası']
        },
        {
          title: 'Erkek Çanta',
          items: ['Sırt Çantası', 'Laptop Çantası', 'Postacı Çantası', 'Spor Çanta', 'Cüzdan', 'Valiz']
        },
        {
          title: 'Valiz & Bavul',
          items: ['Kabin Boy', 'Orta Boy', 'Büyük Boy', 'Seyahat Çantası', 'Sırt Çantası', 'Valiz Seti']
        }
      ]
    },
    elektronik: {
      name: 'Elektronik',
      icon: '📱',
      subcategories: [
        {
          title: 'Telefon & Tablet',
          items: ['Cep Telefonu', 'Akıllı Telefon', 'Tablet', 'Telefon Kılıfı', 'Ekran Koruyucu', 'Şarj Aleti', 'Powerbank', 'Kulaklık', 'Kablosuz Şarj']
        },
        {
          title: 'Bilgisayar',
          items: ['Dizüstü Bilgisayar', 'Masaüstü PC', 'Monitör', 'Klavye', 'Mouse', 'Kulaklık', 'Webcam', 'Hoparlör', 'Laptop Çantası', 'SSD', 'Harici Disk']
        },
        {
          title: 'TV & Ses',
          items: ['Akıllı TV', 'LED TV', 'OLED TV', 'Soundbar', 'Hoparlör', 'Bluetooth Hoparlör', 'Ev Sinema Sistemi', 'Projeksiyon']
        },
        {
          title: 'Fotoğraf & Kamera',
          items: ['Fotoğraf Makinesi', 'DSLR', 'Mirrorless', 'Aksiyon Kamera', 'Drone', 'Kamera Lens', 'Tripod', 'Çanta', 'SD Kart']
        },
        {
          title: 'Oyun & Konsol',
          items: ['PlayStation', 'Xbox', 'Nintendo Switch', 'Oyun Kolu', 'Oyun', 'Oyun Kulaklığı', 'Gaming Mouse', 'Gaming Klavye']
        },
        {
          title: 'Giyilebilir Teknoloji',
          items: ['Akıllı Saat', 'Akıllı Bileklik', 'Kablosuz Kulaklık', 'VR Gözlük']
        }
      ]
    }
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-[110px] md:top-[72px] z-40">
      <div className="relative">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-0">
            {/* TÜM KATEGORİLER butonu - Sadece desktop */}
            <div className="hidden lg:block border-r border-gray-200 pr-6">
              <button
                onClick={() => setShowAllCategories(!showAllCategories)}
                className="flex items-center gap-2 py-4 text-sm font-semibold text-gray-800 hover:text-[#f27a1a] whitespace-nowrap transition-colors group"
              >
                <Menu size={18} className="group-hover:text-[#f27a1a]" />
                <span>TÜM KATEGORİLER</span>
                <span className="bg-[#f27a1a] text-white text-[10px] px-1.5 py-0.5 rounded font-bold ml-1">
                  Yeni
                </span>
              </button>
            </div>

            {/* Ana Kategoriler */}
            <ul className="flex items-center gap-0 overflow-x-auto scrollbar-hide flex-1">
              {categories.map((category, index) => (
                <li key={index} className="flex-shrink-0">
                  <Link 
                    href={category.href}
                    className="flex items-center gap-1.5 px-4 md:px-5 py-4 text-xs md:text-sm text-gray-700 hover:text-[#f27a1a] whitespace-nowrap font-medium transition-colors hover:bg-gray-50"
                  >
                    <span className="capitalize">{category.name}</span>
                    {category.badge && (
                      <span className="bg-[#f27a1a] text-white text-[9px] px-1.5 py-0.5 rounded font-bold">
                        {category.badge}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Tüm Kategoriler Mega Menu - Trendyol Tarzı */}
        {showAllCategories && (
          <>
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-black bg-opacity-60 z-30"
              onClick={() => setShowAllCategories(false)}
            />
            
            {/* Mega Menu Content */}
            <div className="absolute top-full left-0 right-0 bg-white shadow-2xl z-40">
              <div className="container mx-auto">
                <div className="flex">
                  {/* Sol Taraf - Ana Kategoriler */}
                  <div className="w-64 bg-gray-50 border-r border-gray-200 py-4">
                    <ul className="space-y-1">
                      {Object.keys(allCategoriesData).map((key) => {
                        const cat = allCategoriesData[key];
                        return (
                          <li key={key}>
                            <button
                              onMouseEnter={() => setActiveCategory(key)}
                              className={`w-full text-left px-6 py-3 text-sm font-medium transition-colors flex items-center gap-3 ${
                                activeCategory === key
                                  ? 'bg-white text-[#f27a1a] border-r-2 border-[#f27a1a]'
                                  : 'text-gray-700 hover:bg-gray-100 hover:text-[#f27a1a]'
                              }`}
                            >
                              <span className="text-xl">{cat.icon}</span>
                              <span>{cat.name}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Sağ Taraf - Alt Kategoriler */}
                  <div className="flex-1 p-6">
                    <div className="grid grid-cols-5 gap-6">
                      {allCategoriesData[activeCategory]?.subcategories.map((subcat, index) => (
                        <div key={index}>
                          <h3 className="font-bold text-sm mb-3 text-gray-800 pb-2 border-b border-gray-200">
                            {subcat.title}
                          </h3>
                          <ul className="space-y-2">
                            {subcat.items.map((item, idx) => (
                              <li key={idx}>
                                <Link
                                  href={`/kategori/${item.toLowerCase().replace(/\s+/g, '-')}`}
                                  className="text-xs text-gray-600 hover:text-[#f27a1a] transition-colors block"
                                  onClick={() => setShowAllCategories(false)}
                                >
                                  {item}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </nav>
  );
};

export default CategoryNavbar;
