// src/components/Footer.jsx

import { useState } from "react";
import {    MessageCircle, Mail, MapPin, ArrowRight, Send, Camera } from "lucide-react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-[#050505] text-white border-t border-white/10 font-sans">
      
      {/* 1. NEWSLETTER BAR */}
      <div className="border-b border-white/10 bg-gradient-to-r from-[#0a0a0a] via-[#0d1424] to-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8">
          <div className="text-center lg:text-left w-full lg:w-auto">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#0066FF] font-heading">
              Stay in the game
            </span>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-black mt-1 font-heading leading-tight">
              JOIN THE RAMEEN IMPEX TEAM
            </h3>
            <p className="text-white/50 text-xs sm:text-sm mt-2 max-w-md mx-auto lg:mx-0">
              Get early access to new collections, teamwear drops & custom bulk order offers.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="w-full max-w-md flex flex-col sm:flex-row items-stretch sm:items-center bg-white/5 border border-white/15 rounded-2xl sm:rounded-full p-1.5 focus-within:border-[#0066FF] transition-colors gap-1.5 sm:gap-0"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address..."
              className="flex-1 bg-transparent px-4 py-2.5 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none min-w-0"
            />
            <button
              type="submit"
              className="bg-[#0066FF] hover:bg-blue-500 text-white font-bold text-[11px] sm:text-xs uppercase tracking-wider px-5 py-3 rounded-xl sm:rounded-full flex items-center justify-center gap-2 transition-colors shrink-0"
            >
              {subscribed ? "Done ✓" : "Subscribe"} <Send size={13} />
            </button>
          </form>
        </div>
      </div>

      {/* 2. MAIN FOOTER CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
        
        {/* Brand Column */}
        <div className="space-y-4 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Rameen Impex"
              className="h-10 sm:h-12 w-auto object-contain"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
            <div>
              <h4 className="text-base sm:text-lg font-black tracking-tight leading-none font-heading">
                RAMEEN <span className="text-[#0066FF]">IMPEX</span>
              </h4>
              <p className="text-[9px] sm:text-[10px] tracking-[0.16em] uppercase text-white/50 mt-1">
                Clothing Manufacturer & Exporter
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-white/60 leading-relaxed max-w-sm">
            🌍 Custom Sportswear Manufacturer — Hoodies, Jerseys, Teamwear & Gymnastics wear.
            Worldwide shipping with 100% premium quality & low MOQ.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-2.5 sm:gap-3 pt-1 sm:pt-2">
            <a
              href="https://instagram.com/rameen_impex1"
              target="_blank"
              rel="noreferrer"
              title="Instagram @rameen_impex1"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#0066FF] hover:border-[#0066FF] transition-all"
            >
              <Camera size={16} />
            </a>
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noreferrer"
              title="WhatsApp"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#0066FF] hover:border-[#0066FF] transition-all"
            >
              <MessageCircle size={16} />
            </a>
            <a
              href="https://  .com/in/rameen-impex1"
              target="_blank"
              rel="noreferrer"
              title="  "
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#0066FF] hover:border-[#0066FF] transition-all"
            >
        
            </a>
            <a
              href="mailto:info@rameenimpex.com"
              title="Email"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#0066FF] hover:border-[#0066FF] transition-all"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        {/* Shop Links */}
        <div>
          <h5 className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#0066FF] mb-3 sm:mb-4 font-heading">
            Shop Collections
          </h5>
          <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-white/70">
            {["Gymnastics Leotards", "Custom Jerseys", "Teamwear Kits", "Hoodies & Jackets", "Training Wear", "New Arrivals"].map((item) => (
              <li key={item}>
                <a href="#" className="hover:text-[#0066FF] transition-colors inline-flex items-center gap-1 group">
                  <span className="w-0 group-hover:w-3 h-[1px] bg-[#0066FF] transition-all" />
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Custom / Company Links */}
        <div>
          <h5 className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#0066FF] mb-3 sm:mb-4 font-heading">
            Custom & Support
          </h5>
          <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-white/70">
            {[
              "Build Your Own Kit",
              "Bulk / Team Orders",
              "Size Guide",
              "Fabric & Material Guide",
              "Shipping & Delivery",
              "Track Your Order",
            ].map((item) => (
              <li key={item}>
                <a href="#" className="hover:text-[#0066FF] transition-colors inline-flex items-center gap-1 group">
                  <span className="w-0 group-hover:w-3 h-[1px] bg-[#0066FF] transition-all" />
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h5 className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#0066FF] mb-3 sm:mb-4 font-heading">
            Get In Touch
          </h5>
          <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-white/70">
            <li className="flex items-start gap-2.5 sm:gap-3">
              <MessageCircle size={16} className="text-[#0066FF] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">DM for Orders</p>
                <p className="text-[11px] sm:text-xs text-white/50">@rameen_impex1 (Instagram / WhatsApp)</p>
              </div>
            </li>
            <li className="flex items-start gap-2.5 sm:gap-3">
              <Mail size={16} className="text-[#0066FF] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Email Us</p>
                <p className="text-[11px] sm:text-xs text-white/50 break-all">info@rameenimpex.com</p>
              </div>
            </li>
            <li className="flex items-start gap-2.5 sm:gap-3">
              <MapPin size={16} className="text-[#0066FF] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Global Export</p>
                <p className="text-[11px] sm:text-xs text-white/50">Manufacturer & Exporter — Worldwide Shipping</p>
              </div>
            </li>
          </ul>

          <a
            href="#customizer"
            className="mt-5 sm:mt-6 inline-flex items-center justify-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-white text-black px-4 sm:px-5 py-2.5 sm:py-3 rounded-full hover:bg-[#0066FF] hover:text-white transition-colors w-full sm:w-auto"
          >
            Start Custom Order <ArrowRight size={13} />
          </a>
        </div>
      </div>

      {/* 3. BOTTOM COPYRIGHT BAR */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-[10px] sm:text-xs text-white/40 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} <span className="text-white font-semibold">Rameen Impex</span>. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Low MOQ Orders</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;