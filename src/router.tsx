import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './components/auth/authContext'
import ProtectedRoute from './components/shared/ProtectedRoute'
import Layout from './components/layout/layout'
import CompanyPage from './pages/companyPage'
import MessengerPage from './pages/messengerPage'
import ProfilePage from './pages/profilePage'
import HelpPage from './pages/helpPage'
import LoginPage from './pages/loginPage'
import RegisterPage from './pages/registerPage'
import ProjectsPage from './pages/projectsPage'

function RoutesTree() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/login"
            element={
              <ProtectedRoute>
                <LoginPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/register"
            element={
              <ProtectedRoute>
                <RegisterPage />
              </ProtectedRoute>
            }
          />

          <Route element={<Layout />}>
            {' '}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <CompanyPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/company"
              element={
                <ProtectedRoute>
                  <CompanyPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/messenger"
              element={
                <ProtectedRoute>
                  <MessengerPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/help"
              element={
                <ProtectedRoute>
                  <HelpPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/projects"
              element={
                <ProtectedRoute>
                  <ProjectsPage />
                </ProtectedRoute>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
export default RoutesTree
