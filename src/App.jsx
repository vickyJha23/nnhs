import { lazy } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'

// Home is eagerly loaded for the fastest first paint; every other page is code-split.
const About = lazy(() => import('./pages/About'))
const Academics = lazy(() => import('./pages/Academics'))
const Facilities = lazy(() => import('./pages/Facilities'))
const StudentLife = lazy(() => import('./pages/StudentLife'))
const Admissions = lazy(() => import('./pages/Admissions'))
const Gallery = lazy(() => import('./pages/Gallery'))
const News = lazy(() => import('./pages/News'))
const Contact = lazy(() => import('./pages/Contact'))
const StudentZone = lazy(() => import('./pages/StudentZone'))
const Legal = lazy(() => import('./pages/Legal'))
const NotFound = lazy(() => import('./pages/NotFound'))

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/academics', element: <Academics /> },
      { path: '/campus-facilities', element: <Facilities /> },
      { path: '/student-life', element: <StudentLife /> },
      { path: '/admissions', element: <Admissions /> },
      { path: '/gallery', element: <Gallery /> },
      { path: '/news', element: <News /> },
      { path: '/contact', element: <Contact /> },
      { path: '/student-zone', element: <StudentZone /> },
      { path: '/privacy-policy', element: <Legal kind="privacy" /> },
      { path: '/terms', element: <Legal kind="terms" /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
