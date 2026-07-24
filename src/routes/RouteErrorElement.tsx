import { useRouteError } from 'react-router-dom'
import { ErrorPage } from '../pages/ErrorPage'

export function RouteErrorElement() {
  const error = useRouteError() as Error | undefined

  return <ErrorPage error={error ?? null} />
}
