// components/ProductGrid.jsx
import ProductCard from "./ProductCard.jsx";
import { products } from "@/data/products.js";

const ProductGrid = () => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;