import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../store/useStore';
import { getMenuItemById } from '../data/menu';

export default function CustomizationModal() {
  const { isCustomizationOpen, customizationItemId, closeCustomization, addToCart, isItemFavorite, toggleFavoriteItem } = useStore();
  const menuItem = customizationItemId ? getMenuItemById(customizationItemId) : null;

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [comment, setComment] = useState('');

  useEffect(() => {
    if (menuItem) {
      const defaults: Record<string, string> = {};
      menuItem.customizations.forEach((c) => {
        if (c.options.length > 0) {
          defaults[c.id] = c.options[0].value;
        }
      });
      setSelectedOptions(defaults);
      setQuantity(1);
      setComment('');
    }
  }, [menuItem]);

  if (!menuItem) return null;

  const extraPrice = menuItem.customizations.reduce((sum, c) => {
    const selected = c.options.find((o) => o.value === selectedOptions[c.id]);
    return sum + (selected?.priceAdd || 0);
  }, 0);

  const totalPrice = (menuItem.price + extraPrice) * quantity;

  const handleAdd = () => {
    addToCart({
      id: `${menuItem.id}-${Date.now()}`,
      menuItemId: menuItem.id,
      cafeId: menuItem.cafeId,
      name: menuItem.name,
      price: menuItem.price + extraPrice,
      quantity,
      image: menuItem.image,
      customizations: selectedOptions,
      comment,
    });
    closeCustomization();
  };

  const isFav = isItemFavorite(menuItem.id);

  return (
    <AnimatePresence>
      {isCustomizationOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCustomization}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[80]"
          />
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-x-4 top-[5%] bottom-[5%] md:inset-x-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-lg md:max-h-[85vh] bg-white rounded-3xl z-[90] flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Image */}
            <div className="relative h-48 md:h-56 flex-shrink-0">
              <img
                src={menuItem.image}
                alt={menuItem.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <button
                onClick={closeCustomization}
                className="absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur rounded-full flex items-center justify-center hover:bg-white transition-colors"
              >
                <X size={18} />
              </button>
              <button
                onClick={() => toggleFavoriteItem(menuItem.id)}
                className="absolute top-4 left-4 w-9 h-9 bg-white/90 backdrop-blur rounded-full flex items-center justify-center hover:bg-white transition-colors"
              >
                <Heart
                  size={18}
                  className={isFav ? 'fill-red-500 text-red-500' : 'text-neutral-600'}
                />
              </button>
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-xl font-semibold text-white">{menuItem.name}</h3>
                <p className="text-sm text-white/80 mt-1">{menuItem.description}</p>
              </div>
            </div>

            {/* Options */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {menuItem.customizations.map((customization) => (
                <div key={customization.id}>
                  <h4 className="text-sm font-semibold text-neutral-800 mb-2.5">{customization.label}</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {customization.options.map((option) => {
                      const isSelected = selectedOptions[customization.id] === option.value;
                      return (
                        <button
                          key={option.value}
                          onClick={() =>
                            setSelectedOptions((prev) => ({ ...prev, [customization.id]: option.value }))
                          }
                          className={`px-3 py-2.5 rounded-xl text-sm text-left transition-all border ${
                            isSelected
                              ? 'border-brand-500 bg-brand-50 text-brand-700 font-medium'
                              : 'border-neutral-200 text-neutral-600 hover:border-neutral-300'
                          }`}
                        >
                          <span className="block">{option.label}</span>
                          {option.priceAdd > 0 && (
                            <span className={`text-xs mt-0.5 block ${isSelected ? 'text-brand-500' : 'text-neutral-400'}`}>
                              +{option.priceAdd} ₽
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Comment */}
              <div>
                <h4 className="text-sm font-semibold text-neutral-800 mb-2.5">Комментарий</h4>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Особые пожелания к заказу..."
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm resize-none h-20 focus:outline-none focus:border-brand-400 transition-colors placeholder:text-neutral-300"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-neutral-100 px-6 py-4 flex-shrink-0">
              <div className="flex items-center gap-4">
                {/* Quantity */}
                <div className="flex items-center gap-3 bg-neutral-50 rounded-xl px-3 py-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-7 h-7 rounded-full bg-white border border-neutral-200 flex items-center justify-center hover:border-brand-300 transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="text-sm font-semibold w-5 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-7 h-7 rounded-full bg-white border border-neutral-200 flex items-center justify-center hover:border-brand-300 transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                {/* Add button */}
                <button
                  onClick={handleAdd}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-brand-600 text-white text-sm font-semibold rounded-2xl hover:bg-brand-700 transition-colors"
                >
                  <ShoppingBag size={16} />
                  <span>Добавить · {totalPrice} ₽</span>
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
