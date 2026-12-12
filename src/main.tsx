import React from 'react';
import ReactDOM from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App';
import './index.css';
registerSW({ immediate: true, onNeedRefresh() { window.dispatchEvent(new Event('knooz:pwa-update')); } });
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
