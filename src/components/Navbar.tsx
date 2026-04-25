import React, { useState, useEffect } from 'react';
import { ShoppingBag, ChevronDown, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['Home', 'About', 'Work', 'Pages', 'Blog'];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'backdrop-blur-md bg-black/40' : 'bg-transparent'}`}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-5 flex items-center justify-between">
        <a href="/" className="text-white text-2xl font-medium tracking-tight">Growaz<span className="text-[#ff8a4c]">.</span></a>
        <nav className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <a key={l} href="#" className="text-sm text-white/85 hover:text-white transition-colors flex items-center gap-1">
              {l}
              {l === 'Pages' && <ChevronDown className="w-3.5 h-3.5" />}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <button className="relative w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-white/40 transition-colors">
            <ShoppingBag className="w-4 h-4 text-white" />
            <span className="absolute -top-1 -right-1 bg-[#ff8a4c] text-[10px] rounded-full w-4 h-4 flex items-center justify-center text-white">0</span>
          </button>
          <a href="#contact" className="hidden sm:inline-flex bg-white text-black px-6 py-3 rounded-full text-sm font-medium hover:bg-white/90 transition-colors">Contact us</a>
          <button onClick={() => setOpen(!open)} className="lg:hidden text-white">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden bg-black/95 backdrop-blur-md border-t border-white/10">
          <div className="flex flex-col p-6 gap-4">
            {links.map((l) => (
              <a key={l} href="#" className="text-white/85 hover:text-white">{l}</a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
