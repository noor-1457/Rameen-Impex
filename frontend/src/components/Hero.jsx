// src/components/Hero.jsx

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, RotateCw } from "lucide-react";

const Hero = ({ products }) => {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section className="relative min-h-[90vh] bg-[#f5f5f3] text-black overflow-hidden flex flex-col justify-between py-10 px-4 sm:px-8">

      {/* Top Subtle Text */}
      <div className="text-center mt-6 mb-4">
        <p className="text-[11px] sm:text-xs tracking-[0.3em] uppercase text-black/50 font-semibold font-heading">
          NEW COLLECTION • RAMEEN IMPEX CUSTOM SPORTSWEAR
        </p>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tighter mt-2 font-heading">
          BUILT FOR PERFORMANCE.
        </h1>
      </div>

      {/* THE HANGING LINE */}
      <div className="relative my-auto w-full max-w-7xl mx-auto">
        
        {/* Clothesline Wire */}
        <div className="absolute top-6 left-0 right-0 h-[2px] bg-black/20 z-10" />

        {/* Products Row - Hanging (No White Cards) */}
        <div className="perspective-1000 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-6 pt-2 pb-8 items-end">
          {products.map((product, i) => {
            const isHovered = hoveredId === product.id;

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                onMouseEnter={() => setHoveredId(product.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="relative flex flex-col items-center cursor-pointer group"
              >
                {/* Hanger Hook */}
                <div className="w-6 h-6 border-2 border-black/40 rounded-t-full border-b-0 -mb-1 z-20 group-hover:border-[#0066FF] transition-colors" />

                {/* Product Flip Container - TRANSPARENT */}
                <motion.div
                  animate={{
                    rotateY: isHovered ? 180 : 0,
                    scale: isHovered ? 1.08 : 1,
                    y: isHovered ? -10 : 0,
                  }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="preserve-3d relative w-full aspect-[3/4] max-w-[180px] flex items-center justify-center"
                >
                  {/* FRONT FACE - No background, just image */}
                  <div className="backface-hidden absolute inset-0 flex items-center justify-center p-2">
                    <img
                      src={product.frontImage}
                      alt={product.name}
                      className="w-full h-full object-contain drop-shadow-[0_15px_20px_rgba(0,0,0,0.25)]"
                    />
                  </div>

                  {/* BACK FACE - No background, just image */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex items-center justify-center p-2">
                    <img
                      src={product.backImage}
                      alt={`${product.name} back`}
                      className="w-full h-full object-contain drop-shadow-[0_15px_20px_rgba(0,0,0,0.25)]"
                    />
                  </div>
                </motion.div>

                {/* Price / Label */}
                <div className="text-center mt-2">
                  <p className="text-[11px] font-bold uppercase tracking-tight truncate max-w-[140px] font-heading">
                    {product.name}
                  </p>
                  <p className="text-xs text-[#0066FF] font-extrabold">
                    Rs. {product.discountPrice.toLocaleString()}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Hover Hint */}
        <div className="flex justify-center items-center gap-2 text-xs text-black/50 mt-2">
          <RotateCw size={14} className="text-[#0066FF]" />
          Hover any product to see 360° Front / Back view
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl w-full mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-t border-black/10 pt-6">
        <div>
          <h3 className="font-extrabold text-lg font-heading">Custom Sportswear</h3>
          <p className="text-xs text-black/50">Gymnastics • Jerseys • Teamwear • Hoodies</p>
        </div>
        <a
          href="#products"
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#0066FF] transition-colors"
        >
          Shop the Collection <ArrowRight size={14} />
        </a>
      </div>
    </section>
  );
};

export default Hero;