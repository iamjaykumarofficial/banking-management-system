import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../redux/slices/authSlice';
import { Eye, EyeOff, UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleChange = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      return toast.error('All fields are required');
    }
    if (form.password !== form.confirmPassword) {
      return toast.error('Passwords do not match');
    }
    if (form.password.length < 6) {
      return toast.error('Password must be at least 6 characters');
    }

    try {
      await dispatch(registerUser(form)).unwrap();
      toast.success('Account created successfully! 🎉');
      navigate('/login');
    } catch (err) {
      toast.error(err?.message || 'Registration failed. Try again.');
    }
  };

  // Mouse Spotlight
  useEffect(() => {
    const container = document.getElementById('register-container');
    if (!container) return;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePos({
        x: Math.max(0, Math.min(100, x)),
        y: Math.max(0, Math.min(100, y))
      });
    };

    container.addEventListener('mousemove', handleMouseMove);
    return () => container.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div id="register-container" style={{
      minHeight: '100vh',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@700;800;900&family=Inter:wght@400;500;600;700&display=swap');
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }

        .auth-inp { 
          width:100%; padding:11px 14px; border:1.5px solid #e2e8f0; border-radius:10px; 
          font-size:14px; background:#f8fafc; transition:all .15s; 
        }
        .auth-inp:focus { 
          border-color:#2563eb; box-shadow:0 0 0 3px rgba(37,99,235,0.1); background:#fff; 
        }
        .auth-btn { 
          width:100%; padding:12px; border-radius:10px; background:#0f172a; color:white; 
          border:none; font-weight:600; cursor:pointer; display:flex; align-items:center; 
          justify-content:center; gap:8px; transition:all .2s; 
        }
        .auth-btn:hover:not(:disabled) { 
          background:#1e293b; transform:translateY(-1px); 
        }
        .auth-btn:disabled { opacity: 0.7; cursor: not-allowed; }

        .glow-overlay {
          position: absolute; inset: 0;
          background: radial-gradient(circle 500px at var(--mouse-x) var(--mouse-y), rgba(59, 130, 246, 0.18) 0%, transparent 65%);
          pointer-events: none; z-index: 1; opacity: 0.75;
        }
      `}</style>

      {/* Left Brand Panel */}
      <div className="left-panel" style={{ background: '#07070e', padding: '44px', position: 'relative', color: 'white' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(59,130,246,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(59,130,246,0.04) 1px,transparent 1px)', backgroundSize: '40px 40px' }} />
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 40 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#2563eb,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🏦</div>
          <span style={{ fontWeight: 700, fontSize: '1.05rem' }}>NexaBank</span>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h1 style={{ fontFamily: "'Sora',sans-serif", fontSize: '2.1rem', fontWeight: 900, lineHeight: 1.1 }}>
            Join NexaBank.<br />Banking, <span style={{ background: 'linear-gradient(90deg,#60a5fa,#a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>reimagined.</span>
          </h1>
          <p style={{ color: '#94a3b8', marginTop: 16, fontSize: '1.05rem' }}>Secure. Modern. Instant.</p>
        </div>
      </div>

      {/* Right Form Panel */}
      <div style={{ background: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 40px', position: 'relative' }}>
        <div className="glow-overlay" style={{ '--mouse-x': `${mousePos.x}%`, '--mouse-y': `${mousePos.y}%` }} />

        <div style={{ width: '100%', maxWidth: 360, position: 'relative', zIndex: 2 }}>
          <div style={{ marginBottom: 32 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: 'linear-gradient(135deg,#2563eb,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, marginBottom: 16 }}>🏦</div>
            <h2 style={{ fontSize: '1.65rem', fontWeight: 800 }}>Create Account</h2>
            <p style={{ color: '#64748b', marginTop: 4 }}>Get started in under 60 seconds</p>
          </div>

          <form onSubmit={submit}>
            <div className="form-group" style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, color: '#334155' }}>Full Name</label>
              <input type="text" className="auth-inp" placeholder="Aarav Sharma" value={form.name} onChange={handleChange('name')} required />
            </div>

            <div className="form-group" style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, color: '#334155' }}>Email address</label>
              <input type="email" className="auth-inp" placeholder="you@example.com" value={form.email} onChange={handleChange('email')} required />
            </div>

            <div className="form-group" style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, color: '#334155' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  className="auth-inp" 
                  placeholder="••••••••" 
                  value={form.password} 
                  onChange={handleChange('password')} 
                  style={{ paddingRight: 48 }} 
                  required 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, color: '#334155' }}>Confirm Password</label>
              <input type="password" className="auth-inp" placeholder="••••••••" value={form.confirmPassword} onChange={handleChange('confirmPassword')} required />
            </div>

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? 'Creating Account...' : <>Create Account <UserPlus size={18} /></>}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 24, color: '#64748b' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#2563eb', fontWeight: 500 }}>Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
}