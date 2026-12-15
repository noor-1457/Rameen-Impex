// src/App.jsx

import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import ProductCustomizer from "./pages/ProductCustomizer";
import { products, categories } from "./data/products";
import { motion } from "framer-motion";
import { ArrowRight, ShoppingBag, Star, RotateCw } from "lucide-react";

function App() {
  const [showCustomizer, setShowCustomizer] = useState(false);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans overflow-x-hidden selection:bg-[#0066FF] selection:text-white">
      <Navbar onCustomizerClick={() => setShowCustomizer(true)} />

      {showCustomizer ? (
        <>
          {/* Back to Home Button */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
            <button
              onClick={() => setShowCustomizer(false)}
              className="text-xs font-bold uppercase tracking-wider text-white/70 hover:text-[#0066FF] flex items-center gap-2 transition-colors"
            >
              ← Back to Home
            </button>
          </div>
          <ProductCustomizer />
        </>
      ) : (
        <>
          <Hero products={products} />

          {/* Categories */}
          <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black font-heading">
                  Shop by Category
                </h2>
                <p className="text-white/50 text-sm mt-1">
                  Custom manufacturing for every sport
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="relative h-48 sm:h-56 rounded-2xl overflow-hidden border border-white/10 group cursor-pointer bg-[#0d0d0d]"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-lg font-bold font-heading">{cat.name}</h3>
                    <span className="text-xs text-[#0066FF] font-semibold">
                      Explore →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Best Sellers */}
          <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#0066FF] font-heading">
                  Rameen Impex
                </span>
                <h2 className="text-2xl sm:text-3xl font-black mt-1 font-heading">
                  Best Sellers
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.slice(0, 3).map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  onClick={() => setShowCustomizer(true)}
                  className="group bg-[#0d0d0d] border border-white/10 rounded-3xl p-6 hover:border-[#0066FF]/60 transition-all duration-500 cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#0066FF]/20 text-[#0066FF]">
                      {product.category}
                    </span>
                    {product.isNew && (
                      <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white text-black">
                        New
                      </span>
                    )}
                  </div>

                  <div className="relative h-64 w-full flex items-center justify-center overflow-hidden rounded-2xl bg-white/5">
                    <img
                      src={product.frontImage}
                      alt={product.name}
                      className="max-h-full max-w-full object-contain transition-all duration-500 group-hover:opacity-0 group-hover:scale-95"
                    />
                    <img
                      src={product.backImage}
                      alt={`${product.name} back`}
                      className="absolute max-h-full max-w-full object-contain opacity-0 scale-95 transition-all duration-500 group-hover:opacity-100 group-hover:scale-105"
                    />
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-lg font-bold font-heading">{product.name}</h3>
                      <div className="flex items-center gap-1 text-yellow-400 text-sm">
                        <Star size={14} fill="currentColor" /> {product.rating}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xl font-black text-[#0066FF]">
                        Rs. {product.discountPrice.toLocaleString()}
                      </span>
                      <span className="text-sm text-white/40 line-through">
                        Rs. {product.price.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        {product.colors.map((c) => (
                          <span
                            key={c}
                            title={c}
                            className="w-4 h-4 rounded-full border border-white/30 bg-white/20"
                          />
                        ))}
                      </div>
                      <button className="flex items-center gap-2 text-sm font-bold text-white group-hover:text-[#0066FF] transition-colors">
                        Customize Now <ShoppingBag size={16} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </>
      )}

      <Footer />
    </div>
  );
}

export default App;