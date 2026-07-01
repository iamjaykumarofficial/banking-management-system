import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../../redux/slices/authSlice';
import toast from 'react-hot-toast';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import './AuthForms.css';

const LoginForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector(s => s.auth);
  const [showPw, setShowPw] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });

  const onChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async e => {
    e.preventDefault();
    if (!form.email || !form.password) return toast.error('Please fill all fields');
    const res = await dispatch(loginUser(form));
    if (loginUser.fulfilled.match(res)) {
      toast.success('Welcome back!');
      navigate('/dashboard');
    } else {
      toast.error(res.payload || 'Login failed');
    }
  };

  return (
    <div className="auth-card">
      <div className="auth-card-header">
        <h2>Sign in</h2>
        <p>Welcome back to NexaBank</p>
      </div>

      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <div className="input-group">
            <span className="input-icon-left"><Mail size={16}/></span>
            <input name="email" type="email" value={form.email} onChange={onChange}
              className="form-control pl" placeholder="you@example.com" required autoComplete="email"/>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <div className="input-group">
            <span className="input-icon-left"><Lock size={16}/></span>
            <input name="password" type={showPw ? 'text' : 'password'} value={form.password} onChange={onChange}
              className="form-control pl pr" placeholder="Enter your password" required autoComplete="current-password"/>
            <button type="button" className="input-icon-right" onClick={() => setShowPw(p => !p)}>
              {showPw ? <EyeOff size={16}/> : <Eye size={16}/>}
            </button>
          </div>
        </div>

        <button type="submit" className="btn btn-primary btn-lg btn-full" disabled={loading}>
          {loading
            ? <span className="btn-loading-spinner" />
            : <><span>Sign In</span><ArrowRight size={17}/></>}
        </button>
      </form>

      <div className="auth-footer-text">
        Don't have an account? <Link to="/register">Create one</Link>
      </div>

      <div className="demo-box">
        <p className="demo-box-title">Demo credentials</p>
        <div className="demo-row"><span className="demo-label">Admin</span><span className="demo-cred">admin@nexabank.com / admin123</span></div>
        <div className="demo-row"><span className="demo-label">User</span><span className="demo-cred">user@nexabank.com / user123</span></div>
      </div>
    </div>
  );
};

export default LoginForm;