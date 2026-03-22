import { ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';

const products: Product[] = [
  { id: 1, name: "Chocolate cookies", price: 99, displayPrice: "₹99", tag: "Bestseller", img: "https://i.ibb.co/3yz83hmD/snacks6.jpg", fallback: "https://picsum.photos/seed/cookie1/800/800" },
  { id: 2, name: "Pack of 2 Dark Chocolate", price: 149, displayPrice: "₹149", tag: "Trending", img: "https://i.ibb.co/jvTfFZ12/snacks5.jpg", fallback: "https://picsum.photos/seed/cookie2/800/800" },
  { id: 3, name: "Thakra Cookies", price: 189, displayPrice: "₹189", tag: "Value Pack", img: "https://i.ibb.co/xKkxsm14/snacks3.jpg", fallback: "https://picsum.photos/seed/cookie3/800/800" },
  { id: 4, name: "Pack of 2 Thakra Cookies", price: 279, displayPrice: "₹279", tag: "Value Pack", img: "https://i.ibb.co/kVmQpkvs/snacks2.jpg", fallback: "https://picsum.photos/seed/cookie4/800/800" },
  { id: 5, name: "Pack of 3 Thakra Cookies", price: 269, displayPrice: "₹269", tag: "Best Value", img: "https://i.ibb.co/DHFBw6ns/snacks-1.jpg", fallback: "https://picsum.photos/seed/cookie5/800/800" },
  { id: 6, name: "Pack of 3 Dark Chocolate", price: 399, displayPrice: "₹399", tag: "Best Value", img: "https://i.ibb.co/4w5d4zPy/snacks4.jpg", fallback: "https://picsum.photos/seed/cookie6/800/800" },
];

interface ProductsProps {
  onAddToCart: (product: Product) => void;
}

export default function Products({ onAddToCart }: ProductsProps) {
  return (
    <section id="products" className="py-16 md:py-24 px-4 md:px-12 bg-[#0a0a0a] text-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-6 md:gap-8 mb-12 md:mb-20">
          <div className="space-y-3 md:space-y-4 text-center md:text-left">
            <h4 className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-brand-yellow">The Collection</h4>
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-none">
              Signature <br />
              <span className="text-white/40">Selections</span>
            </h2>
          </div>
          <p className="text-sm md:text-lg text-white/60 font-medium max-w-sm text-center md:text-right">
            Explore our curated range of premium snacks, handcrafted for the ultimate crunch.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="group relative bg-white/5 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-white/10 hover:border-brand-yellow/50 transition-all duration-500 flex flex-col items-center text-center overflow-hidden"
            >
              <div className="absolute top-4 left-4 md:top-6 md:left-6 bg-brand-yellow text-black text-[8px] md:text-[10px] font-black px-3 md:px-4 py-1 md:py-1.5 rounded-full uppercase tracking-widest z-10 shadow-xl">
                {product.tag}
              </div>
              
              <div className="relative w-full aspect-square mb-6 md:mb-8 overflow-hidden rounded-xl md:rounded-2xl bg-white/5 group-hover:shadow-[0_0_50px_rgba(255,215,0,0.1)] transition-all duration-500">
                <img 
                  src={product.img} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = product.fallback;
                  }}
                />
              </div>
              
              <div className="space-y-1 md:space-y-2 mb-6 md:mb-8">
                <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight">{product.name}</h3>
                <p className="text-2xl md:text-3xl font-black text-brand-yellow">{product.displayPrice}</p>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onAddToCart(product)}
                className="w-full bg-white text-black py-4 md:py-5 rounded-xl font-black uppercase tracking-[0.2em] text-sm md:text-base flex items-center justify-center gap-3 shadow-2xl hover:bg-brand-yellow transition-colors"
              >
                <ShoppingCart className="h-4 w-4 md:h-5 md:w-5" />
                Add to Cart
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
