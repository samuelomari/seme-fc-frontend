import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ShoppingBag, Star, Check, ShieldCheck, Truck } from 'lucide-react';
import { api } from '../services/api';
import { useCart } from '../context/CartContext';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const currentCategory = searchParams.get('category') || 'ALL';
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const [selectedSizes, setSelectedSizes] = useState({});

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      try {
        const data = await api.getProducts(currentCategory === 'ALL' ? null : currentCategory);
        setProducts(data);
      } catch (err) {
        console.error('Failed to load products:', err);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, [currentCategory]);

  const categories = [
    'ALL',
    'Jerseys',
    'Training wear',
    'Accessories',
    'Fan merchandise',
    'Special editions'
  ];

  const handleSizeChange = (productId, size) => {
    setSelectedSizes(prev => ({ ...prev, [productId]: size }));
  };

  return (
    <div className="space-y-12 pb-20">
      {/* Store Header */}
      <section className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <span className="text-xs font-black uppercase text-amber-400 tracking-widest bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
            Seme FC Official Merchandise Store
          </span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl text-white mt-4">
            AUTHENTIC CLUB KITS & APPAREL
          </h1>
          <p className="text-slate-300 text-sm sm:text-base mt-2">
            Wear your passion for Seme FC with pride. Direct doorstep delivery in Kenya with secure M-Pesa payments.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSearchParams(cat === 'ALL' ? {} : { category: cat })}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  currentCategory === cat
                    ? 'bg-emerald-500 text-slate-950 shadow-md'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="container mx-auto px-4 max-w-5xl">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-6 bg-emerald-50/60 rounded-2xl border border-emerald-100 text-slate-800">
          <div className="flex items-center space-x-3">
            <ShieldCheck className="w-8 h-8 text-emerald-700 shrink-0" />
            <div>
              <h4 className="font-bold text-xs uppercase text-slate-900">100% Official Gear</h4>
              <p className="text-[11px] text-slate-500">Every purchase directly finances Seme FC youth talent.</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <img src="/logo.svg" alt="M-Pesa" className="w-8 h-8 shrink-0 object-contain" />
            <div>
              <h4 className="font-bold text-xs uppercase text-slate-900">M-Pesa Instant STK Push</h4>
              <p className="text-[11px] text-slate-500">Safe, swift mobile money checkout on your phone.</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Truck className="w-8 h-8 text-emerald-700 shrink-0" />
            <div>
              <h4 className="font-bold text-xs uppercase text-slate-900">Kenya-Wide Shipping</h4>
              <p className="text-[11px] text-slate-500">Pickup in Kisumu/Seme or courier nationwide.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Catalog Grid */}
      <section className="container mx-auto px-4 max-w-6xl">
        {loading ? (
          <div className="text-center py-20 font-bold text-slate-500">Loading merchandise...</div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 font-bold text-slate-500">No products found in this category.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => {
              const currentSize = selectedSizes[product.id] || product.sizes?.[0] || 'M';
              return (
                <div
                  key={product.id}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div className="relative aspect-square overflow-hidden bg-slate-100">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-slate-900/90 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md">
                      {product.category}
                    </span>
                    {product.stock <= 10 && (
                      <span className="absolute top-3 right-3 bg-amber-500 text-slate-950 text-[10px] font-black uppercase px-2 py-0.5 rounded-md">
                        Low Stock: {product.stock} left
                      </span>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-heading font-black text-xl text-slate-900 leading-snug">
                        {product.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-2 line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    {/* Size Selectors */}
                    {product.sizes && product.sizes.length > 0 && (
                      <div>
                        <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1.5">
                          Select Size:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {product.sizes.map((sz) => (
                            <button
                              key={sz}
                              onClick={() => handleSizeChange(product.id, sz)}
                              className={`px-3 py-1 rounded-lg text-xs font-bold border transition-all ${
                                currentSize === sz
                                  ? 'bg-slate-900 text-white border-slate-900'
                                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400'
                              }`}
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">Club Price</span>
                        <span className="font-heading font-black text-2xl text-emerald-800">
                          KES {product.priceKES.toLocaleString()}
                        </span>
                      </div>

                      <button
                        onClick={() => addToCart(product, currentSize, 1)}
                        className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center space-x-2 shadow-sm transition-colors"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add to Cart</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
