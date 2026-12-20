import type { RouteObject } from 'react-router-dom'
import { Layout } from './components/Layout'
import { EnquirePage } from './pages/EnquirePage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { TripDetailsPage } from './pages/TripDetailsPage'
import { TripsPage } from './pages/TripsPage'

/** The real route list, shared by the browser router and the tests. */
export const routes: RouteObject[] = [
  {
    path: '/',
    element: <Layout />,
    // A crash in any page still shows a friendly page, never a blank screen.
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'trips', element: <TripsPage /> },
      { path: 'trips/:slug', element: <TripDetailsPage /> },
      { path: 'enquire', element: <EnquirePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
