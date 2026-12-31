import { Component } from 'react';
import { Button } from '@/components/common/Button';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary caught:', error);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
          <h1 className="heading-h2 text-[#0E2A5E]">Something went wrong</h1>
          <p className="mt-3 max-w-md text-[#3D5080]">
            An unexpected display error occurred. Please reload the page or return to the homepage.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button variant="primary" onClick={() => window.location.reload()}>
              Reload Page
            </Button>
            <Button variant="secondary" to="/" onClick={() => this.setState({ hasError: false })}>
              Go Home
            </Button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
