import { Component } from 'react';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-cream dark:bg-dark-bg px-4 py-12">
          <div className="max-w-md w-full rounded-[24px] bg-surface dark:bg-dark-surface p-8 shadow-(--shadow-card) border border-ink/10 dark:border-white/10 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-flame/15 text-flame-text dark:text-flame-dark">
              <AlertTriangle className="h-7 w-7" aria-hidden="true" />
            </div>
            <h1 className="font-display text-2xl font-bold text-ink dark:text-dark-text">
              Something went off-menu
            </h1>
            <p className="mt-2 text-sm text-muted dark:text-dark-muted">
              We hit an unexpected rendering issue. You can retry this view or head back to the homepage.
            </p>
            {this.state.error?.message && (
              <p className="mt-3 rounded-[8px] bg-cream dark:bg-dark-elevated px-3 py-2 text-xs text-muted dark:text-dark-muted font-mono break-words">
                {this.state.error.message}
              </p>
            )}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-flame px-5 py-2.5 text-sm font-semibold text-ink hover:brightness-95 transition"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Try again
              </button>
              <a
                href="/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/15 dark:border-white/15 px-5 py-2.5 text-sm font-semibold text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/5 transition"
              >
                <Home className="h-4 w-4" aria-hidden="true" />
                Go home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
