import React, { Component, ErrorInfo, ReactNode } from 'react';
import { RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('UI ErrorBoundary caught error:', error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div className="min-h-[60vh] bg-[#F9F8F4] text-[#003366] flex items-center justify-center p-8">
        <div className="max-w-lg w-full bg-[#FFFFFF] border border-[#e6e2d8] rounded-[12px] p-8 space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#967330]">
            Portal Recovery
          </p>
          <h2 className="text-[22px] font-medium text-[#003366]">
            A section encountered a display error
          </h2>
          <p className="text-[14px] text-[#334e68] leading-relaxed">
            Your saved records remain intact. Reload the portal to restore this view.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="btn-heat cursor-pointer inline-flex items-center gap-2"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reload Portal</span>
          </button>
        </div>
      </div>
    );
  }
}
