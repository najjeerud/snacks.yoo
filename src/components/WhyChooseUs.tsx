import { Leaf, Heart, Tag, Package, Truck } from 'lucide-react';
import { motion } from 'motion/react';

const reasons = [
  { icon: Leaf, title: "Fresh & Quality Ingredients", description: "We use only the finest ingredients sourced directly from farmers." },
  { icon: Heart, title: "Amazing Taste", description: "Our secret recipes ensure every bite is a burst of flavor." },
  { icon: Tag, title: "Affordable Price", description: "Premium quality snacks at prices that won't break the bank." },
  { icon: Package, title: "Safe Packaging", description: "Hygienically packed to keep your snacks fresh and crunchy." },
  { icon: Truck, title: "Fast Delivery", description: "Get your favorite snacks delivered to your doorstep in no time." },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 px-4 md:px-12 bg-white text-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-6 md:gap-8 mb-12 md:mb-20">
          <div className="space-y-3 md:space-y-4 text-center md:text-left">
            <h4 className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-black/40">Our Philosophy</h4>
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-none">
              Why Choose <br />
              <span className="text-brand-yellow">snacks.yoo</span>
            </h2>
          </div>
          <p className="text-sm md:text-lg text-black/60 font-medium max-w-sm text-center md:text-right">
            We don't just make snacks; we engineer the perfect crunch using premium, natural ingredients.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center gap-4 md:gap-6 p-6 md:p-8 bg-black text-white rounded-2xl md:rounded-3xl hover:bg-brand-yellow hover:text-black transition-all duration-300 border border-black/5 group"
            >
              <div className="p-3 md:p-4 bg-brand-yellow group-hover:bg-black rounded-xl md:rounded-2xl shadow-lg transition-colors">
                <reason.icon className="h-6 w-6 md:h-10 md:w-10 text-black group-hover:text-brand-yellow transition-colors" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight mb-2 md:mb-3">{reason.title}</h3>
                <p className="text-xs md:text-sm font-medium opacity-75 leading-relaxed">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
