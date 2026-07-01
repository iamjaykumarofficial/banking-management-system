import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Shield, LogOut } from 'lucide-react';
import { logout } from '../redux/slices/authSlice';

export default function Profile() {
  const { user } = useSelector(s => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const fullName = `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || 'User';
  const initials = `${user?.firstName?.[0] || ''}${user?.lastName?.[0] || ''}`.toUpperCase() || 'U';

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.75rem' }}>
        <h1 style={{ fontSize: '1.6rem', color: 'var(--navy-900)' }}>Profile</h1>
        <p style={{ color: 'var(--slate-500)', marginTop: '.25rem' }}>Manage your personal information</p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card card-pad" style={{ textAlign: 'center' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg,var(--navy-600),var(--gold-500))', display: 'grid', placeItems: 'center', color: 'white', fontWeight: 800, fontSize: '1.75rem', margin: '0 auto 1rem' }}>
            {initials}
          </div>
          <h3 style={{ color: 'var(--navy-900)' }}>{fullName}</h3>
          <p style={{ color: 'var(--slate-500)', fontSize: '.875rem', marginBottom: '1.5rem' }}>{user?.email}</p>
          <span className={`badge badge-${user?.role === 'admin' ? 'blue' : 'green'}`} style={{ margin: '0 auto', display: 'inline-flex' }}>
            <Shield size={11} /> {user?.role || 'Customer'}
          </span>
        </div>

        <div className="card card-pad">
          <div className="card-title" style={{ marginBottom: '1.25rem' }}>Personal Information</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {[
              { icon: User,   label: 'Full Name',    value: fullName },
              { icon: Mail,   label: 'Email',        value: user?.email },
              { icon: Phone,  label: 'Phone',        value: user?.phone || 'Not set' },
              { icon: Shield, label: 'Account Role', value: user?.role  || 'Customer' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '.85rem 1rem', background: 'var(--slate-50)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ width: 36, height: 36, background: 'rgba(29,78,216,.08)', borderRadius: 10, display: 'grid', placeItems: 'center', color: 'var(--navy-600)', flexShrink: 0 }}>
                  <Icon size={16} />
                </div>
                <div>
                  <div style={{ fontSize: '.72rem', color: 'var(--slate-400)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em' }}>{label}</div>
                  <div style={{ fontSize: '.9rem', fontWeight: 600, color: 'var(--navy-900)', textTransform: 'capitalize' }}>{value}</div>
                </div>
              </div>
            ))}
          </div>
          <button
            className="btn btn-danger btn-full"
            style={{ marginTop: '1.5rem' }}
            onClick={() => { dispatch(logout()); navigate('/login'); }}
          >
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}