# 📱 Responsive Tasarım Dokümantasyonu

Bu dokümanda Trendyol Mobilya Clone projesinin responsive tasarım özellikleri detaylı şekilde açıklanmıştır.

## 🎯 Breakpoint'ler

Tailwind CSS default breakpoint'leri kullanılmaktadır:

```css
/* Mobile First Yaklaşım */
sm: 640px   /* Small tablets */
md: 768px   /* Tablets */
lg: 1024px  /* Laptops */
xl: 1280px  /* Desktops */
2xl: 1536px /* Large Desktops */
```

## 📐 Layout Yapısı

### 1. Header (src/components/Header.jsx)

#### 🎨 **Dual Design Pattern** - Trendyol Tarzı

**Mobil (< 768px) - Beyaz Header**
- ✅ **Renk**: Beyaz arkaplan (#ffffff)
- ✅ **Logo**: Turuncu renk (#f27a1a), merkezde
- ✅ **Hamburger Menu** - Sol üstte, gri ikon
- ✅ **Arama** - Header altında, gri arkaplan input
- ✅ **İkonlar** - Gri renk, turuncu badge'ler (size 22)
- ✅ **Border**: Alt border (border-gray-200)
- ✅ **Sticky**: top-0

```jsx
{/* Mobile Header - Beyaz Tasarım */}
<header className="md:hidden bg-white border-b border-gray-200">
  <div className="flex items-center justify-between mb-3">
    <button className="text-gray-700">
      <Menu size={24} />
    </button>
    <Link className="text-[#f27a1a]">trendyol</Link>
    <div className="flex gap-3">
      <Heart className="text-gray-700" />
      <ShoppingCart className="text-gray-700" />
    </div>
  </div>
  {/* Arama kutusu */}
  <input className="bg-gray-100 rounded-lg" />
</header>
```

**Desktop (>= 768px) - Turuncu Header**
- ✅ **Renk**: Turuncu arkaplan (#f27a1a)
- ✅ **Logo**: Beyaz, solda
- ✅ **Arama**: Beyaz input, genişleyerek max-w-3xl
- ✅ **Giriş Yap**: Beyaz text + ikon
- ✅ **İkonlar**: Beyaz, yeşil badge'ler (size 20)
- ✅ **Shadow**: shadow-md

```jsx
{/* Desktop Header - Turuncu Tasarım */}
<header className="hidden md:block bg-[#f27a1a] text-white">
  <div className="flex items-center gap-4">
    <Link className="text-white">trendyol</Link>
    <form className="flex-1 max-w-3xl">
      <input className="bg-white text-gray-800" />
    </form>
    <Link className="text-white">
      <User /> Giriş Yap
    </Link>
  </div>
</header>
```

### 2. Mobile Menu (src/components/MobileMenu.jsx)

#### Özellikler
- ✅ **Slide-in Animation** - Soldan kayarak açılır
- ✅ **Width**: 80% ekran genişliği (max-w-sm)
- ✅ **Overlay**: Yarı saydam siyah arkaplan
- ✅ **Z-index**: 50 (overlay ve menü)
- ✅ **Scroll**: overflow-y-auto

```jsx
{/* Transform animasyonu */}
<div className={`
  transform transition-transform duration-300
  ${isOpen ? 'translate-x-0' : '-translate-x-full'}
`}>
```

#### İçerik
1. **Header** - Logo ve kapatma butonu (sticky)
2. **Flaş Banner** - Gradient arkaplan
3. **Kategori Listesi** - 13 kategori (ikonlu)
4. **Footer Links** - Üye ol, Yardım, Ülke değiştir
5. **Cookie Tercihleri**

### 3. Category Navbar (src/components/CategoryNavbar.jsx)

#### Mobil
```jsx
<ul className="flex overflow-x-auto scrollbar-hide">
  {/* Horizontal scroll */}
</ul>
```

- ✅ **Horizontal Scroll** - Kaydırılabilir
- ✅ **Scrollbar Hide** - Custom CSS ile gizlenmiş
- ✅ **Sticky** - top-[60px] (header altında)

#### Desktop
- ✅ **Tüm kategoriler** görünür
- ✅ **No scroll** - Wrap yok

### 4. Product Grid (src/components/ProductGrid.jsx)

Responsive grid yapısı:

```jsx
<div className="grid 
  grid-cols-2      /* Mobile: 2 kolon */
  sm:grid-cols-3   /* Tablet: 3 kolon */
  xl:grid-cols-4   /* Desktop: 4 kolon */
  gap-4
">
```

#### Kolon Dağılımı
| Ekran | Genişlik | Kolon |
|-------|----------|-------|
| Mobile | < 640px | 2 |
| Small Tablet | 640px - 1280px | 3 |
| Desktop | > 1280px | 4 |

### 5. Filter Sidebar (src/components/FilterSidebar.jsx)

#### Mobil (< 768px)
- ✅ **Hidden** - `hidden md:block`
- ✅ **Modal** - Filtrele butonuna tıklayınca açılır
- ✅ **Full-screen modal** - Sağdan slide-in

```jsx
{/* Mobil Filtre Modal */}
<div className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-50">
  <div className="absolute right-0 top-0 bottom-0 w-80 max-w-[90vw]">
    {/* FilterSidebar içeriği */}
  </div>
</div>
```

#### Desktop (>= 768px)
- ✅ **Sidebar** - Sol tarafta sabit
- ✅ **Width**: 1/4 (md) veya 1/5 (lg)
- ✅ **Background**: Beyaz card

### 6. Product Card (src/components/ProductCard.jsx)

#### Responsive Özellikler

```jsx
{/* Aspect ratio - tüm ekranlarda aynı oran */}
<div className="relative aspect-[3/4]">
  <Image fill sizes="..." />
</div>
```

**Sizes Prop** - Performance için:
```jsx
sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
```

| Ekran | Viewport Width | Image Size |
|-------|----------------|------------|
| Mobile | < 640px | 50vw |
| Tablet | 640px - 1024px | 33vw |
| Desktop | > 1024px | 25vw |

#### Font Sizes
```jsx
<p className="text-xs">     {/* 12px - Marka */}
<p className="text-sm">     {/* 14px - Başlık */}
<p className="text-base">   {/* 16px - Fiyat */}
```

### 7. Product Detail Page (src/app/urun/[slug]/page.jsx)

#### Layout

```jsx
<div className="grid 
  grid-cols-1      /* Mobile: 1 kolon (dikey) */
  lg:grid-cols-2   /* Desktop: 2 kolon (yan yana) */
  gap-8
">
```

#### Mobil
- ✅ Resim galerisi üstte
- ✅ Ürün bilgileri altta
- ✅ Stack layout (dikey)

#### Desktop
- ✅ Resim galerisi solda (50%)
- ✅ Ürün bilgileri sağda (50%)
- ✅ Side-by-side layout

### 8. Cart & Favorites Pages

#### Responsive Grid

```jsx
<div className="grid 
  grid-cols-2        /* Mobile: 2 kolon */
  md:grid-cols-4     /* Desktop: 4 kolon */
  gap-4
">
```

## 🎨 Responsive Design Patterns

### 1. Container Pattern

```jsx
<div className="container mx-auto px-4">
  {/* İçerik */}
</div>
```

- ✅ **Auto margin** - Ortalar
- ✅ **Padding**: 16px (px-4)
- ✅ **Max-width**: Tailwind container

### 2. Flex Gap Pattern

```jsx
<div className="flex gap-3 md:gap-6">
  {/* Mobilde küçük, desktopte büyük gap */}
</div>
```

### 3. Hidden Pattern

```jsx
{/* Mobilde gizli */}
<div className="hidden md:block">

{/* Desktopte gizli */}
<div className="md:hidden">
```

### 4. Text Size Pattern

```jsx
<h1 className="text-xl md:text-2xl lg:text-3xl">
  {/* Responsive font size */}
</h1>
```

### 5. Padding/Margin Pattern

```jsx
<div className="p-2 md:p-4 lg:p-6">
  {/* Mobil: 8px, Tablet: 16px, Desktop: 24px */}
</div>
```

## 🔧 Custom Responsive Utilities

### Scrollbar Hide

```css
/* globals.css */
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
```

**Kullanım:**
```jsx
<div className="overflow-x-auto scrollbar-hide">
  {/* Scroll bar gizli */}
</div>
```

### Line Clamp

```css
/* globals.css */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
```

**Kullanım:**
```jsx
<p className="text-xs line-clamp-2">
  {/* Maksimum 2 satır, taşan gizli */}
</p>
```

## 📊 Component Responsive Summary

| Component | Mobile (< 768px) | Tablet (768px-1024px) | Desktop (> 1024px) |
|-----------|------------------|----------------------|-------------------|
| **Header** | ⚪ Beyaz + Hamburger | ⚪ Beyaz + Hamburger | 🟠 Turuncu + Full |
| **Logo** | 🟠 Turuncu (merkez) | 🟠 Turuncu (merkez) | ⚪ Beyaz (sol) |
| **Arama** | Gri bg, alt kısımda | Gri bg, alt kısımda | Beyaz bg, üstte |
| **İkonlar** | Gri (22px) | Gri (22px) | Beyaz (20px) |
| **Badge** | 🟠 Turuncu | 🟠 Turuncu | 🟢 Yeşil |
| CategoryNavbar | Scroll (text-xs) | Scroll (text-xs) | All visible (text-sm) |
| Breadcrumb | Hidden | Hidden | Visible |
| FilterSidebar | Modal (sağdan) | Modal | Sidebar (20%) |
| ProductGrid | 2 kolon | 3 kolon | 4 kolon |
| ProductCard | 50vw | 33vw | 25vw |
| ProductDetail | Stack (dikey) | Stack | 2 kolon (yan yana) |

### 🎨 Renk Şeması Karşılaştırma

| Element | Mobile | Desktop |
|---------|--------|---------|
| Header Background | `#ffffff` (Beyaz) | `#f27a1a` (Turuncu) |
| Logo Color | `#f27a1a` (Turuncu) | `#ffffff` (Beyaz) |
| Icon Color | `#374151` (Gri) | `#ffffff` (Beyaz) |
| Badge Color | `#f27a1a` (Turuncu) | `#22c55e` (Yeşil) |
| Input Background | `#f3f4f6` (Açık Gri) | `#ffffff` (Beyaz) |
| Border | `border-gray-200` | `shadow-md` |

## ✅ Best Practices

### 1. Mobile First
```jsx
{/* Base: Mobile */}
<div className="p-2 md:p-4 lg:p-6">
```

### 2. Touch Targets (Minimum 44x44px)
```jsx
<button className="p-3">  {/* 12px padding = ~48px total */}
  <Icon size={24} />
</button>
```

### 3. Readable Font Sizes
```jsx
{/* Mobilde minimum 14px (text-sm) */}
<p className="text-sm md:text-base">
```

### 4. Performance - Image Optimization
```jsx
<Image 
  fill
  sizes="(max-width: 640px) 50vw, 33vw"  {/* Önemli! */}
  className="object-cover"
/>
```

### 5. Sticky Elements
```jsx
<header className="sticky top-0 z-50">
<nav className="sticky top-[60px] z-40">  {/* Header altında */}
```

## 🐛 Testing Checklist

- [ ] Chrome DevTools responsive mode
- [ ] Test breakpoints: 375px, 768px, 1024px, 1440px
- [ ] Touch interactions (mobil)
- [ ] Scroll behavior
- [ ] Modal overlays (z-index)
- [ ] Image loading (sizes prop)
- [ ] Font readability
- [ ] Button hit areas
- [ ] Horizontal scroll (kategori navbar)
- [ ] Hamburger menu animation

## 📱 Mobile Gestures

- ✅ **Swipe** - Kategori navbar'da yatay kaydırma
- ✅ **Tap** - Tüm butonlar touch-friendly
- ✅ **Pull-to-close** - Modal'lar overlay tıklamayla kapanır

## 🎯 Accessibility

- ✅ **Semantic HTML** - header, nav, main, aside
- ✅ **ARIA** - aria-hidden, role, tabindex
- ✅ **Keyboard Navigation** - Tab ile gezinilebilir
- ✅ **Focus States** - Tailwind focus: utilities

---

**Not:** Bu dokümantasyon sürekli güncellenmektedir. Yeni responsive özellikler eklendiğinde buraya eklenecektir.

