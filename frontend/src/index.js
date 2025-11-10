import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/globals.css';

// Performance monitoring (optional)
const reportWebVitals = (metric) => {
  if (process.env.NODE_ENV === 'development') {
    console.log(metric);
  }
};

// Error boundary for the entire app
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex-center flex-column" style={{ minHeight: '100vh', padding: '2rem' }}>
          <h1 style={{ color: 'var(--error-color)' }}>Oops! Something went wrong</h1>
          <p style={{ color: 'var(--gray-600)', marginTop: '1rem' }}>
            We're sorry for the inconvenience. Please try refreshing the page.
          </p>
          <button 
            className="btn btn-primary"
            style={{ marginTop: '2rem' }}
            onClick={() => window.location.reload()}
          >
            Refresh Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// Get root element
const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement);

// Render app with error boundary
root.render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);

// Optional: Performance monitoring
reportWebVitals();