'use client';

import { Component, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

/**
 * Error Boundary Component
 * 
 * Catches JavaScript errors anywhere in the component tree,
 * logs errors, and displays a fallback UI instead of crashing the entire app.
 * 
 * Usage: Wrap your app or components in <ErrorBoundary>
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    // Update state so next render shows fallback UI
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log error details for debugging
    console.error('[ErrorBoundary] Caught error:', error);
    console.error('[ErrorBoundary] Error info:', errorInfo);
    
    // TODO: Send to error tracking service (Sentry, LogRocket, etc.)
    // Example:
    // Sentry.captureException(error, { extra: errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rx2 min-h-screen flex items-center justify-center px-6">
          <div className="text-center max-w-md">
            <div className="mb-8">
              <div className="text-6xl mb-4">⚠️</div>
              <h1 className="text-3xl font-bold text-rx-ink mb-4">
                Something went wrong
              </h1>
              <p className="text-rx-soft mb-2">
                We apologize for the inconvenience. An unexpected error occurred.
              </p>
              {process.env.NODE_ENV === 'development' && this.state.error && (
                <details className="mt-4 text-left">
                  <summary className="text-sm text-rx-petrol cursor-pointer">
                    Error Details (Dev Only)
                  </summary>
                  <pre className="mt-2 p-4 bg-rx-surface border border-rx-hairline rounded-lg text-xs text-rx-error overflow-auto">
                    {this.state.error.toString()}
                    {this.state.error.stack}
                  </pre>
                </details>
              )}
            </div>
            
            <div className="space-y-3">
              <button
                onClick={() => window.location.reload()}
                className="rx2-btn w-full"
              >
                Reload Page
              </button>
              
              <button
                onClick={() => window.location.href = '/'}
                className="rx2-btn rx2-btn-quiet w-full"
              >
                Go to Homepage
              </button>
            </div>
            
            <p className="text-sm text-rx-soft mt-8">
              If this problem persists, please contact support at{' '}
              <a href="mailto:support@recxchange.io" className="text-rx-petrol underline">
                support@recxchange.io
              </a>
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
