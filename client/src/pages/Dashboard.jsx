import { useSelector } from 'react-redux';
import UserDashboard  from '../components/dashboard/UserDashboard';
import AdminDashboard from '../components/dashboard/AdminDashboard';

export default function Dashboard() {
  const { user } = useSelector(s => s.auth);
  return user?.role === 'admin' ? <AdminDashboard /> : <UserDashboard />;
}