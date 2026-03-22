import { Users, Leaf, Truck, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

const trustItems = [
  { icon: Users, text: "10,000+ Happy Customers" },
  { icon: Leaf, text: "Fresh Ingredients" },
  { icon: Truck, text: "Fast Delivery" },
  { icon: ShieldCheck, text: "No Artificial Flavors" },
];

export default function Trust() {
  return (
    <section className="bg-brand-yellow text-black py-12 md:py-16 px-4 md:px-12 border-y border-black/5">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
        {trustItems.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center gap-3 md:gap-4"
          >
            <div className="p-3 md:p-4 bg-black/5 rounded-xl md:rounded-2xl">
              <item.icon className="h-6 w-6 md:h-8 md:w-8" />
            </div>
            <span className="text-[10px] md:text-sm font-black uppercase tracking-[0.2em] opacity-80">{item.text}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
