import 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="bg-light border-end" style={{ width: '250px', height: '100vh' }}>
      <div className="list-group list-group-flush">
        <Link to="/dashboard" className="list-group-item list-group-item-action">Dashboard</Link>
        <Link to="/accounts" className="list-group-item list-group-item-action">My Accounts</Link>
        <Link to="/transactions" className="list-group-item list-group-item-action">Transactions</Link>
        <Link to="/loans" className="list-group-item list-group-item-action">Loans</Link>
        <Link to="/profile" className="list-group-item list-group-item-action">Profile</Link>
      </div>
    </div>
  );
};

export default Sidebar;