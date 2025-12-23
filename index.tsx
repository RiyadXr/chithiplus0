import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// FIX: Updated the component's props type to be more explicit.
// Using a direct object type `{ children: React.ReactNode }` resolves an issue
// where `this.props` was not being correctly recognized on the component instance.
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  // FIX: The error "Property 'props' does not exist on type 'ErrorBoundary'" suggests an issue with how the component's properties are being typed.
  // Using a constructor to call `super(props)` and initialize state is a more robust pattern for React class components.
  // It ensures the base class is properly initialized and `this.props` is available on the instance, resolving the type error.
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: any) {
    return { hasError: true };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <h1>Something went wrong.</h1>
          <p>Please check the console for errors. This might be due to missing Firebase configuration.</p>
        </div>
      );
    }

    return this.props.children;
  }
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);