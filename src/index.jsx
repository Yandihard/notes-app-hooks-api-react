import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { ThemeProviderWrapper, LocaleProviderWrapper } from './context/ThemeProviderWrapper';

import './styles/style.css';

const root = createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <ThemeProviderWrapper>
      <LocaleProviderWrapper>
        <App />
      </LocaleProviderWrapper>
    </ThemeProviderWrapper>
  </BrowserRouter>
);
