// components/Breadcrumb.jsx
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

const Breadcrumb = () => {
  return (
    <div className="bg-gray-50 py-2 md:py-3 hidden md:block">
      <div className="container mx-auto px-4">
        <nav className="flex items-center gap-2 text-xs md:text-sm">
          <Link href="/" className="text-gray-500 hover:text-[#f27a1a] transition-colors">
            Ana Sayfa
          </Link>
          <ChevronRight size={14} className="text-gray-400" />
          <span className="text-gray-800 font-medium">Mobilya</span>
        </nav>
      </div>
    </div>
  );
};

export default Breadcrumb;
