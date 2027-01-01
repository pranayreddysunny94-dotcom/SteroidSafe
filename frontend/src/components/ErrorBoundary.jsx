import React from 'react';
import { AlertTriangle } from 'lucide-react';
import Button from './Button';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Error handled gracefully in UI
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container section">
          <div className="empty-state">
            <div className="empty-state-icon">
              <AlertTriangle size={26} />
            </div>
            <h2>Something went wrong</h2>
            <p>
              An unexpected display issue occurred. You can return home or refresh the browser to
              continue using SteroidSafe.
            </p>
            <Button variant="primary" onClick={() => window.location.assign('/')}>
              Return to Home
            </Button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
