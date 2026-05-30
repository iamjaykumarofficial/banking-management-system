import  { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createAccount } from '../../redux/slices/accountSlice';
import { toast } from 'react-toastify';

const CreateAccount = () => {
  const [type, setType] = useState('Savings');
  const dispatch = useDispatch();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(createAccount({ type }));
    if (!result.error) toast.success('Account created successfully');
  };
  return (
    <div className="card">
      <div className="card-body">
        <h4>Open New Account</h4>
        <form onSubmit={handleSubmit}>
          <select className="form-select mb-2" value={type} onChange={(e) => setType(e.target.value)}>
            <option>Savings</option>
            <option>Current</option>
          </select>
          <button type="submit" className="btn btn-primary">Create Account</button>
        </form>
      </div>
    </div>
  );
};

export default CreateAccount;