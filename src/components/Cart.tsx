import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
  onCheckout: () => void;
}

export default function Cart({ isOpen, onClose, items, onUpdateQuantity, onRemove, onCheckout }: CartProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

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
            className="fixed inset-0 bg-black/50 z-[100] backdrop-blur-sm"
          />
          
          {/* Cart Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-brand-white z-[101] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-brand-red/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-6 w-6 text-brand-red" />
                <h2 className="text-2xl font-serif font-bold">Your Cart</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-brand-red/5 rounded-full transition-colors">
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-4 opacity-50">
                  <ShoppingBag className="h-16 w-16" />
                  <p className="text-xl font-medium">Your cart is empty</p>
                  <button onClick={onClose} className="text-brand-red font-bold underline">Start Shopping</button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 bg-brand-off-white p-4 rounded-2xl">
                    <div className="h-20 w-20 bg-brand-yellow/20 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={item.img} alt={item.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex-grow flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold text-lg leading-tight">{item.name}</h3>
                        <button onClick={() => onRemove(item.id)} className="text-brand-red/50 hover:text-brand-red transition-colors">
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <div className="flex items-center gap-3 bg-brand-white rounded-full px-3 py-1 border border-brand-red/10">
                          <button onClick={() => onUpdateQuantity(item.id, -1)} className="p-1 hover:text-brand-red transition-colors">
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="font-bold min-w-[20px] text-center">{item.quantity}</span>
                          <button onClick={() => onUpdateQuantity(item.id, 1)} className="p-1 hover:text-brand-red transition-colors">
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="font-black text-brand-red">₹{item.price * item.quantity}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-brand-red/10 space-y-4 bg-brand-off-white">
                <div className="flex justify-between items-center text-xl font-serif font-bold">
                  <span>Subtotal</span>
                  <span className="text-brand-red">₹{subtotal}</span>
                </div>
                <p className="text-xs opacity-60 text-center">Shipping and taxes calculated at checkout</p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onCheckout}
                  className="w-full bg-brand-red text-brand-yellow py-4 rounded-2xl font-black text-xl shadow-xl hover:bg-brand-red-dark transition-colors flex items-center justify-center gap-3"
                >
                  Checkout Now
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
