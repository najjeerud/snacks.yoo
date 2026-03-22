import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-16 md:py-20 px-4 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16">
        <div className="flex flex-col items-center text-center md:items-start md:text-left gap-6 md:gap-8">
          <div className="flex items-center gap-3">
            <img src="https://i.ibb.co/nNSkWHpf/snacks-yoo.jpg" alt="snacks.yoo Logo" className="h-10 w-10 md:h-12 md:w-12 rounded-full border-2 border-brand-yellow" />
            <span className="text-xl md:text-2xl font-black uppercase tracking-tighter">snacks.yoo</span>
          </div>
          <p className="text-xs md:text-sm font-medium text-white/60 leading-relaxed max-w-xs">
            snacks.yoo is dedicated to bringing happiness through every bite with premium, crunchy, and delicious snacks. 
            Crafted with love and the finest ingredients.
          </p>
          <div className="flex items-center gap-4">
            {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
              <motion.a 
                key={i}
                href="#" 
                whileHover={{ scale: 1.1, color: '#FFD700' }} 
                className="p-3 bg-white/5 rounded-full transition-all"
              >
                <Icon className="h-5 w-5" />
              </motion.a>
            ))}
          </div>
        </div>
        
        <div className="flex flex-col items-center text-center md:items-start md:text-left gap-8">
          <h3 className="text-sm font-black uppercase tracking-[0.2em] text-brand-yellow">Quick Links</h3>
          <ul className="flex flex-col items-center text-center md:items-start md:text-left gap-4 text-sm font-bold text-white/60">
            <li><a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Home</a></li>
            <li><a href="#products" className="hover:text-white transition-colors uppercase tracking-widest">Menu</a></li>
            <li><a href="#about" className="hover:text-white transition-colors uppercase tracking-widest">About Us</a></li>
            <li><a href="#reviews" className="hover:text-white transition-colors uppercase tracking-widest">Reviews</a></li>
          </ul>
        </div>
        
        <div className="flex flex-col items-center text-center md:items-start md:text-left gap-8">
          <h3 className="text-sm font-black uppercase tracking-[0.2em] text-brand-yellow">Contact Us</h3>
          <ul className="flex flex-col items-center text-center md:items-start md:text-left gap-4 text-sm font-bold text-white/60">
            <li className="uppercase tracking-widest">hello@snaksyoo.com</li>
            <li className="uppercase tracking-widest">+91 123 456 7890</li>
            <li className="uppercase tracking-widest">123 Snack Street, Food City, India</li>
          </ul>
        </div>
        
        <div className="flex flex-col items-center text-center md:items-start md:text-left gap-8">
          <h3 className="text-sm font-black uppercase tracking-[0.2em] text-brand-yellow">Legal</h3>
          <ul className="flex flex-col items-center text-center md:items-start md:text-left gap-4 text-sm font-bold text-white/60">
            <li><a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Refund Policy</a></li>
          </ul>
        </div>
      </div>
      
      <div className="mt-16 md:mt-20 pt-10 border-t border-white/5 text-center text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-white/30">
        &copy; {new Date().getFullYear()} snacks.yoo. All rights reserved.
      </div>
    </footer>
  );
}
