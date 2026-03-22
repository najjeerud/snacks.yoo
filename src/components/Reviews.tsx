import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';

const reviews = [
  { name: "Rahul S.", rating: 5, text: "The Thakra snacks are incredibly crunchy and flavorful. I can't stop eating them!" },
  { name: "Anjali M.", rating: 5, text: "I love the sugar-free chocolate. It's the perfect guilt-free treat for my sweet tooth." },
  { name: "Vikram K.", rating: 4, text: "Fast delivery and great packaging. The snacks arrived fresh and crispy. Highly recommend!" },
  { name: "Priya D.", rating: 5, text: "Best snacks I've ever had. The quality and taste are top-notch. Snaks.yoo is my go-to!" },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-16 md:py-24 px-4 md:px-12 bg-white text-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-6 md:gap-8 mb-12 md:mb-20">
          <div className="space-y-3 md:space-y-4 text-center md:text-left">
            <h4 className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-black/40">Testimonials</h4>
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-none">
              The <span className="text-brand-yellow">Crunch</span> <br />
              Community
            </h2>
          </div>
          <p className="text-sm md:text-lg text-black/60 font-medium max-w-sm text-center md:text-right">
            Join thousands of happy snackers who have experienced the ultimate crunch.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-black text-white p-6 md:p-8 rounded-2xl md:rounded-3xl hover:bg-brand-yellow hover:text-black transition-all duration-300 flex flex-col items-center text-center gap-4 md:gap-6 group"
            >
              <div className="p-3 bg-brand-yellow group-hover:bg-black rounded-full shadow-lg transition-colors">
                <Quote className="h-4 w-4 md:h-6 md:w-6 text-black group-hover:text-brand-yellow transition-colors" />
              </div>
              <div className="flex text-brand-yellow group-hover:text-black transition-colors">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 md:h-4 md:w-4 fill-current" />
                ))}
              </div>
              <p className="text-xs md:text-sm font-medium italic opacity-75 leading-relaxed">"{review.text}"</p>
              <h4 className="text-base md:text-lg font-black uppercase tracking-tight">{review.name}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
