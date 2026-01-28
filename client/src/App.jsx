import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ToastProvider } from './contexts/ToastContext';
import { AuthProvider } from './contexts/AuthContext';
import { AdminProvider } from './contexts/AdminContext';
import { ReceptionistProvider } from './contexts/ReceptionistsContext';
import { ThemeProvider } from './contexts/ThemeContext';
import AppRoutes from './routes/AppRoutes';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

// Unified provider wrapper - provides both contexts for all features
const UnifiedProvider = ({ children }) => {
  return (
    <AdminProvider>
      <ReceptionistProvider>
        {children}
      </ReceptionistProvider>
    </AdminProvider>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <UnifiedProvider>
              <BrowserRouter>
                <AppRoutes />
              </BrowserRouter>
            </UnifiedProvider>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
