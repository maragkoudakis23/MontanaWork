import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import ErrorBoundary from './components/ErrorBoundary';
import { QuoteProvider } from './contexts/QuoteContext';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <QuoteProvider>
          <App />
        </QuoteProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>,
);
