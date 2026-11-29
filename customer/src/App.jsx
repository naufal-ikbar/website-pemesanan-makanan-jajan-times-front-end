// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import { Route, Routes } from "react-router-dom";
import HomePages from './pages/HomePages.jsx'
// import './App.css'

function App() {
  // const [count, setCount] = useState(0);

  return (
    
    <main>
      <Routes>
        <Route path="/" element={<HomePages />} />
      </Routes>
    </main>
  )
}

export default App
