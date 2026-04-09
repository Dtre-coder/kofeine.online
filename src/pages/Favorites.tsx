import { motion } from 'framer-motion';
import { Heart, Coffee, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { cafes } from '../data/cafes';
import { menuItems } from '../data/menu';
import CafeCard from '../components/CafeCard';

export default function Favorites() {
  const { favoriteCafes, favoriteItems, toggleFavoriteItem } = useStore();

  const favCafes = cafes.filter((c) => favoriteCafes.includes(c.id));
  const favItems = menuItems.filter((i) => favoriteItems.includes(i.id));

  const isEmpty = favCafes.length === 0 && favItems.length === 0;

  return (
    <div className="pt-20 lg:pt-24 min-h-screen bg-neutral-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-2xl lg:text-3xl font-display font-semibold text-neutral-900">Избранное</h1>
          <p className="mt-2 text-neutral-500">Сохранённые кофейни и позиции меню</p>
        </motion.div>

        {isEmpty ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 rounded-full bg-neutral-100 flex items-center justify-center mx-auto mb-4">
              <Heart size={32} className="text-neutral-300" />
            </div>
            <h3 className="text-lg font-medium text-neutral-800 mb-2">Пока пусто</h3>
            <p className="text-sm text-neutral-400 mb-6 max-w-xs mx-auto">
              Отмечайте любимые кофейни и напитки, чтобы быстро к ним возвращаться
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-brand-600 text-white text-sm font-medium rounded-full hover:bg-brand-700 transition-colors"
            >
              <Coffee size={16} />
              К кофейням
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-12">
            {/* Favorite cafes */}
            {favCafes.length > 0 && (
              <section>
                <h2 className="text-lg font-semibold text-neutral-900 mb-4">
                  Кофейни ({favCafes.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {favCafes.map((cafe, i) => (
                    <motion.div
                      key={cafe.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                    >
                      <CafeCard cafe={cafe} />
                    </motion.div>
                  ))}
                </div>
              </section>
            )}

            {/* Favorite items */}
            {favItems.length > 0 && (
              <section>
                <h2 className="text-lg font-semibold text-neutral-900 mb-4">
                  Позиции меню ({favItems.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {favItems.map((item, i) => {
                    const cafe = cafes.find((c) => c.id === item.cafeId);
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="bg-white rounded-2xl p-4 border border-neutral-100 flex gap-4"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium text-neutral-900 truncate">{item.name}</h4>
                          {cafe && (
                            <Link
                              to={`/cafe/${cafe.slug}`}
                              className="text-xs text-brand-500 hover:text-brand-600 flex items-center gap-0.5 mt-0.5"
                            >
                              {cafe.name}
                              <ArrowRight size={10} />
                            </Link>
                          )}
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-sm font-semibold text-neutral-900">{item.price} ₽</span>
                            <button
                              onClick={() => toggleFavoriteItem(item.id)}
                              className="p-1"
                            >
                              <Heart size={14} className="fill-red-500 text-red-500" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
