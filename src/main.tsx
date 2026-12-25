import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { PesaAdminPage } from './components/PesaAdminPage.tsx';
import './index.css';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const hadController = Boolean(navigator.serviceWorker.controller);
    let reloaded = false;

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadController && !reloaded) {
        reloaded = true;
        window.location.reload();
      }
    });

    navigator.serviceWorker
      .register('/sw.js', { updateViaCache: 'none' })
      .then((registration) => registration.update())
      .catch(() => {
        // Ignore registration error in restricted sandboxes
      });
  });
}

const isPesaAdmin =
  window.location.pathname === '/pesa' || window.location.pathname.startsWith('/pesa/');

createRoot(document.getElementById('root')!).render(isPesaAdmin ? <PesaAdminPage /> : <App />);
