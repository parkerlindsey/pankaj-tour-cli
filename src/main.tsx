import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';

// GitHub Pages serves only static files, so deep links hit the 404 page.
// 404.html stores the intended path in sessionStorage and bounces to the
// home page; restore it here so the route renders correctly.
const redirectKey = 'gh-pages-redirect';
const storedPath = sessionStorage.getItem(redirectKey);
if (storedPath) {
  sessionStorage.removeItem(redirectKey);
  window.history.replaceState(null, '', storedPath);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
