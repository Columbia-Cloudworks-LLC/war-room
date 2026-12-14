import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const Root = new URLSearchParams(location.search).has('editor') ? lazy(() => import('./components/Editor')) : App;
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback="Loading…"><Root /></Suspense>
  </StrictMode>,
);
