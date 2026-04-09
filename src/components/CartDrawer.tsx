import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Link } from 'react-router-dom';

export default function CartDrawer() {
  const { isCartOpen, setCartOpen, cart, removeFromCart, updateCartItemQuantity, getCartTotal, clearCart } = useStore();
  const total = getCartTotal();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-[70] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-100">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-brand-600" />
                <h2 className="text-lg font-semibold text-neutral-900">Корзина</h2>
                {cart.length > 0 && (
                  <span className="text-xs text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded-full">
                    {cart.length}
                  </span>
                )}
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
              >
                <X size={20} className="text-neutral-500" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full px-6 text-center">
                  <div className="w-20 h-20 rounded-full bg-neutral-50 flex items-center justify-center mb-4">
                    <ShoppingBag size={32} className="text-neutral-300" />
                  </div>
                  <h3 className="text-lg font-medium text-neutral-800 mb-2">Корзина пуста</h3>
                  <p className="text-sm text-neutral-400 mb-6 max-w-xs">
                    Выберите кофейню и добавьте любимые напитки и блюда
                  </p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="px-6 py-2.5 bg-brand-600 text-white text-sm font-medium rounded-full hover:bg-brand-700 transition-colors"
                  >
                    К кофейням
                  </button>
                </div>
              ) : (
                <div className="px-6 py-4 space-y-4">
                  {cart.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 50 }}
                      className="flex gap-4 p-3 rounded-2xl bg-neutral-50/50 group"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-neutral-900 truncate">{item.name}</h4>
                        {Object.keys(item.customizations).length > 0 && (
                          <p className="text-xs text-neutral-400 mt-0.5 truncate">
                            {Object.values(item.customizations).filter(v => v && v !== 'none').join(' · ')}
                          </p>
                        )}
                        {item.comment && (
                          <p className="text-xs text-neutral-400 mt-0.5 truncate italic">«{item.comment}»</p>
                        )}
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-sm font-semibold text-neutral-900">
                            {item.price * item.quantity} ₽
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateCartItemQuantity(item.id, item.quantity - 1)}
                              className="w-7 h-7 rounded-full bg-white border border-neutral-200 flex items-center justify-center hover:border-brand-300 transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-sm font-medium w-5 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)}
                              className="w-7 h-7 rounded-full bg-white border border-neutral-200 flex items-center justify-center hover:border-brand-300 transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="w-7 h-7 rounded-full flex items-center justify-center text-neutral-300 hover:text-red-400 hover:bg-red-50 transition-colors ml-1"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-neutral-100 px-6 py-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-neutral-500">Итого</span>
                  <span className="text-xl font-semibold text-neutral-900">{total} ₽</span>
                </div>
                <Link
                  to="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="block w-full py-3.5 bg-brand-600 text-white text-center text-sm font-semibold rounded-2xl hover:bg-brand-700 transition-colors"
                >
                  Оформить заказ
                </Link>
                <button
                  onClick={clearCart}
                  className="w-full py-2 text-xs text-neutral-400 hover:text-red-400 transition-colors"
                >
                  Очистить корзину
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
