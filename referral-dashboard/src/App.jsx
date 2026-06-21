import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Login from './pages/login_page'
import Dashboard from './pages/dashboard_page'
import ReferralDetails from './pages/referral_check'
import NotFound from './pages/notfound'
import ProtectedRoute from './components/ProtectedRoute'
import ProfilePage from './pages/profile_page'


function App() {
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={
          <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>} />
        <Route path="/referral/:id" element={<ProtectedRoute>
      <ReferralDetails />
      </ProtectedRoute>} />
        <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App