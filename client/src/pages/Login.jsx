import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../redux/slices/authSlice';   // ← Fixed import
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector(s => s.auth);

  const [form, setForm] = useState({ email: '', password: '' });
  const [show, setShow] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return toast.error('Fill all fields');

    try {
      await dispatch(loginUser(form)).unwrap();
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err?.message || 'Login failed');
    }
  };

  // Mouse spotlight effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePos({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
    };

    const container = document.getElementById('login-container');
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      return () => container.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  return (
    <div
      id="login-container"
      style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        fontFamily: "'Inter', -apple-system, sans-serif",
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@700;800;900&family=Inter:wght@400;500;600;700&display=swap');
        
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        
        .auth-inp {
          width: 100%; padding: 11px 14px; border: 1.5px solid #e2e8f0; border-radius: 10px;
          font-size: 14px; color: #0f172a; outline: none; background: #f8fafc;
          transition: all .15s;
        }
        .auth-inp:focus {
          border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37,99,235,0.1); background: #fff;
        }
        .auth-btn {
          width: 100%; padding: 12px; border-radius: 10px; background: #0f172a; color: white;
          border: none; font-size: 14.5px; font-weight: 600; cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          transition: all .2s;
        }
        .auth-btn:hover { background: #1e293b; transform: translateY(-1px); box-shadow: 0 4px 16px rgba(0,0,0,0.2); }
        .auth-btn:disabled { opacity: .6; cursor: not-allowed; transform: none; }

        /* Mouse Spotlight Glow */
        .glow-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle 500px at var(--mouse-x) var(--mouse-y), 
            rgba(59, 130, 246, 0.15) 0%, transparent 60%);
          pointer-events: none;
          z-index: 1;
          opacity: 0.6;
          transition: opacity 0.1s;
        }

        @media(max-width:768px) {
          .left-panel { display: none !important; }
          .auth-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* LEFT PANEL */}
      <div className="left-panel" style={{
        background: '#07070e',
        display: 'flex',
        flexDirection: 'column',
        padding: '44px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Existing glows + grid */}
        <div style={{ position: 'absolute', top: '8%', left: '8%', width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.2) 0%, transparent 70%)', filter: 'blur(60px)' }} />
        <div style={{ position: 'absolute', bottom: '5%', right: '-5%', width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)', filter: 'blur(60px)' }} />
        
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(59,130,246,0.04) 1px,transparent 1px), linear-gradient(90deg,rgba(59,130,246,0.04) 1px,transparent 1px)', backgroundSize: '40px 40px' }} />

        {/* Logo & Content (same as before) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, position: 'relative', zIndex: 2 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#2563eb,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, boxShadow: '0 0 20px rgba(37,99,235,0.4)' }}>🏦</div>
          <span style={{ color: 'white', fontWeight: 700, fontSize: '1.05rem', fontFamily: "'Sora',sans-serif" }}>NexaBank</span>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', zIndex: 2, maxWidth: 360 }}>
          {/* ... your existing hero text and mock card ... */}
          {/* (Keeping it exactly as you had for now) */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)', borderRadius: 99, padding: '4px 12px', marginBottom: 22, width: 'fit-content' }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#34d399' }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: '#60a5fa', letterSpacing: '.06em', textTransform: 'uppercase' }}>Secure Banking Platform</span>
          </div>

          <h1 style={{ fontFamily: "'Sora',sans-serif", fontSize: '2.1rem', fontWeight: 900, color: 'white', lineHeight: 1.1, letterSpacing: '-.025em', marginBottom: 14 }}>
            Your finances,<br />
            <span style={{ background: 'linear-gradient(90deg,#60a5fa,#a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>beautifully simple.</span>
          </h1>

          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)', lineHeight: 1.75, marginBottom: 32 }}>
            Manage accounts, transfers, loans and investments — all in one place, secured with bank-grade encryption.
          </p>

          {/* Mock Card */}
          <div style={{ background: 'linear-gradient(135deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: '18px 20px', backdropFilter: 'blur(10px)', animation: 'float 5s ease-in-out infinite' }}>
            {/* ... mock card content ... */}
            <p style={{ fontFamily: "'Sora',sans-serif", fontSize: '1.65rem', fontWeight: 900, color: 'white', letterSpacing: '-.02em' }}>₹2,45,820.50</p>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL - FORM */}
      <div style={{ background: '#ffffff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px 40px', position: 'relative' }}>
        <div className="glow-overlay" style={{
          '--mouse-x': `${mousePos.x}%`,
          '--mouse-y': `${mousePos.y}%`
        }} />

        <Link to="/" style={{ position: 'absolute', top: 22, left: 24, fontSize: 12.5, color: '#94a3b8', textDecoration: 'none' }}>
          ← Back to home
        </Link>

        <div style={{ width: '100%', maxWidth: 360, position: 'relative', zIndex: 2 }}>
          {/* Form content (same as yours) */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'linear-gradient(135deg,#2563eb,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, marginBottom: 16 }}>🏦</div>
            <h2 style={{ fontFamily: "'Sora',sans-serif", fontSize: '1.55rem', fontWeight: 800, color: '#0f172a' }}>Sign in</h2>
            <p style={{ fontSize: 13.5, color: '#64748b' }}>Enter your credentials to access your account</p>
          </div>

          <form onSubmit={submit}>
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: 'block', fontSize: 12.5, fontWeight: 500, color: '#475569', marginBottom: 6 }}>Email address</label>
              <input type="email" className="auth-inp" placeholder="you@example.com" value={form.email} onChange={set('email')} />
            </div>

            <div style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <label style={{ fontSize: 12.5, fontWeight: 500, color: '#475569' }}>Password</label>
                <Link to="/forgot-password" style={{ fontSize: 12, color: '#2563eb' }}>Forgot?</Link>
              </div>
              <div style={{ position: 'relative' }}>
                <input
                  type={show ? 'text' : 'password'}
                  className="auth-inp"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={set('password')}
                  style={{ paddingRight: 42 }}
                />
                <button type="button" onClick={() => setShow(!show)} style={{ position: 'absolute', right: 13, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none' }}>
                  {show ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? (
                <>Signing in…</>
              ) : (
                <>Continue <ArrowRight size={15} /></>
              )}
            </button>
          </form>

          {/* Rest of your form (divider, register link, etc.) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0' }}>
            <div style={{ flex: 1, height: 1, background: '#f1f5f9' }} />
            <span style={{ fontSize: 11.5, color: '#cbd5e1' }}>New to NexaBank?</span>
            <div style={{ flex: 1, height: 1, background: '#f1f5f9' }} />
          </div>

          <Link to="/register" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', padding: '11px', borderRadius: 10, background: '#f8fafc', border: '1.5px solid #e2e8f0', color: '#374151', textDecoration: 'none' }}>
            Create an account →
          </Link>
        </div>
      </div>
    </div>
  );
}