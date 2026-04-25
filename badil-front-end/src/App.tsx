import { Navigate, Route, Routes } from 'react-router-dom'
import { AdminLayout } from './admin/AdminLayout'
import { OverviewPage } from './admin/pages/OverviewPage'
import { VerificationsPage } from './admin/pages/VerificationsPage'
import { DisputesPage } from './admin/pages/DisputesPage'
import { UserManagementPage } from './admin/pages/UserManagementPage'
import { AnalyticsPage } from './admin/pages/AnalyticsPage'
import { SettingsPage } from './admin/pages/SettingsPage'
import { HomePage } from './pages/HomePage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<OverviewPage />} />
        <Route path="verifications" element={<VerificationsPage />} />
        <Route path="disputes" element={<DisputesPage />} />
        <Route path="users" element={<UserManagementPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
