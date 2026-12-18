import { Route, Routes } from 'react-router-dom';
import HomePages from './pages/HomePages.jsx';
import MenuPages from './pages/MenuPages.jsx';
import LocationPages from './pages/LocationPages.jsx';
import CartPage from './pages/CartPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import RecommendationPage from './pages/RecommendationPage.jsx';
import Navbar from './components/layout/MyNavbar.jsx';
import ChatWidget from './components/chat/ChatWidget.jsx';
import { useLocation } from 'react-router-dom';

function App() {
  const { pathname } = useLocation();

  return (
    <div className="App">
      <header className="sticky top-0 z-50 shadow-xs border  border-stone-200 bg-[#FFF9EF]/95 backdrop-blur-md">
        <Navbar />
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePages />} />
          <Route path="/menu" element={<MenuPages />} />
          <Route path="/rekomendasi" element={<RecommendationPage />} />
          <Route path="/keranjang" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/lokasi" element={<LocationPages />} />
        </Routes>
      </main>
      {pathname === '/' && <ChatWidget />}
    </div>
  );
}

export default App;
