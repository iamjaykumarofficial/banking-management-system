import { useState, useEffect, useRef } from 'react';
import { Menu, Bell, ChevronDown, CheckCheck, Sun, Moon } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchNotifications, markAllAsRead, markAsRead } from '../../redux/slices/notificationSlice';
import { useTheme } from '../../App';
import './Navbar.css';

const Navbar = ({ onMenuClick }) => {
  const dispatch = useDispatch();
  const { user } = useSelector(s => s.auth);
  const { notifications, unreadCount } = useSelector(s => s.notifications);
  const { theme, toggle } = useTheme();
  const [showNotif, setShowNotif] = useState(false);
  const notifRef = useRef(null);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  useEffect(() => { dispatch(fetchNotifications()); }, [dispatch]);

  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotif(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="topbar-menu-btn" onClick={onMenuClick} aria-label="Toggle menu">
          <Menu size={20} />
        </button>
        <div className="topbar-greeting">
          {greeting}, <strong>{user?.firstName}</strong> 👋
        </div>
      </div>

      <div className="topbar-right">

        {/* ── THEME TOGGLE ── */}
        <button
          onClick={toggle}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          style={{
            width: 36, height: 36,
            borderRadius: '50%',
            border: '1.5px solid var(--border, #e5e7eb)',
            background: theme === 'dark' ? 'rgba(251,191,36,0.08)' : 'var(--surface-sunken, #f1f5f9)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
            color: theme === 'dark' ? '#fbbf24' : '#64748b',
            transition: 'all .2s ease',
            flexShrink: 0,
          }}
        >
          {theme === 'dark' ? <Sun size={15} strokeWidth={2} /> : <Moon size={15} strokeWidth={2} />}
        </button>

        {/* ── NOTIFICATIONS ── */}
        <div ref={notifRef} style={{ position: 'relative' }}>
          <button className="topbar-icon-btn" aria-label="Notifications"
            onClick={() => setShowNotif(s => !s)} style={{ position: 'relative' }}>
            <Bell size={18} />
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute', top: 4, right: 4,
                background: '#ef4444', color: 'white', borderRadius: '50%',
                fontSize: '0.58rem', width: 15, height: 15,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700,
              }}>
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          {showNotif && (
            <div style={{
              position: 'absolute', right: 0, top: '110%', width: 320,
              background: 'var(--surface, #fff)',
              borderRadius: '16px',
              boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
              border: '1px solid var(--border, #e5e7eb)',
              zIndex: 1000, overflow: 'hidden',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderBottom: '1px solid var(--border, #e5e7eb)' }}>
                <span style={{ fontWeight: 600, color: 'var(--text-primary, #0f172a)', fontSize: '.875rem' }}>
                  Notifications
                  {unreadCount > 0 && (
                    <span style={{ background: '#ef4444', color: 'white', borderRadius: 99, padding: '1px 6px', fontSize: '.65rem', marginLeft: 7, fontWeight: 700 }}>
                      {unreadCount}
                    </span>
                  )}
                </span>
                {unreadCount > 0 && (
                  <button onClick={() => dispatch(markAllAsRead())}
                    style={{ background: 'none', border: 'none', color: 'var(--brand, #2563eb)', fontSize: '.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontWeight: 500 }}>
                    <CheckCheck size={13} /> Mark all read
                  </button>
                )}
              </div>
              <div style={{ maxHeight: 300, overflowY: 'auto' }}>
                {notifications.length === 0 ? (
                  <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-tertiary, #94a3b8)', fontSize: '.83rem' }}>
                    🔔 No notifications yet
                  </div>
                ) : notifications.map(n => (
                  <div key={n.id} onClick={() => !n.isRead && dispatch(markAsRead(n.id))}
                    style={{
                      padding: '12px 16px', borderBottom: '1px solid var(--border, #e5e7eb)',
                      background: n.isRead ? 'var(--surface, #fff)' : 'rgba(37,99,235,0.03)',
                      cursor: n.isRead ? 'default' : 'pointer',
                    }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <div>
                        <p style={{ fontWeight: n.isRead ? 500 : 600, fontSize: '.83rem', color: 'var(--text-primary, #0f172a)', marginBottom: 3 }}>{n.title}</p>
                        <p style={{ fontSize: '.75rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.5 }}>{n.message}</p>
                        <p style={{ fontSize: '.7rem', color: 'var(--text-tertiary, #94a3b8)', marginTop: 4 }}>
                          {new Date(n.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                      {!n.isRead && <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--brand, #2563eb)', flexShrink: 0, marginTop: 4 }} />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── PROFILE ── */}
        <Link to="/profile" className="topbar-profile">
          <div className="topbar-avatar">{user?.firstName?.[0]}{user?.lastName?.[0]}</div>
          <div className="topbar-user-info">
            <span className="topbar-name">{user?.firstName} {user?.lastName}</span>
            <span className="topbar-role">{user?.role === 'admin' ? 'Admin' : 'Customer'}</span>
          </div>
          <ChevronDown size={13} className="topbar-chevron" />
        </Link>
      </div>
    </header>
  );
};

export default Navbar;