import { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Trust from './components/Trust';
import Products from './components/Products';
import WhyChooseUs from './components/WhyChooseUs';
import Reviews from './components/Reviews';
import Offer from './components/Offer';
import About from './components/About';
import Newsletter from './components/Newsletter';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cart from './components/Cart';
import CheckoutForm, { UserDetails } from './components/CheckoutForm';
import { ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, Product } from './types';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Load cart from local storage
  useEffect(() => {
    const savedCart = localStorage.getItem('snacksyoo_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart', e);
      }
    }
  }, []);

  // Save cart to local storage
  useEffect(() => {
    localStorage.setItem('snacksyoo_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = useCallback((product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  }, []);

  const updateQuantity = useCallback((id: number, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  }, []);

  const removeFromCart = useCallback((id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  }, []);

  const handleStartCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const processPayment = async (details: UserDetails) => {
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    
    // Load Razorpay script
    const loadRazorpay = () => {
      return new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
      });
    };

    const res = await loadRazorpay();

    if (!res) {
      alert('Razorpay SDK failed to load. Are you online?');
      return;
    }

    const options = {
      key: process.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_your_key_id',
      amount: subtotal * 100, // Amount in paise
      currency: 'INR',
      name: 'snacks.yoo',
      description: 'Delicious Snacks Purchase',
      image: '/snacks.yoo.jpeg',
      handler: function (response: any) {
        alert(`Payment Successful! ID: ${response.razorpay_payment_id}. Thank you ${details.name}!`);
        setCartItems([]);
        setIsCheckoutOpen(false);
      },
      prefill: {
        name: details.name,
        email: details.email,
        contact: details.phone,
      },
      notes: {
        address: `${details.address}, ${details.city} - ${details.pincode}`,
      },
      theme: {
        color: '#FFD700',
      },
    };

    const paymentObject = new (window as any).Razorpay(options);
    paymentObject.open();
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-brand-white">
      <Header onOpenCart={() => setIsCartOpen(true)} cartCount={totalItems} />
      
      {/* Floating Cart Button */}
      <AnimatePresence>
        {totalItems > 0 && !isCartOpen && !isCheckoutOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsCartOpen(true)}
            className="fixed bottom-8 right-8 z-[90] bg-brand-red text-brand-yellow p-4 rounded-full shadow-2xl flex items-center justify-center gap-2 group"
          >
            <ShoppingBag className="h-8 w-8" />
            <span className="bg-brand-yellow text-brand-red text-xs font-black h-6 w-6 rounded-full flex items-center justify-center border-2 border-brand-red">
              {totalItems}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={handleStartCheckout}
      />

      <CheckoutForm
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onBack={() => {
          setIsCheckoutOpen(false);
          setIsCartOpen(true);
        }}
        onSubmit={processPayment}
        amount={subtotal}
      />

      <main className="flex-grow">
        <Hero />
        <Trust />
        <Products onAddToCart={addToCart} />
        <WhyChooseUs />
        <Reviews />
        <Offer />
        <About />
        <Contact />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
