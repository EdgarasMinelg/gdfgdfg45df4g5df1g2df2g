import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import VoiceGlowWidget from './components/VoiceGlowWidget';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
      <VoiceGlowWidget />
    </BrowserRouter>
  </StrictMode>
);