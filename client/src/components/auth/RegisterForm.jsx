import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../../redux/slices/authSlice';
import toast from 'react-hot-toast';
import { User, Mail, Lock, Phone, Eye, EyeOff, ArrowRight } from 'lucide-react';
import './AuthForms.css';

const RegisterForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector(s => s.auth);
  const [showPw, setShowPw] = useState(false);
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', password:'', phone:'' });

  const onChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async e => {
    e.preventDefault();
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
    const res = await dispatch(registerUser(form));
    if (registerUser.fulfilled.match(res)) {
      toast.success('Account created! A savings account has been opened for you.');
      navigate('/dashboard');
    } else {
      toast.error(res.payload || 'Registration failed');
    }
  };

  return (
    <div className="auth-card">
      <div className="auth-card-header">
        <h2>Open an account</h2>
        <p>Join thousands of NexaBank customers</p>
      </div>

      <form onSubmit={onSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">First Name</label>
            <div className="input-group">
              <span className="input-icon-left"><User size={16}/></span>
              <input name="firstName" type="text" value={form.firstName} onChange={onChange}
                className="form-control pl" placeholder="John" required/>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Last Name</label>
            <input name="lastName" type="text" value={form.lastName} onChange={onChange}
              className="form-control" placeholder="Doe" required/>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Email Address</label>
          <div className="input-group">
            <span className="input-icon-left"><Mail size={16}/></span>
            <input name="email" type="email" value={form.email} onChange={onChange}
              className="form-control pl" placeholder="you@example.com" required/>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Phone Number</label>
          <div className="input-group">
            <span className="input-icon-left"><Phone size={16}/></span>
            <input name="phone" type="tel" value={form.phone} onChange={onChange}
              className="form-control pl" placeholder="+91 98765 43210" required/>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <div className="input-group">
            <span className="input-icon-left"><Lock size={16}/></span>
            <input name="password" type={showPw ? 'text' : 'password'} value={form.password} onChange={onChange}
              className="form-control pl pr" placeholder="Min. 6 characters" required/>
            <button type="button" className="input-icon-right" onClick={() => setShowPw(p => !p)}>
              {showPw ? <EyeOff size={16}/> : <Eye size={16}/>}
            </button>
          </div>
        </div>

        <button type="submit" className="btn btn-primary btn-lg btn-full" disabled={loading}>
          {loading
            ? <span className="btn-loading-spinner"/>
            : <><span>Create Account</span><ArrowRight size={17}/></>}
        </button>
      </form>

      <div className="auth-footer-text">
        Already have an account? <Link to="/login">Sign in</Link>
      </div>
    </div>
  );
};

export default RegisterForm;