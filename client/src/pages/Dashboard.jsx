import 'react';
import { useSelector } from 'react-redux';
import AdminDashboard from '../components/dashboard/AdminDashboard';
import UserDashboard from '../components/dashboard/UserDashboard';

const Dashboard = () => {
  const { userInfo } = useSelector((state) => state.auth);
  return userInfo?.role === 'admin' ? <AdminDashboard /> : <UserDashboard />;
};

export default Dashboard;