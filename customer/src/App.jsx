import { Route, Routes } from 'react-router-dom';
import HomePages from './pages/HomePages.jsx';
import MenuPages from './pages/MenuPages.jsx';
import { MyNavbar } from './components/layout/MyNavbar.jsx';

function App() {
  return (
    <div className="App">
      <header className="sticky top-0 z-50 shadow-xs border  border-stone-200 bg-[#FFF9EF]/95 backdrop-blur-md">
        <MyNavbar />
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePages />} />
          <Route path="/menu" element={<MenuPages />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
