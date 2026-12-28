import { Component, type ErrorInfo, type ReactNode } from 'react'
import { clinic } from '../data/clinic.ts'
import { PrimaryAnchor } from './PrimaryLink.tsx'

type ErrorBoundaryProps = {
  children: ReactNode
}

type ErrorBoundaryState = {
  hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    document.title = `Something went wrong · ${clinic.name}`
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-dvh items-center bg-white px-4 py-16 text-ink">
          <div className="mx-auto w-full max-w-lg">
            <h1 className="text-4xl leading-tight">Something went wrong</h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              This page did not load properly. You can return home and try again.
            </p>
            <div className="mt-8">
              <PrimaryAnchor href="/">Back to home</PrimaryAnchor>
            </div>
          </div>
        </main>
      )
    }

    return this.props.children
  }
}
