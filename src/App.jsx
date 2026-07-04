import { Routes, Route, Navigate } from 'react-router-dom'
import RootLayout from './layouts/RootLayout'
import AdminLayout from './layouts/AdminLayout'
import KitchenLayout from './layouts/KitchenLayout'
import ProtectedRoute from './router/ProtectedRoute'
import LandingPage from './pages/customer/LandingPage'
import MenuPage from './pages/customer/MenuPage'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage'
import ProfilePage from './pages/auth/ProfilePage'
import CartPage from './pages/cart/CartPage'
import CheckoutPage from './pages/cart/CheckoutPage'
import OrderConfirmationPage from './pages/cart/OrderConfirmationPage'
import KitchenDashboard from './pages/kitchen/KitchenDashboard'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import OrderManagementPage from './pages/admin/orders/OrderManagementPage'
import MenuControlPage from './pages/admin/menu/MenuControlPage'
import ProjectIntroPage from './pages/project/ProjectIntroPage'

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="menu" element={<MenuPage />} />
        <Route path="about" element={<ProjectIntroPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="forgot-password" element={<ForgotPasswordPage />} />
        <Route path="profile" element={
          <ProtectedRoute><ProfilePage /></ProtectedRoute>
        } />
        <Route path="cart" element={
          <ProtectedRoute><CartPage /></ProtectedRoute>
        } />
        <Route path="checkout" element={
          <ProtectedRoute><CheckoutPage /></ProtectedRoute>
        } />
        <Route path="order-confirmation/:orderId" element={
          <ProtectedRoute><OrderConfirmationPage /></ProtectedRoute>
        } />
      </Route>

      <Route path="kitchen" element={
        <ProtectedRoute roles={['kitchen', 'admin']}>
          <KitchenLayout />
        </ProtectedRoute>
      }>
        <Route index element={<KitchenDashboard />} />
      </Route>

      <Route path="admin" element={
        <ProtectedRoute roles={['admin']}>
          <AdminLayout />
        </ProtectedRoute>
      }>
        <Route index element={<AdminDashboardPage />} />
        <Route path="orders" element={<OrderManagementPage />} />
        <Route path="menu" element={<MenuControlPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
