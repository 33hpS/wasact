import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
  fallback?: (error: Error) => ReactNode
}

interface ErrorBoundaryState { hasError: boolean; error?: Error }

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Можно отправить лог на сервер
    // eslint-disable-next-line no-console
    console.error('[ErrorBoundary]', error, info)
  }

  render() {
    if (this.state.hasError && this.state.error) {
      if (this.props.fallback) return this.props.fallback(this.state.error)
      return (
        <div className="p-8 max-w-xl mx-auto text-center">
          <h1 className="text-2xl font-bold mb-4 text-red-600">Произошла ошибка</h1>
          <p className="text-gray-700 mb-4">Попробуйте обновить страницу. Если проблема повторяется — обратитесь к администратору.</p>
          <pre className="bg-red-50 text-red-700 text-xs p-4 rounded overflow-auto max-h-64 text-left">
            {this.state.error.message}
          </pre>
          <button onClick={() => location.reload()} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Перезагрузить</button>
        </div>
      )
    }
    return this.props.children
  }
}

export default ErrorBoundary
