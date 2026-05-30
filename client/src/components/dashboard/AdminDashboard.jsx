import  { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllUsers } from '../../redux/slices/authSlice';
import StatisticsCard from './StatisticsCard';

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { users } = useSelector((state) => state.auth);
  useEffect(() => {
    dispatch(fetchAllUsers());
  }, [dispatch]);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div className="row mb-4">
        <StatisticsCard title="Total Users" value={users.length} color="primary" />
        <StatisticsCard title="Active Accounts" value="-" color="success" />
        <StatisticsCard title="Total Loans" value="-" color="warning" />
      </div>
      <h4>All Users</h4>
      <table className="table table-bordered">
        <thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead>
        <tbody>
          {users.map(user => (
            <tr key={user._id}><td>{user.name}</td><td>{user.email}</td><td>{user.role}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;