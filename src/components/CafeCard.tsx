import { Link } from 'react-router-dom';
import { Star, Heart, MapPin } from 'lucide-react';
import { useStore } from '../store/useStore';
import type { Cafe } from '../data/cafes';

interface CafeCardProps {
  cafe: Cafe;
  variant?: 'default' | 'compact';
}

export default function CafeCard({ cafe, variant = 'default' }: CafeCardProps) {
  const { isCafeFavorite, toggleFavoriteCafe } = useStore();
  const isFav = isCafeFavorite(cafe.id);

  if (variant === 'compact') {
    return (
      <Link
        to={`/cafe/${cafe.slug}`}
        className="flex items-center gap-4 p-3 rounded-2xl hover:bg-neutral-50 transition-colors group"
      >
        <img
          src={cafe.heroImage}
          alt={cafe.name}
          className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-neutral-900 group-hover:text-brand-600 transition-colors truncate">
            {cafe.name}
          </h4>
          <div className="flex items-center gap-2 mt-0.5">
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <span className="text-xs text-neutral-500">{cafe.rating}</span>
            <span className="text-neutral-300">·</span>
            <span className="text-xs text-neutral-400 truncate">{cafe.address}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden border border-neutral-100 hover:border-neutral-200 hover:shadow-lg hover:shadow-neutral-200/50 transition-all duration-300">
      {/* Image */}
      <Link to={`/cafe/${cafe.slug}`} className="block relative h-48 overflow-hidden">
        <img
          src={cafe.heroImage}
          alt={cafe.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        
        {/* Tags */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          {cafe.cuisine.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-medium text-white bg-black/30 backdrop-blur-md px-2 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Theme accent line */}
        <div
          className="absolute bottom-0 left-0 right-0 h-1"
          style={{ background: cafe.theme.primary }}
        />
      </Link>

      {/* Favorite button */}
      <button
        onClick={(e) => {
          e.preventDefault();
          toggleFavoriteCafe(cafe.id);
        }}
        className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur rounded-full flex items-center justify-center hover:bg-white transition-colors z-10"
      >
        <Heart
          size={14}
          className={isFav ? 'fill-red-500 text-red-500' : 'text-neutral-500'}
        />
      </button>

      {/* Content */}
      <Link to={`/cafe/${cafe.slug}`} className="block p-5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-neutral-900 group-hover:text-brand-600 transition-colors truncate">
              {cafe.name}
            </h3>
            <p className="text-xs text-neutral-400 mt-1 flex items-center gap-1">
              <MapPin size={11} />
              {cafe.address}
            </p>
          </div>
          <div className="flex items-center gap-1 bg-neutral-50 px-2 py-1 rounded-lg flex-shrink-0">
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <span className="text-sm font-medium text-neutral-700">{cafe.rating}</span>
          </div>
        </div>

        <p className="mt-3 text-sm text-neutral-500 line-clamp-2 leading-relaxed">
          {cafe.tagline}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-neutral-400">
            <span>{cafe.priceRange}</span>
            <span className="text-neutral-200">·</span>
            <span>{cafe.workingHours}</span>
          </div>
          <span className="text-xs font-medium text-brand-600 group-hover:translate-x-0.5 transition-transform">
            Открыть →
          </span>
        </div>
      </Link>
    </div>
  );
}
