import { Send } from 'lucide-react';
import { motion } from 'motion/react';

export default function Newsletter() {
  return (
    <section id="newsletter" className="py-16 md:py-24 px-4 md:px-12 bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-brand-yellow p-8 md:p-20 rounded-[2rem] md:rounded-[4rem] text-black text-center relative overflow-hidden"
        >
          <div className="relative z-10 max-w-2xl mx-auto space-y-6 md:space-y-8">
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-none">
              Join the <br />
              <span className="opacity-40">Crunch Club</span>
            </h2>
            <p className="text-sm md:text-lg font-bold uppercase tracking-widest opacity-60">
              Get exclusive offers, early access to new flavors, and snack tips delivered to your inbox.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-3 md:gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="flex-1 bg-black/5 border-2 border-black/10 rounded-xl md:rounded-2xl px-6 md:px-8 py-4 md:py-5 font-black uppercase tracking-widest text-xs md:text-sm focus:outline-none focus:border-black transition-colors placeholder:text-black/20"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-black text-white px-8 md:px-10 py-4 md:py-5 rounded-xl md:rounded-2xl font-black uppercase tracking-widest text-xs md:text-sm hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2"
              >
                <Send className="h-4 w-4 md:h-5 md:w-5" />
                Join Now
              </motion.button>
            </form>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 md:w-96 h-64 md:h-96 bg-black/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-64 md:w-96 h-64 md:h-96 bg-black/5 rounded-full blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}
