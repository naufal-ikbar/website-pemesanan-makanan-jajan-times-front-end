import { createRoot } from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import { Toast } from '@base-ui/react/toast';
import App from './App.jsx';
import ToastViewport from './components/ui/ToastViewport.jsx';
import { CartProvider } from './contexts/CartContext.jsx';
import './styles/index.css';
const root = createRoot(document.getElementById('root'));

root.render(
  <BrowserRouter>
    <CartProvider>
      <Toast.Provider timeout={3200} limit={3}>
        <App />
        <ToastViewport />
      </Toast.Provider>
    </CartProvider>
  </BrowserRouter>
)
