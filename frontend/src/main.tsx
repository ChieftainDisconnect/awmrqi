// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import React from 'react';
import { createRoot } from 'react-dom/client';

import App from './App';
import './index.css';

const container = document.getElementById('root');
if (!container) throw new Error('Root container is missing');

createRoot(container).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
