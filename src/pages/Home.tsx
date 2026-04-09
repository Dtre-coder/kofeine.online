import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, ArrowRight, Star, Clock, Sparkles, Coffee } from 'lucide-react';
import { cafes, getPopularCafes } from '../data/cafes';
import CafeCard from '../components/CafeCard';
import MapPreview from '../components/MapPreview';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const dailyPick = cafes[1]; // DÜO as daily pick

const globalFacts = [
  { emoji: '🌍', title: 'Второй после нефти', text: 'Кофе — второй по продаваемости товар в мире после нефти' },
  { emoji: '☕', title: 'Козы-первооткрыватели', text: 'Кофе был открыт благодаря эфиопским козам, которые начинали «танцевать» после поедания кофейных ягод' },
  { emoji: '🏔️', title: 'Кофейная столица Урала', text: 'Екатеринбург входит в топ-5 городов России по количеству кофеен на душу населения' },
  { emoji: '⏰', title: 'Лучшее время', text: 'Учёные рекомендуют пить кофе с 9:30 до 11:30 — когда уровень кортизола начинает снижаться' },
];

export default function Home() {
  const popular = getPopularCafes();

  return (
    <div className="pt-20 lg:pt-24">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/50 to-white">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-28 lg:py-36 relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-2 mb-6">
              <MapPin size={16} className="text-brand-500" />
              <span className="text-sm text-brand-600 font-medium">Екатеринбург</span>
              <span className="text-neutral-300">·</span>
              <span className="text-sm text-neutral-400">{cafes.length} кофеен</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-semibold text-neutral-900 leading-[1.1] tracking-tight">
              Кофе, который
              <br />
              <span className="text-brand-600">удобно выбирать</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-neutral-500 leading-relaxed max-w-xl">
              Городская кофейная карта, где каждая кофейня — отдельный мир. 
              Выбирай место, собирай заказ, открывай новые вкусы.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/map"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand-600 text-white text-sm font-semibold rounded-full hover:bg-brand-700 transition-all hover:shadow-lg hover:shadow-brand-600/25"
              >
                <MapPin size={16} />
                Открыть карту
              </Link>
              <a
                href="#popular"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-neutral-700 text-sm font-semibold rounded-full border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 transition-colors"
              >
                Выбрать кофейню
                <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { icon: Coffee, value: `${cafes.length}`, label: 'Кофеен' },
              { icon: Star, value: '4.7', label: 'Средний рейтинг' },
              { icon: Sparkles, value: '50+', label: 'Позиций меню' },
              { icon: Clock, value: '06:30', label: 'Самое раннее открытие' },
            ].map((stat, i) => (
              <div key={i} className="bg-white/60 backdrop-blur rounded-2xl p-5 border border-neutral-100">
                <stat.icon size={20} className="text-brand-500 mb-3" />
                <div className="text-2xl font-semibold text-neutral-900">{stat.value}</div>
                <div className="text-sm text-neutral-400 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Map Preview */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="flex items-end justify-between mb-10 lg:mb-12">
            <div>
              <h2 className="text-2xl lg:text-3xl font-display font-semibold text-neutral-900">
                Карта кофеен
              </h2>
              <p className="mt-2 text-neutral-500">Найди ближайшую кофейню в Екатеринбурге</p>
            </div>
            <Link
              to="/map"
              className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
            >
              Полная карта
              <ArrowRight size={14} />
            </Link>
          </motion.div>
          <motion.div {...fadeUp}>
            <MapPreview />
          </motion.div>
        </div>
      </section>

      {/* Popular Cafes */}
      <section id="popular" className="py-20 lg:py-28 bg-neutral-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-2xl lg:text-3xl font-display font-semibold text-neutral-900">
                Популярные кофейни
              </h2>
              <p className="mt-2 text-neutral-500">Места, которые выбирает город</p>
            </div>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popular.map((cafe, i) => (
              <motion.div
                key={cafe.id}
                {...stagger}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <CafeCard cafe={cafe} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Pick */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp}>
            <div className="relative rounded-3xl overflow-hidden">
              <img
                src={dailyPick.heroImage}
                alt={dailyPick.name}
                className="w-full h-64 md:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
              <div className="absolute inset-0 flex items-center">
                <div className="px-8 md:px-12 max-w-lg">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/70 bg-white/10 backdrop-blur px-3 py-1 rounded-full mb-4">
                    <Sparkles size={12} />
                    Подборка дня
                  </span>
                  <h3 className="text-2xl md:text-4xl font-display font-semibold text-white">
                    {dailyPick.name}
                  </h3>
                  <p className="mt-3 text-white/70 text-sm md:text-base leading-relaxed">
                    {dailyPick.tagline}
                  </p>
                  <Link
                    to={`/cafe/${dailyPick.slug}`}
                    className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-white text-neutral-900 text-sm font-semibold rounded-full hover:bg-neutral-100 transition-colors"
                  >
                    Открыть мир кофейни
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Facts */}
      <section className="py-20 lg:py-28 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="mb-10">
            <h2 className="text-2xl lg:text-3xl font-display font-semibold">
              Интересные факты
            </h2>
            <p className="mt-2 text-neutral-400">О кофе и Екатеринбурге</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {globalFacts.map((fact, i) => (
              <motion.div
                key={i}
                {...stagger}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white/5 backdrop-blur rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-colors group"
              >
                <span className="text-3xl mb-4 block">{fact.emoji}</span>
                <h4 className="text-sm font-semibold text-white mb-2">{fact.title}</h4>
                <p className="text-sm text-neutral-400 leading-relaxed">{fact.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* All cafes list */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="mb-10">
            <h2 className="text-2xl lg:text-3xl font-display font-semibold text-neutral-900">
              Все кофейни
            </h2>
            <p className="mt-2 text-neutral-500">Провались в атмосферу места</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cafes.map((cafe, i) => (
              <motion.div
                key={cafe.id}
                {...stagger}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <CafeCard cafe={cafe} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
