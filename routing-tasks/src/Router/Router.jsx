import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import HomePage from '../Pages/HomePage'
import AboutPage from '../Pages/AboutPage'
import LoginPage from '../Pages/LoginPage'
import DashboardPage from '../Pages/DashboardPage'
import ProfilePage from '../Pages/ProfilePage'
import AdminPage from '../Pages/AdminPage'
import NotFoundPage from '../Pages/NotFoundPage'
import UnAuthorizedPage from '../Pages/UnAuthorizedPage'

import ProtectedRoute from './ProtectedRoute'
import RoleBasedRoute from './RoleBasedRoute'

const router = createBrowserRouter([
  {
    index: true,
    element: <HomePage />
  },
  {
    path: '/about',
    element: <AboutPage />
  },
  {
    path: '/login',
    element: <LoginPage />
  },

  {
    element: <ProtectedRoute />,
    children: [
      {
        path: 'dashboard',
        element: <DashboardPage />,
        children: [
          {
            path: 'profile',
            element: <ProfilePage />
          },
          {
            element: <RoleBasedRoute allowedRoles={["admin"]} />,
            children: [
              {
                path: 'admin',
                element: <AdminPage />
              }
            ]
          }
        ]
      }
    ]
  },

  {
    path: 'unauthorized',
    element: <UnAuthorizedPage />
  },
  {
    path: '*',
    element: <NotFoundPage />
  }
])

export default function Router() {
  return <RouterProvider router={router} />
}