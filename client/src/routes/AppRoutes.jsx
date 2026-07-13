import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  Home, Login, Register, Dashboard,
  Accounts, Transactions, Loans, Cards,
  Profile, NotFound, GiftVoucher
} from '../pages/index';
import ForgotPassword from '../components/auth/ForgotPassword';
import ProtectedRoute from './ProtectedRoute';
import AdminRoute     from './AdminRoute';

export default function AppRoutes() {
  const { user } = useSelector(s => s.auth);
  return (
    <Routes>
      {/* Public */}
      <Route path="/"                element={<Home />} />
      <Route path="/login"           element={user ? <Navigate to="/dashboard" /> : <Login />} />
      <Route path="/register"        element={user ? <Navigate to="/dashboard" /> : <Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Protected — user */}
      <Route path="/dashboard"    element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/accounts"     element={<ProtectedRoute><Accounts /></ProtectedRoute>} />
      <Route path="/transactions" element={<ProtectedRoute><Transactions /></ProtectedRoute>} />
      <Route path="/loans"        element={<ProtectedRoute><Loans /></ProtectedRoute>} />
      <Route path="/cards"        element={<ProtectedRoute><Cards /></ProtectedRoute>} />
      <Route path="/profile"      element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/vouchers"     element={<ProtectedRoute><GiftVoucher /></ProtectedRoute>} />

      {/* Protected — admin only */}
      <Route path="/admin" element={<ProtectedRoute><AdminRoute><Dashboard /></AdminRoute></ProtectedRoute>} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}