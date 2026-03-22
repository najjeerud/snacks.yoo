import { ShoppingCart, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface HeaderProps {
  onOpenCart: () => void;
  cartCount: number;
}

export default function Header({ onOpenCart, cartCount }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Products', href: '#products' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-md py-3 md:py-4 px-4 md:px-12 flex items-center justify-between border-b border-white/5">
      <div className="flex items-center gap-3">
        <img src="https://i.ibb.co/nNSkWHpf/snacks-yoo.jpg" alt="snacks.yoo Logo" className="h-10 w-10 md:h-12 md:w-12 rounded-full border-2 border-brand-yellow" />
        <div className="flex flex-col leading-none">
          <span className="text-lg md:text-xl font-black text-white tracking-tighter uppercase">snacks.yoo</span>
          <span className="text-[8px] md:text-[10px] font-bold text-white/60 tracking-[0.2em] uppercase">Premium Snacks</span>
        </div>
      </div>
      
      <nav className="hidden lg:flex items-center gap-10">
        {navLinks.map((link) => (
          <a 
            key={link.name}
            href={link.href} 
            className="text-sm font-black text-white hover:text-brand-yellow transition-colors uppercase tracking-widest"
          >
            {link.name}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-4 md:gap-6">
        <button 
          onClick={onOpenCart}
          className="p-2 text-white hover:text-brand-yellow transition-colors relative"
        >
          <ShoppingCart className="h-6 w-6" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-brand-yellow text-black text-[10px] font-black h-5 w-5 rounded-full flex items-center justify-center border-2 border-black">
              {cartCount}
            </span>
          )}
        </button>
        
        <motion.a
          href="#products"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-brand-yellow text-black px-6 md:px-8 py-2.5 md:py-3 rounded-md font-black text-xs md:text-sm shadow-xl hover:bg-brand-yellow/90 transition-colors hidden sm:block uppercase tracking-widest"
        >
          Order Now
        </motion.a>

        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-2 text-white hover:text-brand-yellow transition-colors"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/5 lg:hidden py-8 px-4"
          >
            <nav className="flex flex-col items-center gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-black text-white hover:text-brand-yellow transition-colors uppercase tracking-widest"
                >
                  {link.name}
                </a>
              ))}
              <motion.a
                href="#products"
                onClick={() => setIsMenuOpen(false)}
                whileTap={{ scale: 0.95 }}
                className="w-full max-w-xs bg-brand-yellow text-black py-4 rounded-md font-black text-center uppercase tracking-widest mt-4"
              >
                Order Now
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
