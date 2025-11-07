'use client';

import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="alert alert-danger m-4" role="alert">
            <h4 className="alert-heading">خطا!</h4>
            <p>متأسفانه مشکلی پیش آمده است. لطفا صفحه را رفرش کنید.</p>
            <button
              className="btn btn-primary"
              onClick={() => window.location.reload()}
            >
              رفرش صفحه
            </button>
          </div>
        )
      );
    }

    return this.props.children;
  }
}

