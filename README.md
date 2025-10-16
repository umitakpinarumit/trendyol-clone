# Trendyol Mobilya Clone 🛋️

Next.js ve Tailwind CSS kullanılarak geliştirilmiş tam fonksiyonel Trendyol mobilya kategorisi klonu.

## 🚀 Özellikler

### ✅ Tamamlanan Sayfalar

1. **Ana Sayfa (/)** 
   - Hero slider (otomatik geçiş)
   - Kategori kartları
   - Flaş indirimler bölümü
   - Popüler ürünler
   - Footer

2. **Mobilya Listesi (/mobilya)**
   - Filtreleme sistemi (kategori, marka, kargo)
   - Sıralama (fiyat, puan, yenilik)
   - Hızlı filtreler
   - Mobil responsive filtre modal
   - 24 gerçek ürün verisi

3. **Ürün Detay (/urun/[slug])**
   - Resim galerisi
   - Ürün açıklaması
   - Miktar seçimi
   - Sepete ekleme
   - Favorilere ekleme
   - Benzer ürünler

4. **Sepet (/sepet)**
   - Ürün listesi
   - Miktar güncelleme
   - Ürün silme
   - Toplam hesaplama
   - Sepeti temizleme

5. **Favoriler (/favoriler)**
   - Favori ürün listesi
   - Sepete hızlı ekleme
   - Favorilerden çıkarma

6. **Giriş/Kayıt (/giris)**
   - Giriş formu
   - Kayıt formu
   - Sosyal medya ile giriş (UI)

### 🎨 UI/UX Özellikleri

