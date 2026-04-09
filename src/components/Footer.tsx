import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 flex items-center justify-center">
                <Logo size={28} color="#829ab1" />
              </div>
              <span className="font-display text-xl font-semibold text-white">КофеИн</span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm">
              Городская кофейная карта Екатеринбурга. Выбирай кофейню, 
              собирай заказ, открывай новые вкусы.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Навигация</h4>
            <div className="space-y-2.5">
              <Link to="/" className="block text-sm hover:text-white transition-colors">Главная</Link>
              <Link to="/map" className="block text-sm hover:text-white transition-colors">Карта кофеен</Link>
              <Link to="/favorites" className="block text-sm hover:text-white transition-colors">Избранное</Link>
            </div>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Город</h4>
            <div className="space-y-2.5">
              <p className="text-sm">Екатеринбург</p>
              <p className="text-sm">5 кофеен на карте</p>
              <p className="text-sm">50+ позиций меню</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-500">
            &copy; {new Date().getFullYear()} КофеИн. Кофе, который удобно выбирать.
          </p>
          <p className="text-xs text-neutral-600">
            Сделано с любовью к кофе и Екатеринбургу
          </p>
        </div>
      </div>
    </footer>
  );
}
