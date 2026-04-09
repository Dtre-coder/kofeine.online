import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Icon } from 'leaflet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Search, SlidersHorizontal, List, Map as MapIcon } from 'lucide-react';
import { cafes } from '../data/cafes';
import CafeCard from '../components/CafeCard';
import 'leaflet/dist/leaflet.css';

const createIcon = (color: string, isActive: boolean) =>
  new Icon({
    iconUrl: `data:image/svg+xml,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="${isActive ? 40 : 32}" height="${isActive ? 50 : 40}" viewBox="0 0 32 40">
        <path d="M16 0C7.16 0 0 7.16 0 16c0 12 16 24 16 24s16-12 16-24C32 7.16 24.84 0 16 0z" fill="${color}" stroke="white" stroke-width="2"/>
        <circle cx="16" cy="15" r="6" fill="white" opacity="0.9"/>
      </svg>
    `)}`,
    iconSize: isActive ? [40, 50] : [32, 40],
    iconAnchor: isActive ? [20, 50] : [16, 40],
    popupAnchor: [0, isActive ? -50 : -40],
  });

function FlyTo({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, 15, { duration: 1 });
  }, [center, map]);
  return null;
}

type SortOption = 'rating' | 'name';

export default function MapPage() {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('rating');
  const [activeCafe, setActiveCafe] = useState<string | null>(null);
  const [view, setView] = useState<'split' | 'list'>('split');
  const [flyTarget, setFlyTarget] = useState<[number, number] | null>(null);

  const filtered = cafes
    .filter((c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.address.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      return a.name.localeCompare(b.name);
    });

  const handleCafeClick = (cafeId: string) => {
    const cafe = cafes.find((c) => c.id === cafeId);
    if (cafe) {
      setActiveCafe(cafeId);
      setFlyTarget(cafe.coordinates);
    }
  };

  return (
    <div className="pt-20 lg:pt-24 min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl lg:text-2xl font-display font-semibold text-neutral-900">Карта кофеен</h1>
              <p className="text-sm text-neutral-400 mt-0.5">{cafes.length} мест на карте Екатеринбурга</p>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Найти кофейню..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-brand-400 transition-colors"
                />
              </div>
              <button
                onClick={() => setSortBy(sortBy === 'rating' ? 'name' : 'rating')}
                className="p-2.5 rounded-xl border border-neutral-200 hover:bg-neutral-50 transition-colors"
                title={`Сортировка по ${sortBy === 'rating' ? 'названию' : 'рейтингу'}`}
              >
                <SlidersHorizontal size={16} className="text-neutral-500" />
              </button>
              <div className="hidden sm:flex items-center border border-neutral-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setView('split')}
                  className={`p-2.5 transition-colors ${view === 'split' ? 'bg-brand-50 text-brand-600' : 'text-neutral-400 hover:bg-neutral-50'}`}
                >
                  <MapIcon size={16} />
                </button>
                <button
                  onClick={() => setView('list')}
                  className={`p-2.5 transition-colors ${view === 'list' ? 'bg-brand-50 text-brand-600' : 'text-neutral-400 hover:bg-neutral-50'}`}
                >
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {view === 'list' ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((cafe, i) => (
              <motion.div
                key={cafe.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <CafeCard cafe={cafe} />
              </motion.div>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-neutral-400">Ничего не найдено</p>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row h-[calc(100vh-140px)]">
          {/* Sidebar */}
          <div className="w-full lg:w-96 bg-white border-r border-neutral-100 overflow-y-auto flex-shrink-0 order-2 lg:order-1 max-h-[40vh] lg:max-h-full">
            <div className="p-4 space-y-1">
              {filtered.map((cafe) => (
                <button
                  key={cafe.id}
                  onClick={() => handleCafeClick(cafe.id)}
                  className={`w-full text-left flex items-center gap-4 p-3 rounded-2xl transition-all ${
                    activeCafe === cafe.id
                      ? 'bg-brand-50 border border-brand-200'
                      : 'hover:bg-neutral-50 border border-transparent'
                  }`}
                >
                  <img
                    src={cafe.heroImage}
                    alt={cafe.name}
                    className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-neutral-900 truncate">{cafe.name}</h4>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <Star size={11} className="text-amber-400 fill-amber-400" />
                      <span className="text-xs text-neutral-500">{cafe.rating}</span>
                      <span className="text-neutral-300">·</span>
                      <span className="text-xs text-neutral-400 truncate">{cafe.address}</span>
                    </div>
                    <div className="flex gap-1 mt-1.5">
                      {cafe.cuisine.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-[10px] text-neutral-400 bg-neutral-100 px-1.5 py-0.5 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Map */}
          <div className="flex-1 order-1 lg:order-2 min-h-[40vh] lg:min-h-0">
            <MapContainer
              center={[56.836, 60.604]}
              zoom={13}
              className="h-full w-full"
              zoomControl={false}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
                url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
              />
              {flyTarget && <FlyTo center={flyTarget} />}
              {cafes.map((cafe) => (
                <Marker
                  key={cafe.id}
                  position={cafe.coordinates}
                  icon={createIcon(cafe.theme.primary, activeCafe === cafe.id)}
                  eventHandlers={{ click: () => setActiveCafe(cafe.id) }}
                >
                  <Popup>
                    <div className="p-1 min-w-[200px]">
                      <img src={cafe.heroImage} alt={cafe.name} className="w-full h-24 object-cover rounded-lg mb-2" />
                      <h4 className="font-semibold text-sm">{cafe.name}</h4>
                      <p className="text-xs text-neutral-500 mt-0.5">{cafe.address}</p>
                      <Link
                        to={`/cafe/${cafe.slug}`}
                        className="block mt-2 text-center py-1.5 bg-brand-600 text-white text-xs font-medium rounded-lg hover:bg-brand-700 transition-colors"
                      >
                        Открыть кофейню
                      </Link>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>
      )}
    </div>
  );
}
