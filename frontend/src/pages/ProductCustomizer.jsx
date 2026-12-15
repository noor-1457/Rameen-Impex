// src/pages/ProductCustomizer.jsx

import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, Check, ShoppingBag, RotateCcw, ShieldCheck, Truck } from "lucide-react";

const colorOptions = [
  { name: "Royal Blue", hex: "#0066FF" },
  { name: "Black", hex: "#111111" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Red", hex: "#E11D48" },
  { name: "Yellow", hex: "#FACC15" },
  { name: "Green", hex: "#16A34A" },
  { name: "Purple", hex: "#7C3AED" },
  { name: "Orange", hex: "#F97316" },
];

const trimOptions = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Black", hex: "#111111" },
  { name: "Silver", hex: "#C0C0C0" },
  { name: "Blue", hex: "#0066FF" },
  { name: "Gold", hex: "#EAB308" },
];

const styles = ["Compression Fit", "Regular Fit", "Oversized"];
const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

const ProductCustomizer = () => {
  const [baseColor, setBaseColor] = useState("#E11D48");
  const [trimColor, setTrimColor] = useState("#EAB308");
  const [selectedStyle, setSelectedStyle] = useState("Regular Fit");
  const [selectedSize, setSelectedSize] = useState("L");
  const [playerName, setPlayerName] = useState("RAMEEN");
  const [playerNumber, setPlayerNumber] = useState("1");
  const [logoPreview, setLogoPreview] = useState(null);
  const [logoName, setLogoName] = useState("");
  const [added, setAdded] = useState(false);

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogoName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => setLogoPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleReset = () => {
    setBaseColor("#0066FF");
    setTrimColor("#FFFFFF");
    setSelectedStyle("Regular Fit");
    setSelectedSize("L");
    setPlayerName("");
    setPlayerNumber("");
    setLogoPreview(null);
    setLogoName("");
  };

  const handleAddToCart = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 sm:pt-28 pb-16 sm:pb-20 px-3 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8 sm:mb-10 text-center lg:text-left">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#0066FF] font-heading">
            Rameen Impex • 3D Customizer
          </span>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black mt-2 font-heading leading-tight">
            BUILD YOUR <span className="text-[#0066FF]">OWN KIT</span>
          </h1>
          <p className="text-white/50 text-xs sm:text-sm lg:text-base mt-2 max-w-2xl mx-auto lg:mx-0">
            Choose your colors, upload your team logo, add player name & number — see it live before ordering.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-14 items-start">

          {/* LEFT: LIVE PREVIEW */}
          <div className="w-full lg:sticky lg:top-24 bg-[#0d0d0d] border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 flex flex-col items-center relative overflow-hidden">
            
            <div
              className="absolute -top-20 -left-20 w-48 sm:w-64 h-48 sm:h-64 rounded-full blur-[80px] sm:blur-[100px] opacity-20 pointer-events-none transition-colors duration-500"
              style={{ backgroundColor: baseColor }}
            />

            {/* Preview Canvas - Responsive Aspect */}
            <div className="relative w-full max-w-[280px] sm:max-w-sm aspect-[3/4] flex items-center justify-center overflow-hidden rounded-xl sm:rounded-2xl bg-[#151515]">
              
              {/* PRODUCT IMAGE */}
              <img
                src="/images/product-1-front.png"
                alt="Custom Kit Preview"
                onError={(e) => {
                  e.target.src = "/images/product-2-front.png";
                }}
                className="w-full h-full object-contain transition-all duration-500 relative z-10"
                style={{
                  filter: `grayscale(100%) brightness(0.95) drop-shadow(0 20px 25px rgba(0,0,0,0.7))`,
                }}
              />

              {/* Color Overlay */}
              <div
                className="absolute inset-0 z-20 pointer-events-none transition-colors duration-500"
                style={{
                  backgroundColor: baseColor,
                  mixBlendMode: "color",
                  opacity: 0.85,
                  WebkitMaskImage:
                    "radial-gradient(ellipse 38% 52% at 50% 48%, black 60%, transparent 85%)",
                  maskImage:
                    "radial-gradient(ellipse 38% 52% at 50% 48%, black 60%, transparent 85%)",
                }}
              />

              {/* Trim Accent */}
              <div
                className="absolute top-[14.5%] left-1/2 -translate-x-1/2 w-[26%] h-[2px] sm:h-1 rounded-full z-30 transition-colors duration-500 opacity-90"
                style={{ backgroundColor: trimColor }}
              />

              {/* LOGO - Left Chest (responsive %) */}
              {logoPreview && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute top-[26%] left-[32%] -translate-x-1/2 w-[14%] aspect-square z-30 pointer-events-none flex items-center justify-center"
                >
                  <img
                    src={logoPreview}
                    alt="Team Logo"
                    className="w-full h-full object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]"
                  />
                </motion.div>
              )}

              {/* PLAYER NAME & NUMBER - Responsive Center Stomach */}
              {(playerName || playerNumber) && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-30 pointer-events-none flex flex-col items-center justify-center w-[70%]"
                >
                  {playerName && (
                    <p
                      className="font-black uppercase tracking-widest text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.95)] leading-tight truncate max-w-full"
                      style={{ fontSize: "clamp(8px, 2.8vw, 14px)" }}
                    >
                      {playerName}
                    </p>
                  )}
                  {playerNumber && (
                    <p
                      className="font-black text-white drop-shadow-[0_2px_5px_rgba(0,0,0,0.95)] leading-none mt-0.5"
                      style={{ fontSize: "clamp(18px, 7vw, 36px)" }}
                    >
                      {playerNumber}
                    </p>
                  )}
                </motion.div>
              )}
            </div>

            {/* Summary */}
            <div className="w-full mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-white/10 flex flex-wrap justify-between items-center gap-2 sm:gap-3 text-[10px] sm:text-xs">
              <span className="flex items-center gap-1.5 text-white/70">
                <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border border-white/40" style={{ backgroundColor: baseColor }} />
                Base Color
              </span>
              <span className="flex items-center gap-1.5 text-white/70">
                <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border border-white/40" style={{ backgroundColor: trimColor }} />
                Trim Color
              </span>
              <span className="text-white/70">Style: <strong className="text-white">{selectedStyle}</strong></span>
              <span className="text-white/70">Size: <strong className="text-white">{selectedSize}</strong></span>
            </div>
          </div>

          {/* RIGHT: CONTROLS */}
          <div className="w-full bg-[#0d0d0d] border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8">
            
            {/* 1. Main Color */}
            <div>
              <label className="block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#0066FF] mb-2.5 sm:mb-3 font-heading">
                1. Select Main Color
              </label>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {colorOptions.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setBaseColor(c.hex)}
                    title={c.name}
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 transition-all flex items-center justify-center ${
                      baseColor === c.hex ? "border-white scale-110 shadow-lg" : "border-white/20 hover:border-white/60"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  >
                    {baseColor === c.hex && (
                      <Check size={14} className={c.name === "White" || c.name === "Yellow" ? "text-black" : "text-white"} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Trim Color */}
            <div>
              <label className="block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#0066FF] mb-2.5 sm:mb-3 font-heading">
                2. Accent / Trim Color
              </label>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {trimOptions.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setTrimColor(c.hex)}
                    title={c.name}
                    className={`w-7 h-7 sm:w-9 sm:h-9 rounded-full border-2 transition-all flex items-center justify-center ${
                      trimColor === c.hex ? "border-white scale-110" : "border-white/20 hover:border-white/60"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  >
                    {trimColor === c.hex && (
                      <Check size={12} className={c.name === "White" || c.name === "Silver" ? "text-black" : "text-white"} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Fit Style */}
            <div>
              <label className="block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#0066FF] mb-2.5 sm:mb-3 font-heading">
                3. Fit Style
              </label>
              <div className="grid grid-cols-1 xs:grid-cols-3 sm:grid-cols-3 gap-2 sm:gap-3">
                {styles.map((st) => (
                  <button
                    key={st}
                    onClick={() => setSelectedStyle(st)}
                    className={`py-2.5 sm:py-3 px-2 rounded-xl text-[11px] sm:text-xs font-bold border transition-all ${
                      selectedStyle === st
                        ? "bg-[#0066FF] border-[#0066FF] text-white"
                        : "bg-white/5 border-white/10 text-white/70 hover:border-white/30"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Upload Logo */}
            <div>
              <label className="block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#0066FF] mb-2.5 sm:mb-3 font-heading">
                4. Upload Team / Brand Logo
              </label>
              <label className="flex items-center justify-center gap-2 sm:gap-3 w-full py-3 sm:py-4 px-3 sm:px-4 rounded-xl border-2 border-dashed border-white/20 hover:border-[#0066FF] bg-white/5 cursor-pointer transition-colors">
                <Upload size={18} className="text-[#0066FF] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-white/80 truncate max-w-[200px] sm:max-w-[250px]">
                  {logoName ? `Uploaded: ${logoName}` : "Click to upload PNG / JPG logo"}
                </span>
                <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
              </label>
            </div>

            {/* 5. Player Name & Number */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#0066FF] mb-2 font-heading">
                  5. Player / Team Name
                </label>
                <input
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value.toUpperCase())}
                  placeholder="e.g. RAMEEN"
                  maxLength={12}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#0066FF]"
                />
              </div>
              <div>
                <label className="block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#0066FF] mb-2 font-heading">
                  Player Number
                </label>
                <input
                  type="text"
                  value={playerNumber}
                  onChange={(e) => setPlayerNumber(e.target.value.replace(/\D/g, "").slice(0, 2))}
                  placeholder="e.g. 07"
                  maxLength={2}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#0066FF]"
                />
              </div>
            </div>

            {/* 6. Size */}
            <div>
              <label className="block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#0066FF] mb-2.5 sm:mb-3 font-heading">
                6. Select Size
              </label>
              <div className="flex flex-wrap gap-2">
                {sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                      selectedSize === sz
                        ? "bg-white text-black border-white"
                        : "bg-white/5 border-white/15 text-white/70 hover:border-white/40"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-[#0066FF] hover:bg-blue-500 text-white font-black uppercase tracking-wider py-3.5 sm:py-4 rounded-full flex items-center justify-center gap-2 transition-colors shadow-lg shadow-[#0066FF]/30 text-xs sm:text-sm"
              >
                {added ? (
                  <>
                    <Check size={16} /> Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag size={16} /> Add Custom Kit to Cart
                  </>
                )}
              </button>
              <button
                onClick={handleReset}
                className="px-5 sm:px-6 py-3.5 sm:py-4 rounded-full border border-white/20 hover:bg-white/10 text-white/80 font-bold text-[11px] sm:text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <RotateCcw size={15} /> Reset
              </button>
            </div>

            {/* Trust */}
            <div className="flex flex-wrap justify-between gap-2 sm:gap-4 pt-1 sm:pt-2 text-[10px] sm:text-xs text-white/50">
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-[#0066FF]" /> 100% Premium Quality
              </span>
              <span className="flex items-center gap-1.5">
                <Truck size={14} className="text-[#0066FF]" /> Worldwide Shipping
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductCustomizer;