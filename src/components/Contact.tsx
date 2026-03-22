import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 px-4 md:px-12 bg-black text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col gap-8 md:gap-12"
        >
          <div className="space-y-4 md:space-y-6 text-center lg:text-left">
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">
              Get In <br />
              <span className="text-brand-yellow">Touch</span>
            </h2>
            <p className="text-base md:text-lg text-white/60 font-medium max-w-md mx-auto lg:mx-0">
              Have questions about our premium snacks or want to place a bulk order? 
              We're here to help you experience the ultimate crunch.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8">
            <div className="flex items-start gap-4 p-5 md:p-6 bg-white/5 rounded-2xl border border-white/10">
              <div className="p-3 bg-brand-yellow rounded-lg text-black">
                <Mail className="h-5 w-5 md:h-6 md:w-6" />
              </div>
              <div>
                <h4 className="font-black uppercase tracking-widest text-[10px] mb-1 text-brand-yellow">Email Us</h4>
                <p className="font-bold text-xs md:text-sm">hello@snacksyoo.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 md:p-6 bg-white/5 rounded-2xl border border-white/10">
              <div className="p-3 bg-brand-yellow rounded-lg text-black">
                <Phone className="h-5 w-5 md:h-6 md:w-6" />
              </div>
              <div>
                <h4 className="font-black uppercase tracking-widest text-[10px] mb-1 text-brand-yellow">Call Us</h4>
                <p className="font-bold text-xs md:text-sm">+91 123 456 7890</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 md:p-6 bg-white/5 rounded-2xl border border-white/10 sm:col-span-2">
              <div className="p-3 bg-brand-yellow rounded-lg text-black">
                <MapPin className="h-5 w-5 md:h-6 md:w-6" />
              </div>
              <div>
                <h4 className="font-black uppercase tracking-widest text-[10px] mb-1 text-brand-yellow">Visit Us</h4>
                <p className="font-bold text-xs md:text-sm">123 Snack Street, Food City, India</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10"
        >
          <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-4">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="bg-white/5 border border-white/10 px-6 py-4 rounded-xl focus:outline-none focus:border-brand-yellow transition-colors font-bold"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-4">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="bg-white/5 border border-white/10 px-6 py-4 rounded-xl focus:outline-none focus:border-brand-yellow transition-colors font-bold"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-4">Message</label>
              <textarea 
                rows={4}
                placeholder="How can we help you?"
                className="bg-white/5 border border-white/10 px-6 py-4 rounded-xl focus:outline-none focus:border-brand-yellow transition-colors font-bold resize-none"
              ></textarea>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-brand-yellow text-black py-5 rounded-xl font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-2xl hover:bg-brand-yellow/90 transition-colors"
            >
              <Send className="h-5 w-5" />
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
