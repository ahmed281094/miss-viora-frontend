import { RouterProvider } from 'react-router-dom'
import { AppQueryProvider } from './lib/react-query'
import { router } from './routes'
import { ErrorBoundary } from './components/ErrorBoundary'

function App() {
  return (
    <ErrorBoundary>
      <AppQueryProvider>
        <RouterProvider router={router} />
      </AppQueryProvider>
    </ErrorBoundary>
  )
}

export default App
