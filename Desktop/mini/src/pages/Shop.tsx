import { useState } from 'react';
import { PRODUCTS, Product } from '../utils/products';
import ProductCard from '../components/shop/ProductCard';

const CATEGORIES = [
  { id: 'all', label: 'Shop All' },
  { id: 'hoodies', label: 'Hoodies' },
  { id: 'joggers', label: 'Joggers' },
  { id: 'shirts', label: 'Shirts' },
  { id: 'shorts', label: 'Shorts' },
  { id: 'caps', label: 'Caps' },
  { id: 'beanies', label: 'Beanies' },
  { id: 'singlets', label: 'Singlets' },
  { id: 'boxers', label: 'Boxers' },
];

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts = activeCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="bg-white min-h-screen">
      {/* Full Width Banner (Amiri Style) */}
      <div className="relative h-[40vh] w-full overflow-hidden flex items-center justify-center bg-zinc-100">
        <img 
          src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=2000" 
          className="absolute inset-0 w-full h-full object-cover grayscale opacity-80"
          alt="Collection"
        />
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-black tracking-[0.4em] uppercase">Street Fleece</h1>
          <p className="text-[10px] tracking-[0.5em] uppercase mt-4">SS26 Collection</p>
        </div>
      </div>

      <div className="max-w-full mx-auto px-4 md:px-10 py-12">
        
        {/* Category Filter - Fixed Sidebar style on desktop, horizontal scroll on mobile */}
        <div className="flex flex-col lg:flex-row gap-10">
          
          <aside className="w-full lg:w-48 flex-shrink-0">
            <h2 className="hidden lg:block text-[11px] font-bold tracking-[0.2em] uppercase border-b border-zinc-200 pb-4 mb-6">Collections</h2>
            <div className="flex lg:flex-col overflow-x-auto no-scrollbar lg:overflow-visible space-x-6 lg:space-x-0 lg:space-y-4">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`text-[10px] font-bold tracking-[0.2em] uppercase whitespace-nowrap text-left transition-colors duration-300 ${
                    activeCategory === cat.id ? 'text-black' : 'text-zinc-400 hover:text-black'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </aside>

          {/* Product Grid - Amiri style spacing */}
          <main className="flex-grow">
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-2 md:gap-x-4 gap-y-12">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Empty State */}
            {filteredProducts.length === 0 && (
              <div className="py-40 text-center">
                <p className="text-zinc-400 tracking-widest uppercase text-xs font-bold">Sold Out</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Shop;
