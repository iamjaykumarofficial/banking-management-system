import  { useState } from 'react';
import axios from '../../api/axios';
import { toast } from 'react-toastify';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/auth/forgot-password', { email });
      toast.success('Reset link sent to email');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    }
  };
  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card">
          <div className="card-body">
            <h4>Forgot Password</h4>
            <form onSubmit={handleSubmit}>
              <input type="email" className="form-control mb-2" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <button className="btn btn-primary w-100">Send Reset Link</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;