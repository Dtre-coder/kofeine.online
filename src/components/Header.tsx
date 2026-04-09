import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, MapPin, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useStore } from '../store/useStore';
import Logo from './Logo';

export default function Header() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { setCartOpen, getCartCount, favoriteCafes, favoriteItems } = useStore();
  const cartCount = getCartCount();
  const favCount = favoriteCafes.length + favoriteItems.length;

  const navLinks = [
    { to: '/', label: 'Главная' },
    { to: '/map', label: 'Карта' },
    { to: '/favorites', label: 'Избранное' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 lg:w-9 lg:h-9 flex items-center justify-center">
              <Logo size={32} color="#3d5a80" />
            </div>
            <span className="font-display text-xl lg:text-2xl font-semibold tracking-tight text-neutral-900">
              КофеИн
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-full ${
                  isActive(link.to)
                    ? 'text-brand-700 bg-brand-50'
                    : 'text-neutral-500 hover:text-neutral-800 hover:bg-neutral-50'
                }`}
              >
                {link.label}
                {link.to === '/favorites' && favCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-warm-500 text-white text-[10px] rounded-full flex items-center justify-center font-semibold">
                    {favCount}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Link
              to="/map"
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-sm text-neutral-500 hover:text-brand-600 transition-colors"
            >
              <MapPin size={16} />
              <span className="hidden lg:inline">Карта</span>
            </Link>

            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2.5 rounded-full hover:bg-neutral-50 transition-colors"
            >
              <ShoppingBag size={20} className="text-neutral-600" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-brand-600 text-white text-[11px] rounded-full flex items-center justify-center font-semibold"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <Link
              to="/favorites"
              className="relative p-2.5 rounded-full hover:bg-neutral-50 transition-colors md:hidden"
            >
              <Heart size={20} className="text-neutral-600" />
              {favCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-warm-500 text-white text-[10px] rounded-full flex items-center justify-center font-semibold">
                  {favCount}
                </span>
              )}
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-full hover:bg-neutral-50 transition-colors md:hidden"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-white border-t border-neutral-100"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive(link.to)
                      ? 'text-brand-700 bg-brand-50'
                      : 'text-neutral-600 hover:bg-neutral-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
