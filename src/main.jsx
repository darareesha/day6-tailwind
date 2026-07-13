import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import ToastProvider from './components/Toast/ToastProvider.jsx';
import './index.css';

// Provider order: Theme and Auth are pure app-state (no rendering of their
// own), so they wrap everything. ToastProvider renders the actual toast
// stack, so it sits just outside <App />, and BrowserRouter is outermost
// since RequireAuth (inside Theme/Auth's reach) needs routing context.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <ToastProvider>
            <App />
          </ToastProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
