import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../redux/slices/authSlice';
import toast from 'react-hot-toast';
import { LayoutDashboard, CreditCard, ArrowLeftRight, FileText, User, LogOut, Building2, Shield, X, ChevronRight, Gift} from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector(s => s.auth);

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const navItems = [
    { to: '/dashboard',    icon: <LayoutDashboard size={18}/>, label: 'Dashboard' },
    { to: '/accounts',     icon: <CreditCard size={18}/>,      label: 'My Accounts' },
    { to: '/transactions', icon: <ArrowLeftRight size={18}/>,  label: 'Transactions' },
    { to: '/loans',        icon: <FileText size={18}/>,        label: 'Loans' },
    { to: '/vouchers',     icon: <Gift size={18}/>,            label: 'Vouchers' },
    { to: '/profile',      icon: <User size={18}/>,            label: 'Profile' },
  ];
  if (user?.role === 'admin') {
    navItems.push({ to: '/admin', icon: <Shield size={18}/>, label: 'Admin Panel', badge: 'ADMIN' });
  }

  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} />}
      <aside className={`sidebar${isOpen ? ' open' : ''}`}>
        <div className="sidebar-logo">
          <div className="logo-icon-wrap"><Building2 size={22} /></div>
          <div>
            <span className="logo-name">NexaBank</span>
            <span className="logo-tag">Personal Banking</span>
          </div>
          <button className="sidebar-close-btn" onClick={onClose}><X size={18}/></button>
        </div>

        <div className="sidebar-profile">
          <div className="profile-avatar">
            {user?.firstName?.[0]}{user?.lastName?.[0]}
          </div>
          <div className="profile-info">
            <p className="profile-name">{user?.firstName} {user?.lastName}</p>
            <p className="profile-role">{user?.role === 'admin' ? 'Administrator' : 'Account Holder'}</p>
          </div>
        </div>

        <div className="sidebar-section-label">NAVIGATION</div>
        <nav className="sidebar-nav">
          {navItems.map(item => (
            <NavLink key={item.to} to={item.to} onClick={onClose}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              <span className="nav-link-icon">{item.icon}</span>
              <span className="nav-link-label">{item.label}</span>
              {item.badge && <span className="nav-badge">{item.badge}</span>}
              <ChevronRight size={14} className="nav-chevron" />
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">
            <LogOut size={17} />
            <span>Sign Out</span>
          </button>
          <p className="sidebar-version">NexaBank v1.0 · Secure Banking</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;