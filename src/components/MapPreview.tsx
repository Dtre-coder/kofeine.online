import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { cafes } from '../data/cafes';
import 'leaflet/dist/leaflet.css';

const createCustomIcon = (color: string) =>
  new Icon({
    iconUrl: `data:image/svg+xml,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="40" viewBox="0 0 32 40">
        <path d="M16 0C7.16 0 0 7.16 0 16c0 12 16 24 16 24s16-12 16-24C32 7.16 24.84 0 16 0z" fill="${color}"/>
        <circle cx="16" cy="15" r="6" fill="white" opacity="0.9"/>
      </svg>
    `)}`,
    iconSize: [32, 40],
    iconAnchor: [16, 40],
    popupAnchor: [0, -40],
  });

export default function MapPreview() {
  const center: [number, number] = [56.836, 60.604];

  return (
    <div className="rounded-2xl overflow-hidden border border-neutral-200 shadow-sm h-[400px] lg:h-[500px]">
      <MapContainer
        center={center}
        zoom={13}
        scrollWheelZoom={false}
        className="h-full w-full"
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />
        {cafes.map((cafe) => (
          <Marker
            key={cafe.id}
            position={cafe.coordinates}
            icon={createCustomIcon(cafe.theme.primary)}
          >
            <Popup className="custom-popup">
              <div className="p-1 min-w-[200px]">
                <img
                  src={cafe.heroImage}
                  alt={cafe.name}
                  className="w-full h-24 object-cover rounded-lg mb-2"
                />
                <h4 className="font-semibold text-sm text-neutral-900">{cafe.name}</h4>
                <div className="flex items-center gap-1 mt-1">
                  <Star size={11} className="text-amber-400 fill-amber-400" />
                  <span className="text-xs text-neutral-500">{cafe.rating}</span>
                  <span className="text-xs text-neutral-400 ml-1">{cafe.address}</span>
                </div>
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
  );
}
