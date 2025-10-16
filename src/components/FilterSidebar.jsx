// components/FilterSidebar.jsx
'use client';
import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { categories, brands } from '@/data/products';

const FilterSection = ({ title, children, hasSearch = false, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="border-b border-gray-200 py-4">
      <div 
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className="font-semibold text-sm text-gray-800">{title}</h3>
        <ChevronDown 
          size={16} 
          className={`transition-transform ${isOpen ? '' : 'transform -rotate-90'}`} 
        />
      </div>
      {isOpen && (
        <div className="mt-3">
          {hasSearch && (
            <div className="relative mb-3">
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={`${title} ara`} 
                className="w-full border border-gray-200 rounded-md p-2 pl-8 text-xs focus:outline-none focus:ring-1 focus:ring-[#f27a1a] focus:border-[#f27a1a]" 
              />
              <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          )}
          <div className="max-h-48 overflow-y-auto pr-2 space-y-1">
            {typeof children === 'function' ? children(searchTerm) : children}
          </div>
        </div>
      )}
    </div>
  );
};

const CheckboxItem = ({ label, count, checked, onChange }) => (
  <label className="flex items-center gap-2 p-1.5 rounded hover:bg-gray-50 cursor-pointer group">
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="w-4 h-4 border border-gray-300 rounded text-[#f27a1a] focus:ring-[#f27a1a] cursor-pointer"
    />
    <span className="text-xs text-gray-700 group-hover:text-[#f27a1a] flex-1">{label}</span>
    {count && <span className="text-xs text-gray-400">({count.toLocaleString('tr-TR')})</span>}
  </label>
);

const FilterSidebar = ({ onFilterChange }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 50000]);
  const [freeShipping, setFreeShipping] = useState(false);

  const handleCategoryChange = (categoryName) => {
    const newCategories = selectedCategories.includes(categoryName)
      ? selectedCategories.filter(c => c !== categoryName)
      : [...selectedCategories, categoryName];
    
    setSelectedCategories(newCategories);
    onFilterChange?.({
      categories: newCategories,
      brands: selectedBrands,
      priceRange,
      freeShipping,
    });
  };

  const handleBrandChange = (brandName) => {
    const newBrands = selectedBrands.includes(brandName)
      ? selectedBrands.filter(b => b !== brandName)
      : [...selectedBrands, brandName];
    
    setSelectedBrands(newBrands);
    onFilterChange?.({
      categories: selectedCategories,
      brands: newBrands,
      priceRange,
      freeShipping,
    });
  };

  const handleFreeShippingChange = () => {
    const newValue = !freeShipping;
    setFreeShipping(newValue);
    onFilterChange?.({
      categories: selectedCategories,
      brands: selectedBrands,
      priceRange,
      freeShipping: newValue,
    });
  };

  return (
    <aside className="w-full bg-white rounded-lg p-4 shadow-sm">
      <FilterSection title="İlgili Kategoriler" defaultOpen>
        {(searchTerm) => categories
          .filter(cat => cat.name.toLowerCase().includes(searchTerm.toLowerCase()))
          .map(category => (
            <CheckboxItem
              key={category.id}
              label={category.name}
              count={category.count}
              checked={selectedCategories.includes(category.name)}
              onChange={() => handleCategoryChange(category.name)}
            />
          ))
        }
      </FilterSection>

      <FilterSection title="Marka" hasSearch defaultOpen>
        {(searchTerm) => brands
          .filter(brand => brand.name.toLowerCase().includes(searchTerm.toLowerCase()))
          .map(brand => (
            <CheckboxItem
              key={brand.id}
              label={brand.name}
              count={brand.count}
              checked={selectedBrands.includes(brand.name)}
              onChange={() => handleBrandChange(brand.name)}
            />
          ))
        }
      </FilterSection>

      <FilterSection title="Kargo" defaultOpen>
        <CheckboxItem
          label="Ücretsiz Kargo"
          checked={freeShipping}
          onChange={handleFreeShippingChange}
        />
      </FilterSection>
      
      <FilterSection title="Fiyat" />
      <FilterSection title="Ürün Puanı" />
      <FilterSection title="Renk" />
    </aside>
  );
};

export default FilterSidebar;