- ✅ **Responsive Tasarım** - Mobil, tablet ve desktop uyumlu
- ✅ **Trendyol Renkleri** - Orijinal turuncu (#f27a1a) teması
- ✅ **Dual Header Design** - Desktop'ta turuncu, mobilde beyaz (Trendyol gibi)
- ✅ **Hamburger Menu** - Mobil için slide-in yan menü
- ✅ **Hover Efektleri** - Smooth geçişler ve animasyonlar
- ✅ **Sticky Header** - Kaydırma sırasında sabit başlık
- ✅ **Modal Dialogs** - Mobil filtreler ve onay mesajları
- ✅ **Loading States** - Sepete eklenme geri bildirimleri

### 🔧 Teknik Özellikler

- ✅ **Next.js 15** - App Router
- ✅ **React 19** - Hooks (useState, useEffect, useContext)
- ✅ **Tailwind CSS** - Utility-first CSS
- ✅ **Context API** - Global state yönetimi
- ✅ **LocalStorage** - Sepet ve favoriler kalıcılığı
- ✅ **Lucide Icons** - Modern icon kütüphanesi
- ✅ **TypeScript** - Layout ve route tipleri

### 🛠️ İşlevsel Özellikler

#### Filtreleme Sistemi
- Kategoriye göre filtreleme
- Markaya göre filtreleme
- Ücretsiz kargo filtresi
- Flaş ürünler filtresi
- Arama ile filtreleme (marka)

#### Sıralama
- Önerilen
- En düşük fiyat
- En yüksek fiyat
- En yüksek puan
- En yeniler

#### Sepet Yönetimi
- Ürün ekleme
- Miktar artırma/azaltma
- Ürün silme
- Sepeti temizleme
- Toplam hesaplama
- LocalStorage ile kalıcılık

#### Favori Yönetimi
- Favorilere ekleme/çıkarma
- Favori durumu gösterimi
- LocalStorage ile kalıcılık
- Favori sayacı

## 📦 Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Development sunucusunu başlat
npm run dev

# Production build
npm run build

# Production sunucusunu başlat
npm start
```

Tarayıcıda açın: [http://localhost:3000](http://localhost:3000)

## 📁 Proje Yapısı

```
trendyol-mobilya-clone/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Ana layout (AppProvider)
│   │   ├── page.tsx             # Ana sayfa (slider, kategoriler)
│   │   ├── globals.css          # Global stiller
│   │   ├── mobilya/
│   │   │   └── page.tsx         # Mobilya listesi (filtreler)
│   │   ├── urun/
│   │   │   └── [slug]/
│   │   │       └── page.jsx     # Ürün detay sayfası
│   │   ├── sepet/
│   │   │   └── page.jsx         # Sepet sayfası
│   │   ├── favoriler/
│   │   │   └── page.jsx         # Favoriler sayfası
│   │   └── giris/
│   │       └── page.jsx         # Giriş/Kayıt sayfası
│   ├── components/
│   │   ├── Header.jsx           # Üst başlık (arama, sepet, favoriler)
│   │   ├── CategoryNavbar.jsx   # Kategori menüsü
│   │   ├── Breadcrumb.jsx       # Breadcrumb navigasyonu
│   │   ├── FilterSidebar.jsx    # Filtreleme paneli
│   │   ├── ProductCard.jsx      # Ürün kartı
│   │   ├── ProductGrid.jsx      # Ürün listesi
│   │   ├── ProductListing.jsx   # Ürün listesi wrapper
│   │   ├── QuickFilters.jsx     # Hızlı filtreler
│   │   └── SortDropdown.jsx     # Sıralama dropdown
│   ├── context/
│   │   └── AppContext.js        # Global state yönetimi
│   └── data/
│       └── products.js          # Ürün verileri (24 ürün)
├── public/
│   └── placeholder-product.svg  # Placeholder görseli
└── package.json
```

## 🎯 Özellik Listesi

### Header
- [x] Logo ve ana sayfa linki
- [x] Arama çubuğu (UI)
- [x] Giriş yap butonu
- [x] Favoriler sayacı
- [x] Sepet sayacı
- [x] Sticky pozisyon

### Kategori Navbar
- [x] Kategori linkleri
- [x] Horizontal scroll (mobil)
- [x] Sticky pozisyon

### Filtreleme
- [x] Açılır/kapanır bölümler
- [x] Checkbox seçimleri
- [x] Marka arama
- [x] Ücretsiz kargo filtresi
- [x] Mobil modal
- [x] Sonuç sayısı gösterimi

### Ürün Kartı
- [x] Ürün görseli
- [x] Marka ve başlık
- [x] Yıldız puanı
- [x] Fiyat gösterimi
- [x] İndirim etiketi
- [x] Kargo bedava rozeti
- [x] Favori butonu
- [x] Hover efektleri

### Sepet
- [x] Ürün listesi
- [x] Miktar kontrolü
- [x] Ürün silme
- [x] Toplam hesaplama
- [x] Sepeti temizleme
- [x] Boş sepet durumu
- [x] LocalStorage entegrasyonu

### Favoriler
- [x] Favori ürün listesi
- [x] Sepete ekleme
- [x] Favorilerden çıkarma
- [x] Boş favoriler durumu
- [x] LocalStorage entegrasyonu

## 🎨 Tasarım Özellikleri

- **Renk Paleti**: 
  - Desktop: Turuncu header (#f27a1a)
  - Mobile: Beyaz header, turuncu aksan renkleri
  - Gri tonları (#f3f4f6, #e5e7eb)
- **Tipografi**: Geist Sans, Arial fallback
- **Grid Sistemi**: Responsive (2-3-4 kolon)
- **Spacing**: Tailwind spacing scale
- **Shadows**: Hover ve card shadows
- **Transitions**: Smooth 200ms-300ms transitions
- **Header**: Dual design (Desktop turuncu, Mobile beyaz)

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (2 kolon)
- **Tablet**: 640px - 1024px (3 kolon)
- **Desktop**: > 1024px (4-5 kolon)
- **Large Desktop**: > 1280px (5 kolon)

## 🔄 State Yönetimi

Context API kullanılarak global state yönetimi:

- **Cart State**: Sepet ürünleri, miktar, toplam
- **Favorites State**: Favori ürünler
- **Filters State**: Aktif filtreler
- **Sort State**: Sıralama tercihi

LocalStorage ile kalıcılık sağlanmıştır.

## 🚧 İyileştirme Önerileri

- [ ] Backend API entegrasyonu
- [ ] Kullanıcı authentication
- [ ] Ödeme sistemi
- [ ] Gerçek resim optimizasyonu
- [ ] SEO optimizasyonu
- [ ] Analytics entegrasyonu
- [ ] Error boundary implementation
- [ ] Loading states ve skeleton screens
- [ ] Infinite scroll veya pagination
- [ ] Ürün karşılaştırma özelliği

## 📝 Notlar

Bu proje **eğitim amaçlı** geliştirilmiştir. Trendyol markasının resmi bir ürünü değildir.

## 🙏 Teşekkürler

Bu projeyi geliştirirken kullanılan teknolojiler:
- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)

---

**Geliştirici:** Eğitim Amaçlı Proje
**Tarih:** Ekim 2025
**Durum:** ✅ Tamamlandı
