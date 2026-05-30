import  { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { register } from '../../redux/slices/authSlice';

const RegisterForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(register(formData));
    if (!result.error) navigate('/login');
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card shadow">
          <div className="card-body">
            <h3 className="card-title text-center mb-4">Register</h3>
            <form onSubmit={handleSubmit}>
              <input type="text" name="name" className="form-control mb-2" placeholder="Full Name" onChange={handleChange} required />
              <input type="email" name="email" className="form-control mb-2" placeholder="Email" onChange={handleChange} required />
              <input type="password" name="password" className="form-control mb-2" placeholder="Password" onChange={handleChange} required />
              <input type="text" name="phone" className="form-control mb-2" placeholder="Phone" onChange={handleChange} required />
              <button type="submit" className="btn btn-success w-100">Register</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;