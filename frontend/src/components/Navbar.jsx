// src/components/Navbar.jsx

import { useState } from "react";
import { Menu, X, ShoppingBag, Search, User } from "lucide-react";
import { motion } from "framer-motion";

const Navbar = ({ onCustomizerClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Categories client requirement ke hisaab se
  const navLinks = ["Home", "Gymnastics", "Jerseys", "Teamwear", "Customizer"];

  return (
    <>
      {/* Announcement Bar - Royal Blue */}
      <div className="bg-[#0066FF] text-white text-center py-2 text-xs sm:text-sm font-semibold tracking-wide">
        🚚 WORLDWIDE SHIPPING — CUSTOM SPORTSWEAR MANUFACTURER & EXPORTER
      </div>

      {/* Navbar - Black with Silver/Blue accents */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo - Image from public folder */}
            <a href="/" className="flex items-center gap-2">
              <img
                src="/logo.png" // <-- Agar naam different hai to yahan change karo
                alt="Rameen Impex"
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </a>

            {/* Desktop Links */}
            <ul className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm font-semibold text-white/80 hover:text-[#0066FF] transition-colors duration-300 uppercase tracking-wider"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>

            {/* Icons */}
            <div className="flex items-center gap-4 sm:gap-5">
              <button className="text-white/80 hover:text-[#0066FF] transition-colors">
                <Search size={22} />
              </button>
              <button className="text-white/80 hover:text-[#0066FF] transition-colors hidden sm:block">
                <User size={22} />
              </button>
              <button className="relative text-white/80 hover:text-[#0066FF] transition-colors">
                <ShoppingBag size={22} />
                <span className="absolute -top-1.5 -right-1.5 bg-[#0066FF] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  2
                </span>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden text-white hover:text-[#0066FF] transition-colors"
              >
                {isOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-black border-t border-white/10"
          >
            <ul className="flex flex-col py-4 px-6 gap-4">
              {navLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    onClick={(e) => {
                      if (link === "Customizer") {
                        e.preventDefault();
                        onCustomizerClick && onCustomizerClick();
                      }
                    }}
                    className="text-sm font-semibold text-white/80 hover:text-[#0066FF] transition-colors duration-300 uppercase tracking-wider"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </motion.nav>
    </>
  );
};

export default Navbar;
