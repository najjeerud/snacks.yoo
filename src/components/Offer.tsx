import { motion } from 'motion/react';

export default function Offer() {
  return (
    <section className="py-16 md:py-24 px-4 md:px-12 bg-brand-yellow text-black overflow-hidden relative">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-8 md:gap-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl space-y-6 md:space-y-8"
        >
          <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-none">
            Get <span className="text-white">20% OFF</span> <br />
            on your first order!
          </h2>
          <p className="text-sm md:text-lg font-bold uppercase tracking-widest opacity-60">
            Don't miss out on this limited-time offer. Grab your favorite snacks today and save big!
          </p>
          
          <motion.a
            href="#products"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-black text-white px-10 md:px-16 py-4 md:py-6 rounded-xl md:rounded-2xl text-lg md:text-2xl font-black uppercase tracking-widest shadow-2xl hover:bg-white hover:text-black transition-colors"
          >
            Order Now
          </motion.a>
        </motion.div>
      </div>
      
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-white rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
    </section>
  );
}
