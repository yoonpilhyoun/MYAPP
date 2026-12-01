import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Prevent uncaught errors injected by third-party browser extensions (e.g. window.fetch monkey-patches)
// from interrupting the application preview while preserving all real app errors.
window.addEventListener(
  'error',
  (event) => {
    const src = event.filename || '';
    const msg = event.message || '';
    if (
      src.startsWith('chrome-extension://') ||
      src.startsWith('moz-extension://') ||
      msg.includes('Cannot set property fetch of #<Window>')
    ) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  },
  true
);

createRoot(document.getElementById('root')!).render(<App />);
