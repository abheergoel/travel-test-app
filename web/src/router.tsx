import { createBrowserRouter } from 'react-router-dom'
import { routes } from './routes'

// Served at the domain root. For a sub-path, set `basename` here and `base` in vite.config.ts together.
export const router = createBrowserRouter(routes)
