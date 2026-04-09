import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import MapPage from './pages/MapPage';
import CafePage from './pages/CafePage';
import Favorites from './pages/Favorites';
import Checkout from './pages/Checkout';
import CustomizationModal from './components/CustomizationModal';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/cafe/:slug" element={<CafePage />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/checkout" element={<Checkout />} />
        </Route>
      </Routes>
      <CustomizationModal />
    </BrowserRouter>
  );
}
