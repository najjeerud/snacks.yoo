import { Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[60vh] md:min-h-[70vh] flex items-center overflow-hidden px-4 md:px-12 pt-4 md:pt-6 pb-12 md:pb-16 bg-black">
      {/* Background Overlay (No Image) */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-black via-zinc-900 to-black"></div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left relative pt-10 md:pt-0"
        >
          {/* Decorative Label */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-center lg:justify-start gap-3 mb-6"
          >
            <span className="w-8 h-[1px] bg-brand-yellow"></span>
            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-brand-yellow">
              Est. 2024 • Premium Quality
            </span>
          </motion.div>

          <h1 className="text-6xl md:text-[120px] font-black text-white leading-[0.82] mb-8 uppercase tracking-tighter">
            SNACKS.<br />
            <span className="text-brand-yellow italic relative inline-block">
              YOO
              <motion.span 
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1, delay: 0.8 }}
                className="absolute -bottom-2 left-0 h-2 bg-white/5 -z-10"
              ></motion.span>
            </span>
          </h1>
          
          <p className="text-base md:text-lg text-white/60 max-w-md mx-auto lg:mx-0 mb-10 leading-relaxed font-medium border-l-2 border-brand-yellow/20 pl-6 text-left">
            We're redefining the crunch. Handcrafted, artisanal snacks 
            delivered fresh from our kitchen to your doorstep. 
            No compromises, just pure, unadulterated flavor.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center lg:items-start gap-8">
            <motion.a
              href="#products"
              whileHover={{ scale: 1.05, backgroundColor: '#fff', color: '#000' }}
              whileTap={{ scale: 0.95 }}
              className="bg-brand-yellow text-black px-12 py-5 rounded-none font-black text-lg shadow-[8px_8px_0px_rgba(255,255,255,0.1)] hover:shadow-none transition-all uppercase tracking-widest w-full sm:w-auto text-center"
            >
              Shop Now
            </motion.a>
            
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-black bg-zinc-800 flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="User" className="w-full h-full object-cover opacity-80" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col items-start">
                <div className="flex text-brand-yellow">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-current" />
                  ))}
                </div>
                <span className="text-white/50 text-[10px] font-black uppercase tracking-widest mt-1">10k+ Happy Snackers</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block h-[600px]"
        >
          {/* Main Large Image */}
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 2, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] z-20"
          >
            <img 
              src="https://i.ibb.co/3yz83hmD/snacks6.jpg" 
              alt="Premium Snack"
              className="w-full rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.5)] border-4 border-white/10"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Floating Secondary Images */}
          <motion.div
            animate={{ y: [0, 25, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute top-0 right-0 w-[220px] z-10"
          >
            <img 
              src="https://i.ibb.co/jvTfFZ12/snacks5.jpg" 
              alt="Dark Chocolate"
              className="w-full rounded-[2.5rem] shadow-2xl border-2 border-white/10 opacity-80"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <motion.div
            animate={{ y: [0, -30, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-0 left-0 w-[200px] z-30"
          >
            <img 
              src="https://i.ibb.co/xKkxsm14/snacks3.jpg" 
              alt="Thakra Cookies"
              className="w-full rounded-[2rem] shadow-2xl border-2 border-white/10"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <motion.div
            animate={{ x: [0, 15, 0], y: [0, 15, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
            className="absolute top-20 left-10 w-[150px] z-0 opacity-40 blur-[2px]"
          >
            <img 
              src="https://i.ibb.co/kVmQpkvs/snacks2.jpg" 
              alt="Snack Pack"
              className="w-full rounded-2xl shadow-xl border border-white/5"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Decorative Elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-yellow/5 rounded-full blur-[100px] -z-10"></div>
        </motion.div>
      </div>
    </section>
  );
}
