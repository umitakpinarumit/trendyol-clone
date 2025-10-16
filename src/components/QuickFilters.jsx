// components/QuickFilters.jsx
'use client';
import { useState } from 'react';
import { Zap, Truck, Clock } from 'lucide-react';

const filters = [
  { id: 'flash', icon: Zap, label: 'Flaş Ürünler' },
  { id: 'free-shipping', icon: Truck, label: 'Kargo Bedava' },
  { id: 'fast-delivery', icon: Clock, label: 'Hızlı Teslimat' },
];

const QuickFilterButton = ({ Icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex-shrink-0 flex items-center gap-2 border rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
      active 
        ? 'border-[#f27a1a] bg-orange-50 text-[#f27a1a]' 
        : 'border-gray-300 text-gray-600 hover:border-[#f27a1a] hover:text-[#f27a1a]'
    }`}
  >
    <Icon size={14} />
    <span>{label}</span>
  </button>
);

const QuickFilters = ({ onFilterChange }) => {
  const [activeFilters, setActiveFilters] = useState(['free-shipping']);

  const toggleFilter = (filterId) => {
    const newFilters = activeFilters.includes(filterId)
      ? activeFilters.filter(id => id !== filterId)
      : [...activeFilters, filterId];
    
    setActiveFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-hide">
      {filters.map(filter => (
        <QuickFilterButton
          key={filter.id}
          Icon={filter.icon}
          label={filter.label}
          active={activeFilters.includes(filter.id)}
          onClick={() => toggleFilter(filter.id)}
        />
      ))}
    </div>
  );
};

export default QuickFilters;