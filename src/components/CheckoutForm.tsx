import { X, ArrowLeft, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';

interface CheckoutFormProps {
  isOpen: boolean;
  onClose: () => void;
  onBack: () => void;
  onSubmit: (details: UserDetails) => void;
  amount: number;
}

export interface UserDetails {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
}

export default function CheckoutForm({ isOpen, onClose, onBack, onSubmit, amount }: CheckoutFormProps) {
  const [details, setDetails] = useState<UserDetails>({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(details);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-[110] backdrop-blur-sm"
          />
          
          {/* Form Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-brand-white z-[111] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-brand-red/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button onClick={onBack} className="p-2 hover:bg-brand-red/5 rounded-full transition-colors">
                  <ArrowLeft className="h-6 w-6" />
                </button>
                <h2 className="text-2xl font-serif font-bold">Checkout Details</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-brand-red/5 rounded-full transition-colors">
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex-grow overflow-y-auto p-6 space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold mb-1 opacity-70">Full Name</label>
                  <input
                    required
                    type="text"
                    name="name"
                    value={details.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full bg-brand-off-white border border-brand-red/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-red transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1 opacity-70">Email Address</label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={details.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full bg-brand-off-white border border-brand-red/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-red transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1 opacity-70">Phone Number</label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={details.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="w-full bg-brand-off-white border border-brand-red/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-red transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1 opacity-70">Shipping Address</label>
                  <textarea
                    required
                    name="address"
                    value={details.address}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Enter your full address"
                    className="w-full bg-brand-off-white border border-brand-red/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-red transition-colors resize-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold mb-1 opacity-70">City</label>
                    <input
                      required
                      type="text"
                      name="city"
                      value={details.city}
                      onChange={handleChange}
                      placeholder="City"
                      className="w-full bg-brand-off-white border border-brand-red/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-red transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1 opacity-70">Pincode</label>
                    <input
                      required
                      type="text"
                      name="pincode"
                      value={details.pincode}
                      onChange={handleChange}
                      placeholder="Pincode"
                      className="w-full bg-brand-off-white border border-brand-red/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-red transition-colors"
                    />
                  </div>
                </div>
              </div>
            </form>

            {/* Footer */}
            <div className="p-6 border-t border-brand-red/10 space-y-4 bg-brand-off-white">
              <div className="flex justify-between items-center text-xl font-serif font-bold">
                <span>Total Amount</span>
                <span className="text-brand-red">₹{amount}</span>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  const form = document.querySelector('form');
                  if (form?.checkValidity()) {
                    handleSubmit(e as any);
                  } else {
                    form?.reportValidity();
                  }
                }}
                className="w-full bg-brand-red text-brand-yellow py-4 rounded-2xl font-black text-xl shadow-xl hover:bg-brand-red-dark transition-colors flex items-center justify-center gap-3"
              >
                <CreditCard className="h-6 w-6" />
                Pay Now
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
