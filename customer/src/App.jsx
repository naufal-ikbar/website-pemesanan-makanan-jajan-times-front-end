import { Route, Routes } from 'react-router-dom';
import HomePages from './pages/HomePages.jsx';
import MenuPages from './pages/MenuPages.jsx';
import LocationPages from './pages/LocationPages.jsx';
import Navbar from './components/layout/MyNavbar.jsx';
// import TestimoniPages from './pages/TestimoniPages.jsx';

function App() {
  return (
    <div className="App">
      <header className="sticky top-0 z-50 shadow-xs border  border-stone-200 bg-[#FFF9EF]/95 backdrop-blur-md">
        <Navbar />
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePages />} />
          <Route path="/menu" element={<MenuPages />} />
          <Route path="/lokasi" element={<LocationPages />} />
          {/* <Route path="/testimoni" element={<TestimoniPages />} /> */}
        </Routes>
      </main>
    </div>
  );
}

export default App;
