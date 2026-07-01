import { useState, useEffect, useRef } from 'react';
import { Menu, Bell, ChevronDown, CheckCheck } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchNotifications, markAllAsRead, markAsRead } from '../../redux/slices/notificationSlice';
import './Navbar.css';

const Navbar = ({ onMenuClick }) => {
  const dispatch = useDispatch();
  const { user } = useSelector(s => s.auth);
  const { notifications, unreadCount } = useSelector(s => s.notifications);
  const [showNotif, setShowNotif] = useState(false);
  const notifRef = useRef(null);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  // बाहर click करने पर dropdown बंद हो
  useEffect(() => {
    const handleClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotif(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleMarkAllRead = () => {
    dispatch(markAllAsRead());
  };

  const handleMarkRead = (id) => {
    dispatch(markAsRead(id));
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="topbar-menu-btn" onClick={onMenuClick} aria-label="Toggle menu">
          <Menu size={20} />
        </button>
        <div className="topbar-greeting">
          <span>{greeting}, <strong>{user?.firstName}</strong> 👋</span>
        </div>
      </div>

      <div className="topbar-right">
        {/* Notification Bell */}
        <div ref={notifRef} style={{ position: 'relative' }}>
          <button
            className="topbar-icon-btn"
            aria-label="Notifications"
            onClick={() => setShowNotif(s => !s)}
            style={{ position: 'relative' }}
          >
            <Bell size={19} />
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute', top: 4, right: 4,
                background: '#ef4444', color: 'white',
                borderRadius: '50%', fontSize: '0.6rem',
                width: 16, height: 16,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 700, lineHeight: 1,
              }}>
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          {/* Notification Dropdown */}
          {showNotif && (
            <div style={{
              position: 'absolute', right: 0, top: '110%',
              width: 340, background: 'white',
              borderRadius: 'var(--radius-md)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
              border: '1px solid var(--slate-200)',
              zIndex: 1000, overflow: 'hidden',
            }}>
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.25rem', borderBottom: '1px solid var(--slate-100)' }}>
                <span style={{ fontWeight: 700, color: 'var(--navy-900)', fontSize: '.95rem' }}>
                  Notifications {unreadCount > 0 && <span style={{ background: '#ef4444', color: 'white', borderRadius: 20, padding: '1px 7px', fontSize: '.7rem', marginLeft: 6 }}>{unreadCount}</span>}
                </span>
                {unreadCount > 0 && (
                  <button onClick={handleMarkAllRead} style={{ background: 'none', border: 'none', color: 'var(--navy-500)', fontSize: '.78rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontWeight: 600 }}>
                    <CheckCheck size={14} /> Mark all read
                  </button>
                )}
              </div>

              {/* List */}
              <div style={{ maxHeight: 320, overflowY: 'auto' }}>
                {notifications.length === 0 ? (
                  <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--slate-400)', fontSize: '.875rem' }}>
                    🔔 No notifications yet
                  </div>
                ) : (
                  notifications.map(n => (
                    <div
                      key={n.id}
                      onClick={() => !n.isRead && handleMarkRead(n.id)}
                      style={{
                        padding: '1rem 1.25rem',
                        borderBottom: '1px solid var(--slate-50)',
                        background: n.isRead ? 'white' : 'rgba(29,78,216,.04)',
                        cursor: n.isRead ? 'default' : 'pointer',
                        transition: 'background .15s',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                        <div>
                          <div style={{ fontWeight: n.isRead ? 500 : 700, fontSize: '.85rem', color: 'var(--navy-900)', marginBottom: '.25rem' }}>
                            {n.title}
                          </div>
                          <div style={{ fontSize: '.78rem', color: 'var(--slate-500)', lineHeight: 1.5 }}>
                            {n.message}
                          </div>
                          <div style={{ fontSize: '.7rem', color: 'var(--slate-400)', marginTop: '.35rem' }}>
                            {new Date(n.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                          </div>
                        </div>
                        {!n.isRead && (
                          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#3b82f6', flexShrink: 0, marginTop: 4 }} />
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <Link to="/profile" className="topbar-profile">
          <div className="topbar-avatar">
            {user?.firstName?.[0]}{user?.lastName?.[0]}
          </div>
          <div className="topbar-user-info">
            <span className="topbar-name">{user?.firstName} {user?.lastName}</span>
            <span className="topbar-role">{user?.role === 'admin' ? 'Admin' : 'Customer'}</span>
          </div>
          <ChevronDown size={14} className="topbar-chevron" />
        </Link>
      </div>
    </header>
  );
};

export default Navbar;