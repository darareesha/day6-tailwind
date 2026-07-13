import { Component } from 'react';
import ErrorState from '../ErrorState/ErrorState';

/**
 * ErrorBoundary — a render-time crash in any page underneath this no
 * longer white-screens the whole app; it renders <ErrorState /> instead,
 * with a "Try again" button that resets the boundary (remounting its
 * children fresh).
 *
 * Class component on purpose — this is the one place in the app that
 * still has to be, since getDerivedStateFromError/componentDidCatch have
 * no hook equivalent as of React 18.
 *
 * Note on scope: error boundaries only catch errors thrown during
 * rendering, in lifecycle methods, and in constructors of the tree below
 * them. They do NOT catch errors in event handlers (those still need
 * their own try/catch — see the CRUD pages' save handlers) or in
 * asynchronous code. A React.lazy() chunk failing to load (e.g. a stale
 * deploy) throws asynchronously into Suspense, not synchronously into
 * render, but this boundary still catches it because React re-throws
 * lazy-load failures into the nearest boundary on the next render pass.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // In a real deployment this is where you'd forward to an error-tracking
    // service (Sentry, etc.) — kept as a console.error here since every
    // "backend" call in this app is mocked and there's no real endpoint to
    // send it to.
    console.error('ErrorBoundary caught an error:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false });
    this.props.onReset?.();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6">
          <ErrorState
            title="This page hit a snag"
            description="Something went wrong while rendering this page. You can try again, or head back to the dashboard."
            onRetry={this.handleReset}
          />
        </div>
      );
    }

    return this.props.children;
  }
}
