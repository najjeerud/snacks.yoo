import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 px-4 md:px-12 bg-brand-yellow text-black overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="relative z-10">
            <img 
              src="https://images.unsplash.com/photo-1559622214-f8a9850965bb?auto=format&fit=crop&q=80&w=800" 
              alt="Premium Cookies" 
              className="w-full max-w-[280px] md:max-w-md mx-auto rounded-full shadow-[0_0_100px_rgba(0,0,0,0.2)] group-hover:scale-105 transition-transform duration-700 border-4 md:border-8 border-black/5" 
            />
          </div>
          {/* Decorative Elements */}
          <div className="absolute -top-10 -left-10 w-24 h-24 md:w-40 md:h-40 bg-black/5 rounded-full blur-3xl -z-10"></div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 md:w-60 md:h-60 bg-black/10 rounded-full blur-3xl -z-10"></div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center lg:items-start lg:text-left gap-6 md:gap-10"
        >
          <div className="space-y-4">
            <h4 className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-black/40">Our Heritage</h4>
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
              Crafting The <br />
              <span className="text-white drop-shadow-sm">Perfect Crunch</span>
            </h2>
          </div>
          
          <div className="space-y-4 md:space-y-6 text-base md:text-xl font-bold text-black/70 leading-relaxed max-w-xl">
            <p>
              snacks.yoo was born from a simple obsession: to create the most satisfying, 
              high-quality snacks in the world. We don't just make snacks; we engineer 
              experiences that ignite your taste buds.
            </p>
            <p>
              Every batch is handcrafted using only the finest, sustainably sourced 
              ingredients. No fillers, no compromises—just pure, unadulterated flavor 
              and the ultimate crunch that defines our legacy.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 md:gap-8 pt-4">
            <div className="flex flex-col gap-1">
              <span className="text-3xl md:text-4xl font-black">100%</span>
              <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest opacity-40">Natural Ingredients</span>
            </div>
            <div className="w-px h-8 md:h-12 bg-black/10 hidden sm:block"></div>
            <div className="flex flex-col gap-1">
              <span className="text-3xl md:text-4xl font-black">24/7</span>
              <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest opacity-40">Freshly Baked</span>
            </div>
            <div className="w-px h-8 md:h-12 bg-black/10 hidden sm:block"></div>
            <div className="flex flex-col gap-1">
              <span className="text-3xl md:text-4xl font-black">50k+</span>
              <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest opacity-40">Happy Snakers</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
