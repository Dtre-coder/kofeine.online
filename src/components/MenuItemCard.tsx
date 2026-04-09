import { Heart, Plus } from 'lucide-react';
import { useStore } from '../store/useStore';
import type { MenuItem } from '../data/menu';
import type { CafeTheme } from '../data/cafes';

interface MenuItemCardProps {
  item: MenuItem;
  theme: CafeTheme;
}

export default function MenuItemCard({ item, theme }: MenuItemCardProps) {
  const { openCustomization, isItemFavorite, toggleFavoriteItem, addToCart } = useStore();
  const isFav = isItemFavorite(item.id);
  const hasCustomizations = item.customizations.length > 0;

  const handleAdd = () => {
    if (hasCustomizations) {
      openCustomization(item.id);
    } else {
      addToCart({
        id: `${item.id}-${Date.now()}`,
        menuItemId: item.id,
        cafeId: item.cafeId,
        name: item.name,
        price: item.price,
        quantity: 1,
        image: item.image,
        customizations: {},
        comment: '',
      });
    }
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-neutral-100 hover:border-neutral-200 hover:shadow-md transition-all duration-300">
      <div className="flex gap-4 p-5">
        {/* Content */}
        <div className="flex-1 min-w-0 flex flex-col">
          <div className="flex items-start justify-between gap-2">
            <h4 className="text-sm font-semibold text-neutral-900 leading-tight">{item.name}</h4>
            <button
              onClick={() => toggleFavoriteItem(item.id)}
              className="flex-shrink-0 mt-0.5"
            >
              <Heart
                size={14}
                className={`transition-colors ${
                  isFav ? 'fill-red-500 text-red-500' : 'text-neutral-300 hover:text-red-400'
                }`}
              />
            </button>
          </div>
          <p className="text-xs text-neutral-400 mt-1 line-clamp-2 leading-relaxed flex-1">
            {item.description}
          </p>
          <div className="flex flex-wrap gap-1 mt-2">
            {item.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-medium px-1.5 py-0.5 rounded"
                style={{
                  background: theme.primary + '10',
                  color: theme.primary,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between mt-3">
            <span className="text-base font-semibold text-neutral-900">{item.price} ₽</span>
            <button
              onClick={handleAdd}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-white transition-all hover:opacity-90 active:scale-95"
              style={{ background: theme.primary }}
            >
              <Plus size={12} />
              {hasCustomizations ? 'Выбрать' : 'Добавить'}
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
    </div>
  );
}
