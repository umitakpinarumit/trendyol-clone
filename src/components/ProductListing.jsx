// components/ProductListing.jsx
import ProductGrid from "./ProductGrid.jsx";
import QuickFilters from "./QuickFilters.jsx";
import SortDropdown from "./SortDropdown.jsx";

const ProductListing = () => {
  return (
    <main className="w-full">
      <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-xl font-bold text-gray-800">Mobilya</h1>
            <p className="text-xs text-gray-500 mt-1">"Mobilya" araması için 100.000+ sonuç listeleniyor</p>
          </div>
          <SortDropdown />
        </div>
        
        <div>
          <QuickFilters />
        </div>
      </div>
      
      <ProductGrid />
    </main>
  );
};

export default ProductListing;