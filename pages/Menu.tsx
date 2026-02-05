import React, { useState, useEffect } from 'react';
import { MainCategory, SubCategory, Product } from '../types';
import { productService } from '../services/dbService';

const Menu: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeMain, setActiveMain] = useState<MainCategory>(MainCategory.FOOD);

  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);
    // Load products
    setProducts(productService.getAll().filter(p => p.isAvailable));
  }, []);

  // Filter products based on active main category
  const activeProducts = products.filter(p => p.mainCategory === activeMain);

  // Get distinct subcategories for the current main category
  const subCategories = Array.from(new Set(activeProducts.map(p => p.subCategory))) as SubCategory[];
  
  // Custom sorting for subcategories
  const sortOrder = [
    SubCategory.BREAKFAST, SubCategory.LUNCH_DINNER, SubCategory.DESSERTS,
    SubCategory.COFFEE, SubCategory.TEA, SubCategory.COLD_DRINKS
  ];
  subCategories.sort((a, b) => sortOrder.indexOf(a) - sortOrder.indexOf(b));

  const scrollToSubCategory = (sub: string) => {
    const id = sub.replace(/\s+/g, '-').toLowerCase();
    const el = document.getElementById(id);
    if (el) {
        // Offset for sticky header
        const y = el.getBoundingClientRect().top + window.scrollY - 180;
        window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-serif text-stone-900 mb-4">Our Menu</h1>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Seasonally inspired plates and carefully crafted beverages.
          </p>
        </div>

        {/* Main Category Toggle */}
        <div className="flex justify-center mb-16">
          <div className="bg-stone-200 p-1 rounded-full inline-flex">
            <button
              onClick={() => setActiveMain(MainCategory.FOOD)}
              className={`px-8 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all ${
                activeMain === MainCategory.FOOD 
                  ? 'bg-stone-900 text-cream shadow-md' 
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Food
            </button>
            <button
              onClick={() => setActiveMain(MainCategory.DRINKS)}
              className={`px-8 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all ${
                activeMain === MainCategory.DRINKS 
                  ? 'bg-stone-900 text-cream shadow-md' 
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Drinks
            </button>
          </div>
        </div>

        {/* Subcategory Navigation Anchor Links */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 sticky top-20 z-30 bg-cream/95 py-4 backdrop-blur-sm border-b border-stone-200">
          {subCategories.map(sub => (
            <button
              key={sub}
              onClick={() => scrollToSubCategory(sub)}
              className="text-stone-500 hover:text-coffee-700 font-serif italic text-lg px-2 transition-colors cursor-pointer focus:outline-none"
            >
              {sub}
            </button>
          ))}
        </div>

        {/* Menu Sections */}
        <div className="space-y-16">
          {subCategories.map(sub => {
            const items = activeProducts.filter(p => p.subCategory === sub);
            if (items.length === 0) return null;

            return (
              <section key={sub} id={(sub as string).replace(/\s+/g, '-').toLowerCase()} className="scroll-mt-40">
                <h3 className="text-3xl font-serif text-stone-850 mb-8 border-b-2 border-coffee-100 pb-2 inline-block">
                  {sub}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                  {items.map(product => (
                    <div key={product.id} className="group flex justify-between gap-4 items-start">
                      <div className="flex-1">
                        <div className="flex justify-between items-baseline mb-1">
                          <h4 className="text-xl font-bold text-stone-800 group-hover:text-coffee-700 transition-colors">
                            {product.name}
                          </h4>
                          <span className="text-lg font-bold text-stone-900 ml-4">
                            ${product.price.toFixed(2)}
                          </span>
                        </div>
                        <p className="text-stone-600 text-sm leading-relaxed mb-2">
                          {product.description}
                        </p>
                        {product.isFeatured && (
                          <span className="inline-block px-2 py-0.5 bg-coffee-100 text-coffee-900 text-[10px] uppercase font-bold tracking-wider rounded">
                            Popular
                          </span>
                        )}
                      </div>
                      {/* Optional: Show image on hover or always on desktop if desired. Kept minimal for now per request "Modern minimal" */}
                      {product.imageUrl && (
                        <div className="w-20 h-20 flex-shrink-0 overflow-hidden rounded-md bg-stone-200">
                           <img 
                            src={product.imageUrl} 
                            alt={product.name} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
        
        {/* No ordering note */}
        <div className="mt-20 text-center text-stone-400 text-sm italic border-t border-stone-200 pt-8">
          * Menu items and prices are subject to change. This is a viewing menu only; please visit us to place an order.
        </div>

      </div>
    </div>
  );
};

export default Menu;