import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Star, Heart, Clock, MapPin, Phone, ArrowLeft,
  Sparkles, ChevronRight, ShoppingBag,
} from 'lucide-react';
import { getCafeBySlug } from '../data/cafes';
import { getMenuForCafe, getCategoriesForCafe, getPopularItemsForCafe } from '../data/menu';
import { useStore } from '../store/useStore';
import MenuItemCard from '../components/MenuItemCard';
import { useState } from 'react';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-30px' },
  transition: { duration: 0.5 },
};

export default function CafePage() {
  const { slug } = useParams<{ slug: string }>();
  const cafe = getCafeBySlug(slug || '');
  const { isCafeFavorite, toggleFavoriteCafe } = useStore();

  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  if (!cafe) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-display font-semibold text-neutral-900 mb-2">Кофейня не найдена</h2>
          <Link to="/" className="text-brand-600 hover:text-brand-700 text-sm font-medium">← На главную</Link>
        </div>
      </div>
    );
  }

  const menuItems = getMenuForCafe(cafe.id);
  const categories = getCategoriesForCafe(cafe.id);
  const popularItems = getPopularItemsForCafe(cafe.id);
  const isFav = isCafeFavorite(cafe.id);

  const currentCategory = activeCategory || categories[0];
  const filteredItems = menuItems.filter((item) => item.category === currentCategory);

  const isDarkTheme = cafe.theme.mood === 'urban';

  return (
    <div className="pt-20 lg:pt-24 min-h-screen" style={{ background: cafe.theme.bg }}>
      {/* Hero */}
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <img
          src={cafe.heroImage}
          alt={cafe.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />

        {/* Back button */}
        <div className="absolute top-4 left-4 z-10">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-white/20 backdrop-blur-md text-white text-sm rounded-full hover:bg-white/30 transition-colors"
          >
            <ArrowLeft size={14} />
            Назад
          </Link>
        </div>

        {/* Favorite */}
        <button
          onClick={() => toggleFavoriteCafe(cafe.id)}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
        >
          <Heart
            size={18}
            className={isFav ? 'fill-red-500 text-red-500' : 'text-white'}
          />
        </button>

        {/* Hero content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute bottom-0 left-0 right-0 p-6 md:p-10"
        >
          <div className="max-w-7xl mx-auto">
            {/* Mood badge */}
            <div
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium mb-4"
              style={{
                background: cafe.theme.primary + '30',
                color: 'white',
              }}
            >
              <Sparkles size={12} />
              {cafe.theme.textTone}
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-display font-semibold text-white">
              {cafe.name}
            </h1>
            <p className="mt-3 text-white/80 text-base md:text-lg max-w-xl">
              {cafe.tagline}
            </p>

            {/* Meta */}
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-white/70">
              <span className="flex items-center gap-1">
                <Star size={14} className="text-amber-400 fill-amber-400" />
                {cafe.rating} · {cafe.reviewCount} отзывов
              </span>
              <span className="flex items-center gap-1">
                <Clock size={14} />
                {cafe.workingHours}
              </span>
              <span className="flex items-center gap-1">
                <MapPin size={14} />
                {cafe.address}
              </span>
              <span className="flex items-center gap-1">
                <Phone size={14} />
                {cafe.phone}
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Theme accent bar */}
      <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${cafe.theme.primary}, ${cafe.theme.accent})` }} />

      {/* Description */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <motion.div {...fadeUp} className="max-w-3xl">
          <h2 className="text-xl md:text-2xl font-display font-semibold text-neutral-900 mb-4">
            О кофейне
          </h2>
          <p className="text-neutral-600 leading-relaxed">
            {cafe.longDescription}
          </p>
        </motion.div>

        {/* Gallery */}
        <motion.div {...fadeUp} className="mt-8 grid grid-cols-3 gap-3">
          {cafe.galleryImages.map((img, i) => (
            <div key={i} className="rounded-xl overflow-hidden aspect-[4/3]">
              <img src={img} alt={`${cafe.name} фото ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
          ))}
        </motion.div>
      </section>

      {/* Try First */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <motion.div {...fadeUp}>
          <h3 className="text-lg font-semibold text-neutral-900 mb-4 flex items-center gap-2">
            <Sparkles size={18} style={{ color: cafe.theme.primary }} />
            Что попробовать первым
          </h3>
          <div className="flex flex-wrap gap-2">
            {cafe.tryFirst.map((item) => (
              <span
                key={item}
                className="px-4 py-2 rounded-full text-sm font-medium border transition-colors"
                style={{
                  borderColor: cafe.theme.primary + '40',
                  color: cafe.theme.primary,
                  background: cafe.theme.primary + '08',
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Facts */}
      <section
        className="py-12 md:py-16"
        style={{
          background: isDarkTheme
            ? cafe.theme.primary
            : cafe.theme.secondary,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp}>
            <h3 className={`text-xl font-display font-semibold mb-6 ${isDarkTheme ? 'text-white' : 'text-neutral-900'}`}>
              Интересные факты
            </h3>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cafe.facts.map((fact, i) => (
              <motion.div
                key={fact.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`p-5 rounded-2xl ${
                  isDarkTheme
                    ? 'bg-white/10 border border-white/10'
                    : 'bg-white/70 backdrop-blur border border-white/50'
                }`}
              >
                <span className="text-2xl mb-3 block">{fact.emoji}</span>
                <h4 className={`text-sm font-semibold mb-1.5 ${isDarkTheme ? 'text-white' : 'text-neutral-900'}`}>
                  {fact.title}
                </h4>
                <p className={`text-sm leading-relaxed ${isDarkTheme ? 'text-white/60' : 'text-neutral-500'}`}>
                  {fact.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Items */}
      {popularItems.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <motion.div {...fadeUp}>
            <h3 className="text-xl font-display font-semibold text-neutral-900 mb-6 flex items-center gap-2">
              <Star size={18} style={{ color: cafe.theme.primary }} />
              Популярное
            </h3>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {popularItems.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <MenuItemCard item={item} theme={cafe.theme} />
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Full Menu */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16" id="menu">
        <motion.div {...fadeUp} className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-display font-semibold text-neutral-900 flex items-center gap-2">
            <ShoppingBag size={18} style={{ color: cafe.theme.primary }} />
            Меню
          </h3>
        </motion.div>

        {/* Category tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 hide-scrollbar mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                currentCategory === cat
                  ? 'text-white shadow-md'
                  : 'bg-white text-neutral-600 border border-neutral-200 hover:border-neutral-300'
              }`}
              style={
                currentCategory === cat
                  ? { background: cafe.theme.primary }
                  : {}
              }
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Items grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <MenuItemCard item={item} theme={cafe.theme} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <motion.div {...fadeUp}>
          <h3 className="text-xl font-display font-semibold text-neutral-900 mb-6">
            Отзывы
          </h3>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cafe.reviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-5 border border-neutral-100"
            >
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    size={14}
                    className={j < review.rating ? 'text-amber-400 fill-amber-400' : 'text-neutral-200'}
                  />
                ))}
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed mb-3">«{review.text}»</p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-neutral-800">{review.author}</span>
                <span className="text-xs text-neutral-400">{review.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <motion.div
          {...fadeUp}
          className="rounded-2xl p-8 md:p-12 text-center"
          style={{ background: cafe.theme.gradient }}
        >
          <h3 className="text-xl md:text-2xl font-display font-semibold text-neutral-900 mb-3">
            Собери свой заказ
          </h3>
          <p className="text-neutral-600 mb-6 max-w-md mx-auto">
            Выбери напитки и блюда, настрой под себя и добавь в корзину
          </p>
          <a
            href="#menu"
            className="inline-flex items-center gap-2 px-6 py-3 text-white text-sm font-semibold rounded-full transition-colors hover:opacity-90"
            style={{ background: cafe.theme.primary }}
          >
            <ShoppingBag size={16} />
            Открыть меню
            <ChevronRight size={14} />
          </a>
        </motion.div>
      </section>
    </div>
  );
}
