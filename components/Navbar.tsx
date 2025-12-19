
import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import Logo from './Logo';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-2 shadow-md' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Logo className="h-10 md:h-12 w-auto" />
        </div>

        <div className="hidden md:flex items-center gap-8 font-medium">
          <a href="#about" className={`${isScrolled ? 'text-slate-600' : 'text-slate-900'} hover:text-red-600 transition-colors`}>About</a>
          <a href="#services" className={`${isScrolled ? 'text-slate-600' : 'text-slate-900'} hover:text-red-600 transition-colors`}>Services</a>
          <a href="#pricing" className={`${isScrolled ? 'text-slate-600' : 'text-slate-900'} hover:text-red-600 transition-colors`}>Pricing</a>
          <a href="tel:0894944898" className="bg-[#f53333] text-white px-6 py-2 rounded-full hover:bg-red-700 transition-all flex items-center gap-2 shadow-lg shadow-red-600/20">
            <Phone className="w-4 h-4" /> 089 494 4898
          </a>
        </div>

        <button 
          className="md:hidden p-2 text-slate-900" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glass shadow-xl p-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-semibold border-b pb-2">About</a>
          <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-semibold border-b pb-2">Services</a>
          <a href="#pricing" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-semibold border-b pb-2">Pricing</a>
          <a href="tel:0894944898" className="bg-[#f53333] text-white px-6 py-3 rounded-xl text-center font-bold">Call Now</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
