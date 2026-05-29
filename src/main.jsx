import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import brand from './config/brand';

// Drive the browser-tab title from the brand config — rebrand only needs
// to edit /src/config/brand.js (no HTML edit required).
if (brand.pageTitle) document.title = brand.pageTitle;

createRoot(document.getElementById('root')).render(<App />);

// Last belt-and-braces scroll-to-top. The inline script in index.html
// handled immediate / DOMContentLoaded / window-load, but some browsers
// queue a final scroll restoration after the heavy sections (Anatomy
// 420vh, Gallery 300vh) have grown the page to its full height. This
// catches that case on the very next frame.
requestAnimationFrame(() => window.scrollTo(0, 0));
