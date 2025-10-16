# 🎨 Tailwind CSS Eğitim Dokümantasyonu

Bu dokümanda Trendyol Mobilya Clone projesinde kullanılan tüm Tailwind CSS teknikleri detaylı örneklerle açıklanmıştır.

---

## 📚 İçindekiler
1. [Temel Kavramlar](#temel-kavramlar)
2. [İç İçe Yapılar (Nesting)](#iç-içe-yapılar)
3. [Flexbox Kullanımı](#flexbox-kullanımı)
4. [Grid Sistemi](#grid-sistemi)
5. [Responsive Tasarım](#responsive-tasarım)
6. [Hover & Active States](#hover--active-states)
7. [Position & Z-Index](#position--z-index)
8. [Custom Utilities](#custom-utilities)
9. [Gerçek Örnekler](#gerçek-örnekler)

---

## 1️⃣ Temel Kavramlar

### Tailwind Nedir?

Tailwind CSS, **utility-first** bir CSS framework'üdür. Yani önceden hazırlanmış class'larla stil yazarsınız:

```jsx
// ❌ Geleneksel CSS
<div className="product-card">
  <h2 className="product-title">Ürün</h2>
</div>

// CSS dosyasında:
.product-card { padding: 16px; background: white; }
.product-title { font-size: 18px; font-weight: bold; }

// ✅ Tailwind
<div className="p-4 bg-white">
  <h2 className="text-lg font-bold">Ürün</h2>
</div>
```

### Utility Class Yapısı

```
p-4        → padding: 16px (4 × 4px)
m-2        → margin: 8px
text-lg    → font-size: 18px
bg-white   → background-color: #ffffff
rounded-lg → border-radius: 8px
```

---

## 2️⃣ İç İçe Yapılar (Nesting)

Tailwind'de iç içe yapılar, **parent-child ilişkisi** ve **state modifiers** ile yönetilir.

### Örnek 1: ProductCard - İç İçe Container'lar

```jsx
// components/ProductCard.jsx
<Link className="border rounded-lg group relative flex flex-col h-full bg-white">
  {/* ↑ Parent: Link elementi (group tanımı önemli!) */}
  
  <div className="relative aspect-[3/4] overflow-hidden">
    {/* ↑ Child 1: Resim container */}
    
    <Image className="object-cover rounded-t-lg" />
    {/* ↑ Grandchild 1.1: Resim */}
    
    <button className="absolute top-2 right-2 bg-white rounded-full p-1.5 
                       opacity-0 group-hover:opacity-100">
      {/* ↑ Grandchild 1.2: Favori butonu
          - opacity-0: Başta görünmez
          - group-hover:opacity-100: Parent'a hover'da görünür */}
      <Heart size={16} />
    </button>
  </div>
  
  <div className="p-3 flex flex-col flex-grow">
    {/* ↑ Child 2: İçerik container */}
    
    <p className="text-xs font-semibold">Marka</p>
    {/* ↑ Grandchild 2.1: Marka */}
  </div>
</Link>
```

**Açıklama:**
- `group` class'ı parent'a eklenir
- `group-hover:` prefix'i ile child'lar parent hover'ını dinler
- `relative` ve `absolute` ile child positioning

### Örnek 2: Header - Çok Katmanlı Yapı

```jsx
// components/Header.jsx
<header className="sticky top-0 z-50">
  {/* ↑ Seviye 1: Sticky container */}
  
  <div className="bg-white border-b">
    {/* ↑ Seviye 2: Üst menü */}
    
    <div className="container mx-auto px-4">
      {/* ↑ Seviye 3: Container (max-width + center) */}
      
      <ul className="flex justify-end gap-6 py-1.5">
        {/* ↑ Seviye 4: Flex container */}
        
        <li>
          {/* ↑ Seviye 5: List item */}
          
          <Link className="text-gray-600 hover:text-[#f27a1a]">
            {/* ↑ Seviye 6: Link (hover state) */}
            İndirim Kuponlarım
          </Link>
        </li>
      </ul>
    </div>
  </div>
</header>
```

**Katmanlar:**
```
header (sticky)
  └─ div (bg-white)
      └─ div (container)
          └─ ul (flex)
              └─ li
                  └─ Link (hover)
```

---

## 3️⃣ Flexbox Kullanımı

Flexbox, **tek boyutlu** layout için kullanılır (yatay VEYA dikey).

### Temel Flexbox Pattern'leri

#### Pattern 1: Yatay Hizalama
```jsx
<div className="flex items-center justify-between">
  {/* 
    flex: display: flex
    items-center: align-items: center (dikey ortala)
    justify-between: justify-content: space-between (yatay dağıt)
  */}
  
  <div>Sol</div>
  <div>Sağ</div>
</div>
```

**Sonuç:**
```
┌────────────────────────┐
│ Sol              Sağ   │
└────────────────────────┘
```

#### Pattern 2: Header Layout
```jsx
// components/Header.jsx
<div className="flex items-center justify-between py-3 gap-4">
  {/* 
    gap-4: Her child arasında 16px boşluk
  */}
  
  <Link>Logo</Link>           {/* Solda */}
  <form className="flex-1">  {/* Ortada, genişleyerek */}
    <input />
  </form>
  <div className="flex gap-6"> {/* Sağda */}
    <Link>Giriş</Link>
    <Link>Favoriler</Link>
    <Link>Sepet</Link>
  </div>
</div>
```

**flex-1 Açıklaması:**
```
flex-1 = flex: 1 1 0%
Yani: Mümkün olduğunca genişle!

┌──────┬──────────────────────┬──────────┐
│ Logo │   Arama (flex-1)     │ Menü     │
│      │   ←───── genişler ──→│          │
└──────┴──────────────────────┴──────────┘
```

#### Pattern 3: Dikey Stack
```jsx
<div className="flex flex-col gap-4">
  {/* 
    flex-col: direction column (dikey)
    gap-4: Her satır arası 16px
  */}
  
  <div>Üst</div>
  <div>Orta</div>
  <div>Alt</div>
</div>
```

**Sonuç:**
```
┌──────┐
│ Üst  │
│      │ ← 16px gap
│ Orta │
│      │ ← 16px gap
│ Alt  │
└──────┘
```

#### Pattern 4: Flex Grow (Otomatik Genişleme)
```jsx
// components/ProductCard.jsx
<div className="p-3 flex flex-col flex-grow">
  {/* 
    flex-grow: Kalan alanı doldur
  */}
  
  <p>Marka</p>
  <p>Başlık</p>
  
  <div className="mt-auto">
    {/* mt-auto: Margin-top: auto (en alta it) */}
    <p>Fiyat</p>
  </div>
</div>
```

**Görsel:**
```
┌──────────────┐
│ Marka        │
│ Başlık       │
│              │ ← flex-grow burayı doldurur
│              │
│ Fiyat        │ ← mt-auto ile en alta
└──────────────┘
```

---

## 4️⃣ Grid Sistemi

Grid, **iki boyutlu** layout için kullanılır (yatay VE dikey).

### Pattern 1: Responsive Grid
```jsx
// components/ProductGrid.jsx
<div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
  {/* 
    grid-cols-2: Varsayılan 2 kolon (mobile)
    sm:grid-cols-3: ≥640px → 3 kolon (tablet)
    xl:grid-cols-4: ≥1280px → 4 kolon (desktop)
    gap-4: Her hücre arası 16px (yatay ve dikey)
  */}
  
  {products.map(p => <ProductCard key={p.id} product={p} />)}
</div>
```

**Breakpoint'lere Göre:**

Mobile (< 640px):
```
┌───────┬───────┐
│   1   │   2   │
├───────┼───────┤
│   3   │   4   │
└───────┴───────┘
```

Tablet (640px - 1280px):
```
┌─────┬─────┬─────┐
│  1  │  2  │  3  │
├─────┼─────┼─────┤
│  4  │  5  │  6  │
└─────┴─────┴─────┘
```

Desktop (> 1280px):
```
┌────┬────┬────┬────┐
│ 1  │ 2  │ 3  │ 4  │
├────┼────┼────┼────┤
│ 5  │ 6  │ 7  │ 8  │
└────┴────┴────┴────┘
```

### Pattern 2: Mega Menu Grid
```jsx
// components/CategoryNavbar.jsx
<div className="flex">
  {/* Parent: Flex (yan yana) */}
  
  <div className="w-64">
    {/* Sol panel: Sabit 256px */}
    Kategoriler
  </div>
  
  <div className="flex-1">
    {/* Sağ panel: Kalan alan */}
    
    <div className="grid grid-cols-5 gap-6">
      {/* Grid: 5 kolon */}
      
      <div>Kadın</div>
      <div>Erkek</div>
      <div>Anne&Çocuk</div>
      <div>Ev&Yaşam</div>
      <div>Elektronik</div>
    </div>
  </div>
</div>
```

**Görsel:**
```
┌──────────┬─────────────────────────────────────┐
│          │ Kadın | Erkek | Anne | Ev | Elek.  │
│ Sol      │   ↑                                  │
│ 256px    │ grid-cols-5 (5 kolon)               │
│          │                                      │
│          │                                      │
└──────────┴─────────────────────────────────────┘
  w-64       flex-1 (kalan alan)
```

### Pattern 3: Auto-Fill Grid
```jsx
<div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
  {/* Otomatik kolon sayısı - ekrana sığdığı kadar */}
</div>
```

---

## 5️⃣ Responsive Tasarım

### Mobile-First Yaklaşım

Tailwind **mobile-first** çalışır. Yani önce mobile tasarlarsın, sonra büyük ekranlar için override edersin.

```jsx
<div className="p-2 md:p-4 lg:p-6">
  {/* 
    Varsayılan (mobile): padding: 8px
    ≥768px (tablet): padding: 16px
    ≥1024px (desktop): padding: 24px
  */}
</div>
```

### Breakpoint Sistemi

```javascript
// Tailwind breakpoints
sm:  640px   // Küçük tablet
md:  768px   // Tablet
lg:  1024px  // Laptop
xl:  1280px  // Desktop
2xl: 1536px  // Büyük desktop
```

### Örnek 1: Header - Tamamen Farklı Tasarımlar

```jsx
// components/Header.jsx
<>
  {/* Desktop Header */}
  <header className="hidden md:block bg-white">
    {/* ↑ hidden: Mobile'da gizli
           md:block: ≥768px'de görünür */}
    Desktop tasarım burada
  </header>

  {/* Mobile Header */}
  <header className="md:hidden bg-white">
    {/* ↑ md:hidden: ≥768px'de gizli
           Yani sadece mobile'da görünür */}
    Mobile tasarım burada
  </header>
</>
```

**Sonuç:**
- Mobile'da: Sadece ikinci header
- Desktop'ta: Sadece birinci header
- Hiç overlap yok!

### Örnek 2: Responsive Text & Spacing

```jsx
<h1 className="text-xl md:text-2xl lg:text-3xl">
  {/* 
    Mobile: 20px
    Tablet: 24px
    Desktop: 30px
  */}
  Başlık
</h1>

<div className="px-4 md:px-6 lg:px-8">
  {/* 
    Mobile: 16px yatay padding
    Tablet: 24px
    Desktop: 32px
  */}
</div>
```

### Örnek 3: Grid Kolonları

```jsx
<div className="grid 
  grid-cols-2        /* Mobile: 2 kolon */
  sm:grid-cols-3     /* ≥640px: 3 kolon */
  xl:grid-cols-4     /* ≥1280px: 4 kolon */
  gap-4
">
```

**Görsel Değişim:**
```
Mobile (< 640px):     Tablet (640-1280px):   Desktop (> 1280px):
┌────┬────┐          ┌───┬───┬───┐           ┌──┬──┬──┬──┐
│ 1  │ 2  │          │ 1 │ 2 │ 3 │           │1 │2 │3 │4 │
└────┴────┘          └───┴───┴───┘           └──┴──┴──┴──┘
```

### Örnek 4: Show/Hide Pattern

```jsx
<div className="flex items-center gap-3">
  <button className="md:hidden">
    {/* Hamburger menu - sadece mobile */}
    <Menu />
  </button>
  
  <span className="hidden md:block">
    {/* Giriş Yap - sadece desktop */}
    Giriş Yap
  </span>
</div>
```

---

## 6️⃣ Hover & Active States

### State Modifiers

Tailwind'de state'ler **prefix** ile tanımlanır:

```
hover:     → :hover
focus:     → :focus
active:    → :active
disabled:  → :disabled
group-hover: → Parent'ın hover'ı
```

### Örnek 1: Hover Color Change

```jsx
<Link className="text-gray-700 hover:text-[#f27a1a] transition-colors">
  {/* 
    Normal: Gri (#374151)
    Hover: Turuncu (#f27a1a)
    transition-colors: Smooth geçiş (200ms)
  */}
  Kategori
</Link>
```

### Örnek 2: Group Hover (İç İçe)

```jsx
<div className="group">
  {/* ↑ Parent'ı "group" olarak işaretle */}
  
  <img src="..." />
  
  <button className="opacity-0 group-hover:opacity-100">
    {/* ↑ Parent'a hover olunca bu görünür */}
    <Heart />
  </button>
</div>
```

**Açıklama:**
```
Normal Durum:
┌──────────┐
│          │
│  [Resim] │
│          │
└──────────┘

Hover (Group):
┌──────────┐
│     ♥    │ ← Button görünür
│  [Resim] │
│          │
└──────────┘
```

### Örnek 3: Multiple States

```jsx
<button className="
  bg-white 
  hover:bg-gray-50 
  active:bg-gray-100 
  disabled:bg-gray-200 
  disabled:cursor-not-allowed
  transition-colors
">
  {/* 
    Normal: Beyaz
    Hover: Açık gri
    Click (active): Daha koyu gri
    Disabled: En koyu gri + cursor değişir
    transition: Tüm değişimler smooth
  */}
  Tıkla
</button>
```

### Örnek 4: Conditional Hover (FilterSidebar)

```jsx
<label className="
  flex items-center gap-2 p-1.5 rounded 
  hover:bg-gray-50 
  cursor-pointer 
  group
">
  <input type="checkbox" />
  
  <span className="text-gray-700 group-hover:text-[#f27a1a]">
    {/* Input'un parent'ına hover olunca text turuncu */}
    Marka Adı
  </span>
</label>
```

---

## 7️⃣ Position & Z-Index

### Position Sistemi

```
static   → Varsayılan
relative → Kendine göre pozisyon
absolute → Parent'a göre pozisyon (parent relative olmalı)
fixed    → Viewport'a göre pozisyon
sticky   → Scroll'da sabit kalır
```

### Örnek 1: Absolute Positioning (ProductCard Badge)

```jsx
<div className="relative aspect-[3/4]">
  {/* ↑ Parent: relative (referans noktası) */}
  
  <Image src="..." fill />
  
  {product.discount && (
    <div className="absolute bottom-2 left-2 bg-[#f27a1a] text-white px-2 py-1">
      {/* ↑ Child: absolute
          bottom-2: Parent'ın altından 8px
          left-2: Parent'ın solundan 8px
      */}
      %{product.discount}
    </div>
  )}
  
  <button className="absolute top-2 right-2 bg-white rounded-full">
    {/* ↑ top-2: Parent'ın üstünden 8px
           right-2: Parent'ın sağından 8px */}
    <Heart />
  </button>
</div>
```

**Görsel:**
```
┌────────────────────┐ ← relative
│     ♥              │ ← absolute top-2 right-2
│                    │
│                    │
│  %20               │ ← absolute bottom-2 left-2
└────────────────────┘
```

### Örnek 2: Fixed Positioning (Modal)

```jsx
{/* Mobil Filtre Modal */}
<div className="fixed inset-0 bg-black bg-opacity-60 z-50">
  {/* 
    fixed: Viewport'a göre sabitlenir
    inset-0: top:0, right:0, bottom:0, left:0 (tüm ekranı kaplar)
    z-50: Z-index 50 (üstte görünür)
  */}
  
  <div className="absolute right-0 top-0 bottom-0 w-80">
    {/* ↑ Sağdan açılan panel
        absolute: Parent (fixed) içinde konumlanır */}
    Filtreler
  </div>
</div>
```

**inset Utilities:**
```javascript
inset-0     → top:0, right:0, bottom:0, left:0
inset-x-4   → left:16px, right:16px
inset-y-2   → top:8px, bottom:8px
top-4       → top: 16px
-right-2    → right: -8px (negatif)
```

### Örnek 3: Sticky Header

```jsx
// components/Header.jsx
<header className="sticky top-0 z-50">
  {/* 
    sticky: Scroll'da sabit kalır
    top-0: Üstten 0px'de yapışır
    z-50: Diğer elementlerin üstünde
  */}
</header>

<nav className="sticky top-[72px] z-40">
  {/* 
    top-[72px]: Header'dan 72px aşağıda yapışır
    z-40: Header'dan (z-50) daha altta
  */}
</nav>
```

**Scroll Davranışı:**
```
Scroll: 0px
┌─────────────┐ ← Header (sticky top-0)
│   HEADER    │
├─────────────┤ ← Nav (sticky top-[72px])
│   NAVBAR    │
├─────────────┤
│   İçerik    │
│     ...     │

Scroll: 100px (Header ve Nav yukarıda sabitlenir)
┌─────────────┐ ← Header
│   HEADER    │
├─────────────┤ ← Nav
│   NAVBAR    │
├─────────────┤
│   İçerik    │ ← Kayar
```

### Z-Index Hiyerarşisi

```javascript
// Projede kullanılan z-index değerleri
z-10  → Normal overlay
z-20  → Dropdown menüler
z-30  → Backdrop overlay
z-40  → Mega menu content
z-50  → Header (en üstte)
```

**Örnek:**
```jsx
<header className="z-50">Header</header>
<nav className="z-40">Navbar</nav>

{/* Modal */}
<div className="z-30 bg-black bg-opacity-60">
  {/* Backdrop */}
</div>

<div className="z-40">
  {/* Modal content (backdrop'un üstünde) */}
</div>
```

---

## 8️⃣ Compose Patterns (İç İçe Yapılar)

### Pattern 1: Container → Wrapper → Content

```jsx
// Standart sayfa yapısı
<div className="bg-gray-50 min-h-screen">
  {/* ↑ Seviye 1: Sayfa container (full height) */}
  
  <Header />
  <CategoryNavbar />
  
  <div className="container mx-auto px-4 py-4">
    {/* ↑ Seviye 2: Content container
        - container: max-width (responsive)
        - mx-auto: Ortala
        - px-4: Yan padding
        - py-4: Üst/alt padding
    */}
    
    <div className="flex gap-4">
      {/* ↑ Seviye 3: Layout wrapper */}
      
      <aside className="w-1/4">Filtreler</aside>
      <main className="w-3/4">Ürünler</main>
    </div>
  </div>
</div>
```

**Width Fractions:**
```javascript
w-1/4 → width: 25%
w-3/4 → width: 75%
w-1/3 → width: 33.333%
w-2/3 → width: 66.666%
w-full → width: 100%
```

### Pattern 2: Card Composition

```jsx
// ProductCard - Tam iç içe örnek
<Link className="
  border border-gray-200    /* Dış border */
  rounded-lg                /* Yuvarlatılmış köşeler */
  group                     /* Group hover için */
  relative                  /* Child absolute için */
  flex flex-col             /* Dikey flex */
  h-full                    /* Tam yükseklik */
  bg-white                  /* Beyaz arkaplan */
  transition-shadow         /* Shadow geçişi */
  hover:shadow-lg           /* Hover'da büyük shadow */
">
  {/* Resim Bölümü */}
  <div className="relative aspect-[3/4] overflow-hidden">
    {/* 
      aspect-[3/4]: En-boy oranı 3:4 (portrait)
      overflow-hidden: Taşanları gizle
    */}
    
    <Image fill className="object-cover rounded-t-lg" />
    {/* object-cover: Resmi kırpmadan doldur */}
    
    {/* Badges - Absolute positioned */}
    {product.hasFreeCargo && (
      <div className="absolute top-2 left-2 bg-green-50 px-2 py-1">
        Kargo Bedava
      </div>
    )}
    
    {product.discount && (
      <div className="absolute bottom-2 left-2 bg-[#f27a1a] text-white">
        %{product.discount}
      </div>
    )}
    
    <button className="
      absolute top-2 right-2 
      opacity-0 
      group-hover:opacity-100
      transition-opacity
    ">
      {/* Group hover'da görünür */}
      <Heart />
    </button>
  </div>
  
  {/* İçerik Bölümü */}
  <div className="p-3 flex flex-col flex-grow">
    {/* 
      flex-grow: Kalan alanı doldur
      flex flex-col: Dikey stack
    */}
    
    <p className="text-xs">Marka</p>
    <p className="text-xs line-clamp-2">Başlık</p>
    
    {/* Rating - Auto bottom */}
    <div className="mt-auto">
      {/* mt-auto: En alta it */}
      ⭐⭐⭐⭐⭐
    </div>
    
    <div className="flex items-baseline gap-2">
      <span className="text-base font-bold">1.889,90 TL</span>
      <span className="text-xs line-through">2.489,90 TL</span>
    </div>
  </div>
</Link>
```

### Pattern 3: Modal Overlay (Backdrop + Content)

```jsx
{showModal && (
  <>
    {/* Backdrop */}
    <div className="
      fixed inset-0        /* Tüm ekranı kapla */
      bg-black bg-opacity-60  /* Yarı saydam siyah */
      z-30                 /* Z-index */
    " onClick={close} />
    
    {/* Modal Content */}
    <div className="
      absolute right-0 top-0 bottom-0  /* Sağdan full height */
      w-80                  /* 320px genişlik */
      max-w-[90vw]         /* Mobilde max %90 */
      bg-white             /* Beyaz arkaplan */
      z-40                 /* Backdrop'un üstünde */
      overflow-y-auto      /* Scroll olabilir */
    ">
      Modal içeriği
    </div>
  </>
)}
```

---

## 9️⃣ Gerçek Proje Örnekleri

### Örnek 1: FilterSidebar - Accordion Pattern

```jsx
// components/FilterSidebar.jsx
const FilterSection = ({ title, children, defaultOpen }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  
  return (
    <div className="border-b border-gray-200 py-4">
      {/* ↑ Bölüm container: Alt border + padding */}
      
      {/* Başlık (Tıklanabilir) */}
      <div 
        className="
          flex justify-between items-center  /* Başlık ve icon yan yana */
          cursor-pointer                     /* El işareti */
        "
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className="font-semibold text-sm">
          {title}
        </h3>
        
        <ChevronDown className={`
          transition-transform           /* Dönüş animasyonu */
          ${isOpen ? '' : '-rotate-90'}  /* Kapalıysa 90° döndür */
        `} />
      </div>
      
      {/* İçerik (Conditional Render) */}
      {isOpen && (
        <div className="mt-3">
          {/* Arama kutusu varsa */}
          {hasSearch && (
            <div className="relative mb-3">
              <input className="
                w-full                    /* Tam genişlik */
                border border-gray-200    /* Border */
                rounded-md                /* Yuvarlatılmış */
                p-2 pl-8                  /* Padding (sol fazla, icon için) */
                text-xs                   /* Küçük font */
                focus:outline-none        /* Default outline kaldır */
                focus:ring-1              /* Focus'ta ring */
                focus:ring-[#f27a1a]     /* Turuncu ring */
              " />
              
              <Search className="
                absolute left-2.5         /* Soldan 10px */
                top-1/2 -translate-y-1/2  /* Dikey ortala */
                text-gray-400             /* Gri icon */
              " />
            </div>
          )}
          
          {/* Liste */}
          <div className="max-h-48 overflow-y-auto space-y-1">
            {/* 
              max-h-48: Max 192px yükseklik
              overflow-y-auto: Taşarsa scroll
              space-y-1: Her child arası 4px gap
            */}
            {children}
          </div>
        </div>
      )}
    </div>
  );
};
```

**space-y Açıklaması:**
```jsx
{/* ❌ Manuel gap */}
<div>
  <div className="mb-1">Item 1</div>
  <div className="mb-1">Item 2</div>
  <div>Item 3</div>
</div>

{/* ✅ Otomatik gap */}
<div className="space-y-1">
  <div>Item 1</div>  {/* ↓ 4px */}
  <div>Item 2</div>  {/* ↓ 4px */}
  <div>Item 3</div>
</div>
```

### Örnek 2: Dropdown Menu (SortDropdown)

```jsx
const SortDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="relative">
      {/* ↑ Parent: relative (dropdown için referans) */}
      
      {/* Trigger Button */}
      <button className="
        flex items-center gap-2     /* Icon ve text yan yana */
        border border-gray-300       /* Border */
        rounded-lg                   /* Yuvarlatılmış */
        px-3 py-2                    /* Padding */
        hover:bg-gray-50             /* Hover arkaplan */
      ">
        <span>Önerilen</span>
        
        <ChevronDown className={`
          transition-transform
          ${isOpen ? 'rotate-180' : ''}  /* Açıksa tersine dön */
        `} />
      </button>
      
      {/* Dropdown Content */}
      {isOpen && (
        <>
          {/* Invisible backdrop (click to close) */}
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown Liste */}
          <div className="
            absolute              /* Parent'a göre pozisyon */
            right-0               /* Sağa hizala */
            top-full              /* Parent'ın altında */
            mt-2                  /* 8px gap */
            w-48                  /* 192px genişlik */
            bg-white              /* Beyaz arkaplan */
            border border-gray-200
            rounded-lg
            shadow-lg             /* Gölge */
            z-20                  /* Backdrop'un üstünde */
            overflow-hidden       /* Rounded köşeler için */
          ">
            {sortOptions.map(option => (
              <button className="
                w-full text-left      /* Tam genişlik, sola hizalı */
                px-4 py-2             /* Padding */
                hover:bg-gray-50      /* Hover arkaplan */
                text-xs               /* Küçük font */
              ">
                {option.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
```

**Dropdown Pozisyonu:**
```
┌─────────────┐
│  [Önerilen ▼] │ ← Button (relative)
└─────────────┘
       │
       ▼ top-full + mt-2
┌─────────────┐
│ Önerilen    │ ← Dropdown (absolute)
│ En Düşük    │
│ En Yüksek   │
└─────────────┘
```

### Örnek 3: Mega Menu (CategoryNavbar)

```jsx
<nav className="relative">
  {/* ↑ Parent: relative */}
  
  <button onClick={() => setShow(!show)}>
    TÜM KATEGORİLER
  </button>
  
  {show && (
    <>
      {/* Full screen backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-60 z-30" />
      
      {/* Mega Menu */}
      <div className="
        absolute           /* Nav'a göre pozisyon */
        top-full           /* Nav'ın altında */
        left-0 right-0     /* Tam genişlik */
        bg-white
        shadow-2xl
        z-40               /* Backdrop'un üstünde */
      ">
        <div className="flex">
          {/* Sol Panel */}
          <div className="w-64 bg-gray-50">
            {/* Sabit genişlik */}
            Kategoriler
          </div>
          
          {/* Sağ Panel */}
          <div className="flex-1">
            {/* Kalan alan */}
            <div className="grid grid-cols-5 gap-6">
              {/* 5 kolon grid */}
              Alt kategoriler
            </div>
          </div>
        </div>
      </div>
    </>
  )}
</nav>
```

---

## 🔟 Advanced Patterns

### Pattern 1: Aspect Ratio (Next.js Image)

```jsx
<div className="relative aspect-[3/4] overflow-hidden">
  {/* 
    aspect-[3/4]: En-boy oranı 3:4 (portrait)
    Genişlik 300px ise, yükseklik otomatik 400px olur
  */}
  
  <Image 
    fill                      /* Parent'ı tamamen doldur */
    sizes="(max-width: 640px) 50vw, 33vw"  /* Performance */
    className="object-cover"  /* Oranı koru, kırp */
  />
</div>
```

**Aspect Ratio Örnekleri:**
```javascript
aspect-square  → 1:1 (kare)
aspect-video   → 16:9 (video)
aspect-[3/4]   → 3:4 (portrait)
aspect-[4/3]   → 4:3 (landscape)
aspect-[21/9]  → 21:9 (ultrawide)
```

### Pattern 2: Truncate vs Line Clamp

```jsx
{/* Tek satır kesme */}
<p className="truncate">
  {/* 
    truncate = 
      overflow: hidden
      text-overflow: ellipsis
      white-space: nowrap
  */}
  Çok uzun bir metin buraya yazılacak...
</p>
{/* Sonuç: "Çok uzun bir metin bur..." */}

{/* Çok satır kesme */}
<p className="line-clamp-2">
  {/* 
    Custom utility (globals.css'de tanımladık)
    Maksimum 2 satır, geri kalanı "..."
  */}
  Çok uzun bir ürün başlığı buraya yazılacak ve iki satırdan sonra kesilecek
</p>
```

**line-clamp Custom Utility:**
```css
/* globals.css */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
```

### Pattern 3: Scrollbar Hide

```jsx
<div className="overflow-x-auto scrollbar-hide">
  {/* 
    overflow-x-auto: Yatay scroll
    scrollbar-hide: Scrollbar'ı gizle (custom utility)
  */}
  
  <div className="flex gap-4 min-w-max">
    {/* min-w-max: İçeriğe göre genişle, wrap yapma */}
    {items.map(item => <div className="flex-shrink-0">{item}</div>)}
  </div>
</div>
```

**scrollbar-hide Custom Utility:**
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

### Pattern 4: Conditional Classes

```jsx
<button className={`
  px-4 py-2 rounded-lg
  ${active 
    ? 'bg-[#f27a1a] text-white'      /* Active: Turuncu */
    : 'bg-gray-100 text-gray-700'    /* Normal: Gri */
  }
  ${disabled && 'opacity-50 cursor-not-allowed'}
  transition-all
`}>
  Buton
</button>
```

**Template Literal Kullanımı:**
```jsx
// ✅ İyi yöntem
className={`
  base-classes
  ${condition ? 'true-classes' : 'false-classes'}
  ${anotherCondition && 'extra-classes'}
`}

// ❌ Kötü yöntem (okunaksız)
className={"base " + (condition ? "true" : "false")}
```

---

## 1️⃣1️⃣ Spacing System (Aralıklar)

### Tailwind Spacing Scale

```javascript
0   → 0px
0.5 → 2px
1   → 4px
2   → 8px
3   → 12px
4   → 16px
6   → 24px
8   → 32px
12  → 48px
16  → 64px
```

### Örnek Kullanımlar

```jsx
{/* Padding */}
p-4      → padding: 16px (tüm taraflar)
px-4     → padding-left & right: 16px
py-2     → padding-top & bottom: 8px
pt-6     → padding-top: 24px
pl-8     → padding-left: 32px

{/* Margin */}
m-4      → margin: 16px
mx-auto  → margin-left & right: auto (ortala)
my-6     → margin-top & bottom: 24px
mt-4     → margin-top: 16px
-mb-2    → margin-bottom: -8px (negatif)

{/* Gap (Flexbox/Grid) */}
gap-4    → gap: 16px (her child arası)
gap-x-6  → column-gap: 24px (yatay)
gap-y-2  → row-gap: 8px (dikey)

{/* Space (Children arası) */}
space-y-4  → Her child'ın üstüne margin-top: 16px
space-x-2  → Her child'ın soluna margin-left: 8px
```

### Gerçek Örnek: ProductListing Layout

```jsx
<div className="container mx-auto px-4 py-4">
  {/* 
    Container: max-width (responsive)
    mx-auto: Ortala
    px-4: Soldan ve sağdan 16px padding
    py-4: Üstten ve alttan 16px padding
  */}
  
  <div className="flex gap-4">
    {/* gap-4: İki child arası 16px */}
    
    <aside className="w-1/4">
      {/* w-1/4: %25 genişlik */}
      <FilterSidebar />
    </aside>
    
    <main className="w-3/4">
      {/* w-3/4: %75 genişlik */}
      <ProductGrid />
    </main>
  </div>
</div>
```

**Görsel:**
```
┌────────────────────────────────────┐
│   container mx-auto                │
│ ┌────────────────────────────────┐ │
│ │ px-4 (16px)                    │ │
│ │                                │ │
│ │ ┌──────┐ gap-4 ┌──────────────┐│ │
│ │ │ 25%  │ 16px  │     75%      ││ │
│ │ │Filter│ ◄───► │   Products   ││ │
│ │ └──────┘       └──────────────┘│ │
│ │                                │ │
│ └────────────────────────────────┘ │
│   px-4 (16px)                      │
└────────────────────────────────────┘
```

---

## 1️⃣2️⃣ Color System

### Tailwind Default Colors

```javascript
gray-50   → #f9fafb (çok açık)
gray-100  → #f3f4f6
gray-200  → #e5e7eb
gray-300  → #d1d5db
gray-400  → #9ca3af
gray-500  → #6b7280
gray-600  → #4b5563
gray-700  → #374151 (koyu)
gray-800  → #1f2937
gray-900  → #111827 (çok koyu)
```

### Custom Colors (Arbitrary Values)

```jsx
{/* Trendyol turuncu - custom renk */}
<div className="bg-[#f27a1a] text-white">
  {/* 
    bg-[#f27a1a]: Arbitrary value
    Tailwind'de olmayan özel renk
  */}
</div>

{/* Diğer custom değerler */}
<div className="
  w-[146px]           /* Özel genişlik */
  top-[72px]          /* Özel pozisyon */
  max-w-[90vw]        /* Viewport width */
  aspect-[3/4]        /* Özel aspect ratio */
">
```

### Opacity ile Renk

```jsx
{/* Arkaplan opacity */}
<div className="bg-black bg-opacity-60">
  {/* 
    bg-black: Siyah
    bg-opacity-60: %60 opacity
    Sonuç: rgba(0, 0, 0, 0.6)
  */}
</div>

{/* Text opacity */}
<p className="text-gray-700 text-opacity-50">
  {/* Gri ama %50 saydam */}
</p>
```

---

## 1️⃣3️⃣ Transitions & Animations

### Transition Pattern'leri

```jsx
{/* Genel transition */}
<button className="
  transition-all        /* Tüm değişimler */
  duration-300          /* 300ms */
  ease-in-out          /* Timing function */
">
```

**Specific Transitions:**
```jsx
transition-colors     → Sadece renk değişimleri
transition-opacity    → Sadece opacity
transition-transform  → Sadece transform (rotate, scale, etc.)
transition-shadow     → Sadece shadow
```

### Gerçek Örnek: Hover Efekti

```jsx
// components/ProductCard.jsx
<Link className="
  border border-gray-200
  rounded-lg
  transition-shadow duration-200    /* Shadow için smooth geçiş */
  hover:shadow-lg                   /* Hover'da büyük shadow */
">
  <div className="
    opacity-0                       /* Başta görünmez */
    group-hover:opacity-100         /* Group hover'da görünür */
    transition-opacity              /* Smooth fade */
  ">
    Favori Butonu
  </div>
</Link>
```

### Transform Örnekleri

```jsx
{/* Rotate */}
<ChevronDown className={`
  transition-transform
  ${isOpen ? '' : '-rotate-90'}
`} />
{/* Kapalıysa 90° sola döner */}

{/* Translate (Kaydırma) */}
<div className={`
  transform transition-transform duration-300
  ${isOpen ? 'translate-x-0' : '-translate-x-full'}
`}>
  {/* 
    Açıksa: Yerinde (0)
    Kapalıysa: Tam sola kaymış (-100%)
  */}
</div>

{/* Scale */}
<button className="hover:scale-110 transition-transform">
  {/* Hover'da %110 büyür */}
</button>

{/* Center Alignment */}
<div className="
  absolute 
  top-1/2 -translate-y-1/2    /* Dikey ortala */
  left-1/2 -translate-x-1/2   /* Yatay ortala */
">
  Tam ortada
</div>
```

---

## 1️⃣4️⃣ Component Composition Patterns

### Pattern 1: Layout Container Wrapper

Her sayfada kullanılan standart pattern:

```jsx
<div className="bg-gray-50 min-h-screen">
  {/* ↑ Seviye 1: Page wrapper
      - bg-gray-50: Açık gri arkaplan
      - min-h-screen: Minimum full viewport height
  */}
  
  <Header />
  <CategoryNavbar />
  <Breadcrumb />
  
  <div className="container mx-auto px-4 py-6">
    {/* ↑ Seviye 2: Content container
        - container: Responsive max-width
        - mx-auto: Yatay ortala
        - px-4: Yanlarda 16px
        - py-6: Üst/alt 24px
    */}
    
    <div className="flex flex-col md:flex-row gap-4">
      {/* ↑ Seviye 3: Layout
          Mobile: flex-col (dikey stack)
          Desktop: md:flex-row (yan yana)
      */}
      
      <aside className="w-full md:w-1/4">
        {/* Mobile: %100, Desktop: %25 */}
        <FilterSidebar />
      </aside>
      
      <main className="w-full md:w-3/4">
        {/* Mobile: %100, Desktop: %75 */}
        <ProductGrid />
      </main>
    </div>
  </div>
</div>
```

**Mobile vs Desktop:**

Mobile (< 768px):
```
┌───────────────┐
│   Header      │
├───────────────┤
│   Navbar      │
├───────────────┤
│   Filters     │ ← Dikey stack
├───────────────┤   (flex-col)
│   Products    │
└───────────────┘
```

Desktop (≥ 768px):
```
┌───────────────────────────┐
│        Header             │
├───────────────────────────┤
│        Navbar             │
├───────────────────────────┤
│  Filters  │   Products    │ ← Yan yana
│   (25%)   │     (75%)     │   (flex-row)
└───────────┴───────────────┘
```

### Pattern 2: Modal Composition

```jsx
{/* Full Screen Modal */}
{isOpen && (
  <div className="
    fixed inset-0          /* Tam ekran */
    bg-black bg-opacity-60 /* Backdrop */
    z-50                   /* En üstte */
  ">
    {/* Slide-in Panel */}
    <div className={`
      fixed                     /* Viewport'a sabit */
      right-0 top-0 bottom-0    /* Sağdan tam yükseklik */
      w-80 max-w-[90vw]        /* 320px, max %90 viewport */
      bg-white                  /* Beyaz panel */
      overflow-y-auto           /* İçerik taşarsa scroll */
      
      transform                 /* Transform enable */
      transition-transform      /* Smooth kaydırma */
      duration-300              /* 300ms */
      
      ${isOpen 
        ? 'translate-x-0'       /* Açık: Yerinde */
        : 'translate-x-full'    /* Kapalı: Sağa kaymış */
      }
    `}>
      
      {/* Sticky Header */}
      <div className="sticky top-0 bg-white z-10 border-b p-4">
        <h2>Başlık</h2>
        <button onClick={close}>×</button>
      </div>
      
      {/* Content */}
      <div className="p-4">
        İçerik
      </div>
      
      {/* Sticky Footer */}
      <div className="sticky bottom-0 bg-white border-t p-4">
        <button>Uygula</button>
      </div>
    </div>
  </div>
)}
```

### Pattern 3: Card with Overlay

```jsx
<div className="relative group">
  {/* Parent: relative + group */}
  
  {/* Background Image */}
  <div className="aspect-[3/4]">
    <Image fill />
  </div>
  
  {/* Overlay (Hover'da görünür) */}
  <div className="
    absolute inset-0           /* Resmin üstünü tamamen kapla */
    bg-black bg-opacity-0      /* Başta saydam */
    group-hover:bg-opacity-30  /* Hover'da %30 siyah */
    transition-all             /* Smooth geçiş */
    
    flex items-center justify-center  /* Ortala */
  ">
    <button className="
      opacity-0 
      group-hover:opacity-100
      transform scale-0
      group-hover:scale-100
      transition-all
    ">
      {/* Hover'da fade + zoom in */}
      Detayları Gör
    </button>
  </div>
</div>
```

---

## 1️⃣5️⃣ Proje Örnekleri - Adım Adım

### Örnek 1: FilterSidebar Checkbox

**Hedef:** Hover'da arka plan ve text rengi değişsin

```jsx
// Adım 1: Basit versiyon
<label className="flex items-center gap-2">
  <input type="checkbox" />
  <span>IKEA</span>
</label>

// Adım 2: Hover ekle
<label className="flex items-center gap-2 hover:bg-gray-50">
  <input type="checkbox" />
  <span>IKEA</span>
</label>

// Adım 3: Group hover ile text rengi
<label className="flex items-center gap-2 p-1.5 rounded hover:bg-gray-50 cursor-pointer group">
  <input type="checkbox" />
  <span className="text-gray-700 group-hover:text-[#f27a1a]">
    {/* Label'a hover olunca text turuncu */}
    IKEA
  </span>
</label>

// Adım 4: Count ekle (flex ile hizalama)
<label className="flex items-center gap-2 p-1.5 rounded hover:bg-gray-50 cursor-pointer group">
  <input type="checkbox" className="w-4 h-4" />
  <span className="text-xs text-gray-700 group-hover:text-[#f27a1a] flex-1">
    {/* flex-1: Kalan alanı doldur */}
    IKEA
  </span>
  <span className="text-xs text-gray-400">(1.234)</span>
  {/* Sağa hizalı count */}
</label>
```

**Görsel:**
```
Normal:
┌─────────────────────┐
│ ☐ IKEA       (1.234)│
└─────────────────────┘

Hover:
┌─────────────────────┐
│ ☐ IKEA       (1.234)│ ← Açık gri arkaplan
│   ↑ Turuncu text    │
└─────────────────────┘
```

### Örnek 2: Product Grid - Responsive

```jsx
// Adım 1: Basit grid
<div className="grid grid-cols-2 gap-4">
  {products.map(p => <ProductCard />)}
</div>

// Adım 2: Responsive kolonlar ekle
<div className="grid 
  grid-cols-2        /* Mobile: 2 */
  sm:grid-cols-3     /* Tablet: 3 */
  xl:grid-cols-4     /* Desktop: 4 */
  gap-4
">

// Adım 3: Gap'i de responsive yap
<div className="grid 
  grid-cols-2 
  sm:grid-cols-3 
  xl:grid-cols-4
  gap-3 md:gap-4 lg:gap-6
  {/* 
    Mobile: 12px gap
    Tablet: 16px gap  
    Desktop: 24px gap
  */}
">
```

### Örnek 3: Sticky Header Hierarchy

```jsx
// Sticky elementleri üst üste bindirmek

{/* Header - En üstte */}
<header className="sticky top-0 z-50 bg-white">
  Logo ve menü
</header>

{/* Navbar - Header'ın altında */}
<nav className="sticky top-[72px] z-40 bg-white">
  {/* 
    top-[72px]: Header yüksekliği kadar aşağıda
    z-40: Header'dan (z-50) daha altta
  */}
  Kategoriler
</nav>

{/* Content - Normal scroll */}
<main className="relative z-10">
  İçerik
</main>
```

**Scroll Animasyonu:**
```
Scroll: 0px
┌─────────┐ z-50
│ HEADER  │
├─────────┤ z-40, top-[72px]
│ NAVBAR  │
├─────────┤
│ Content │
│   ...   │

Scroll: 100px (Her ikisi de sticky)
┌─────────┐ z-50 (en üstte)
│ HEADER  │
├─────────┤ z-40 (altında)
│ NAVBAR  │
├─────────┤
│ Content │ ← Kayar
```

---

## 1️⃣6️⃣ Proje Alıştırmaları

### Alıştırma 1: Basit Button

**Hedef:** Turuncu buton, hover'da koyulaşsın

```jsx
// Çözüm:
<button className="
  bg-[#f27a1a]         /* Turuncu arkaplan */
  text-white           /* Beyaz text */
  px-6 py-3            /* Padding */
  rounded-lg           /* Yuvarlatılmış */
  font-medium          /* Orta kalınlık */
  hover:bg-[#e06910]   /* Hover: Koyu turuncu */
  transition-colors    /* Smooth geçiş */
">
  Sepete Ekle
</button>
```

### Alıştırma 2: Responsive Card Grid

**Hedef:** Mobile 2, Tablet 3, Desktop 4 kolon

```jsx
// Çözüm:
<div className="
  grid
  grid-cols-2          /* Mobile: 2 kolon */
  sm:grid-cols-3       /* ≥640px: 3 kolon */
  xl:grid-cols-4       /* ≥1280px: 4 kolon */
  gap-4                /* 16px gap */
">
  {products.map(p => <Card key={p.id} />)}
</div>
```

### Alıştırma 3: Hover Dropdown

**Hedef:** Hover'da açılan menü

```jsx
// Çözüm:
const [isOpen, setIsOpen] = useState(false);

<div className="relative"
  onMouseEnter={() => setIsOpen(true)}
  onMouseLeave={() => setIsOpen(false)}
>
  <button>Menü</button>
  
  {isOpen && (
    <div className="
      absolute              /* Parent'a göre */
      top-full              /* Altında */
      left-0                /* Sola hizalı */
      mt-2                  /* 8px gap */
      w-48                  /* 192px genişlik */
      bg-white
      border border-gray-200
      rounded-lg
      shadow-xl
      z-50
    ">
      <a href="#" className="block px-4 py-2 hover:bg-gray-50">
        Seçenek 1
      </a>
      <a href="#" className="block px-4 py-2 hover:bg-gray-50">
        Seçenek 2
      </a>
    </div>
  )}
</div>
```

### Alıştırma 4: Centered Modal

**Hedef:** Ekranın ortasında modal

```jsx
// Çözüm:
<div className="
  fixed inset-0              /* Tam ekran */
  bg-black bg-opacity-50     /* Backdrop */
  flex items-center justify-center  /* Ortala */
  z-50
">
  <div className="
    bg-white
    rounded-lg
    p-6
    max-w-md                 /* Max 448px genişlik */
    w-full                   /* Mobilde %100 */
    mx-4                     /* Yanlarda 16px margin */
  ">
    Modal İçerik
  </div>
</div>
```

---

## 1️⃣7️⃣ Best Practices (En İyi Uygulamalar)

### ✅ DOs (Yapılması Gerekenler)

#### 1. Mobile-First Düşün
```jsx
// ✅ İyi
<div className="p-4 md:p-6 lg:p-8">
  {/* Önce mobile (p-4), sonra override */}
</div>

// ❌ Kötü
<div className="lg:p-8 md:p-6 p-4">
  {/* Karışık sıralama */}
</div>
```

#### 2. Semantic Grouping
```jsx
// ✅ İyi (ilgili class'lar gruplandı)
<div className="
  /* Layout */
  flex items-center justify-between
  
  /* Spacing */
  p-4 gap-6
  
  /* Styling */
  bg-white border border-gray-200 rounded-lg
  
  /* States */
  hover:shadow-lg transition-shadow
">
```

#### 3. Reusable Components
```jsx
// ✅ İyi - Component olarak ayır
const Button = ({ children, variant = 'primary' }) => (
  <button className={`
    px-6 py-3 rounded-lg font-medium transition-colors
    ${variant === 'primary' 
      ? 'bg-[#f27a1a] text-white hover:bg-[#e06910]' 
      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
    }
  `}>
    {children}
  </button>
);

// Kullanım:
<Button variant="primary">Sepete Ekle</Button>
<Button variant="secondary">İptal</Button>
```

#### 4. Arbitrary Values Kullan (Gerektiğinde)
```jsx
// Tailwind'de olmayan değerler için
<div className="
  w-[146px]          /* Özel genişlik */
  top-[72px]         /* Özel pozisyon */
  bg-[#f27a1a]       /* Özel renk */
  aspect-[3/4]       /* Özel ratio */
">
```

### ❌ DON'Ts (Yapılmaması Gerekenler)

#### 1. Aşırı Nesting
```jsx
// ❌ Kötü - Çok fazla div
<div className="container">
  <div className="wrapper">
    <div className="inner">
      <div className="content">
        <p>Text</p>
      </div>
    </div>
  </div>
</div>

// ✅ İyi - Sadece gerekli olanlar
<div className="container mx-auto px-4">
  <p>Text</p>
</div>
```

#### 2. Inline Styles Karıştırma
```jsx
// ❌ Kötü - Tailwind ve inline karışık
<div className="p-4 bg-white" style={{marginTop: '10px'}}>

// ✅ İyi - Sadece Tailwind
<div className="p-4 bg-white mt-2.5">
  {/* mt-2.5 = 10px */}
</div>
```

#### 3. Magic Numbers
```jsx
// ❌ Kötü - Anlamı yok
<div className="mt-[17px]">

// ✅ İyi - Spacing scale kullan
<div className="mt-4">  {/* 16px */}
```

---

## 1️⃣8️⃣ Özel Tailwind Teknikleri

### 1. Group Nesting (İç İçe Group)

```jsx
<div className="group/card">
  {/* Named group: group/card */}
  
  <div className="group/button">
    {/* İç içe ikinci group */}
    
    <button className="
      group-hover/card:bg-blue-50      /* Card hover */}
      group-hover/button:bg-red-50     /* Button hover */
    ">
      İkisi de çalışır!
    </button>
  </div>
</div>
```

### 2. Peer (Kardeş Element)

```jsx
<input type="checkbox" className="peer" />

<label className="
  peer-checked:text-[#f27a1a]    /* Checkbox işaretliyse turuncu */
  peer-focus:ring-2              /* Checkbox focus'taysa ring */
">
  Checkbox Label
</label>
```

### 3. @apply (globals.css'de)

```css
/* globals.css */
@layer components {
  .btn-primary {
    @apply px-6 py-3 bg-[#f27a1a] text-white rounded-lg 
           font-medium hover:bg-[#e06910] transition-colors;
  }
}
```

```jsx
{/* Kullanım */}
<button className="btn-primary">
  Sepete Ekle
</button>
```

---

## 1️⃣9️⃣ Debugging & Tips

### 1. Border ile Debug

```jsx
{/* Geçici olarak border ekle, layout'u gör */}
<div className="border-2 border-red-500">
  <div className="border-2 border-blue-500">
    <div className="border-2 border-green-500">
      Hangi div nerede görebilirsin
    </div>
  </div>
</div>
```

### 2. Tailwind IntelliSense

VSCode extension kullan:
- Class name autocomplete
- Hover'da CSS değerlerini göster
- Renk preview

### 3. Console'da Class Test

```javascript
// Browser console'da
document.querySelector('.product-card').classList
// Tüm class'ları göster
```

---

## 2️⃣0️⃣ Proje Özeti - Kullanılan Tüm Pattern'ler

### Header.jsx
```
✅ Dual Design (hidden md:block / md:hidden)
✅ Flex Layout (justify-between)
✅ Nested Flex (flex içinde flex)
✅ Hover States (hover:opacity-80)
✅ Absolute Positioning (dropdown)
✅ Sticky (top-0)
✅ Z-index hierarchy (z-50)
```

### ProductCard.jsx
```
✅ Group Hover (group / group-hover:)
✅ Aspect Ratio (aspect-[3/4])
✅ Absolute Badges (absolute top-2 left-2)
✅ Flex Column (flex flex-col)
✅ Auto Margin (mt-auto)
✅ Opacity Transitions (opacity-0 → opacity-100)
```

### CategoryNavbar.jsx
```
✅ Mega Menu (flex + grid)
✅ Active States (conditional classes)
✅ Mouse Events (onMouseEnter)
✅ Backdrop Overlay (fixed inset-0)
✅ Split Layout (w-64 + flex-1)
✅ Grid Columns (grid-cols-5)
```

### FilterSidebar.jsx
```
✅ Accordion (conditional render)
✅ Transform Rotate (rotate-90)
✅ Scrollable Area (max-h-48 overflow-y-auto)
✅ Group Hover (checkbox ile label)
✅ Search Input (relative + absolute icon)
```

### ProductGrid.jsx
```
✅ Responsive Grid (grid-cols-2 sm:3 xl:4)
✅ Auto Gap (gap-4)
✅ Map ile render
```

---

## 🎓 Öğrenme Yol Haritası

### Seviye 1: Temel
- [ ] Spacing (p, m, gap)
- [ ] Colors (bg, text, border)
- [ ] Flex (flex, items, justify)
- [ ] Display (block, hidden, flex, grid)

### Seviye 2: Orta
- [ ] Responsive (sm:, md:, lg:)
- [ ] Hover states
- [ ] Position (relative, absolute)
- [ ] Grid layout

### Seviye 3: İleri
- [ ] Group hover
- [ ] Custom utilities
- [ ] Animations
- [ ] Z-index management
- [ ] Complex layouts

### Seviye 4: Uzman
- [ ] Peer modifiers
- [ ] Named groups
- [ ] @apply directives
- [ ] Performance optimization
- [ ] Component composition

---

## 📚 Kaynaklar

- [Tailwind CSS Dokümantasyonu](https://tailwindcss.com/docs)
- [Tailwind Playground](https://play.tailwindcss.com)
- Bu Proje: Gerçek dünya örnekleri!

---




