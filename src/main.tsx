import React from 'react';
import ReactDOM from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App';
import './index.css';

const updateSW = registerSW({
  immediate: true,
  onNeedRefresh() { window.dispatchEvent(new Event('knooz:pwa-update')); },
  onRegisteredSW(_swUrl, registration) {
    if (!registration) return;
    if (registration.waiting) window.dispatchEvent(new Event('knooz:pwa-update'));
    window.setInterval(async () => {
      try {
        await registration.update();
        if (registration.waiting) window.dispatchEvent(new Event('knooz:pwa-update'));
      } catch { /* الشبكة غير متاحة؛ سيعاد الفحص لاحقاً */ }
    }, 30_000);
  },
});
(window as any).__knoozUpdateSW = updateSW;

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
