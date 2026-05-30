import  { useState } from 'react';
import { useDispatch } from 'react-redux';
import { applyLoan } from '../../redux/slices/loanSlice';
import { toast } from 'react-toastify';

const ApplyLoan = () => {
  const [form, setForm] = useState({ amount: '', termMonths: '', purpose: '' });
  const dispatch = useDispatch();
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(applyLoan(form));
    if (!result.error) toast.success('Loan application submitted');
  };
  return (
    <div className="card">
      <div className="card-body">
        <h4>Apply for Loan</h4>
        <form onSubmit={handleSubmit}>
          <input type="number" name="amount" className="form-control mb-2" placeholder="Loan Amount" onChange={handleChange} required />
          <input type="number" name="termMonths" className="form-control mb-2" placeholder="Term (months)" onChange={handleChange} required />
          <input type="text" name="purpose" className="form-control mb-2" placeholder="Purpose" onChange={handleChange} required />
          <button type="submit" className="btn btn-primary">Apply</button>
        </form>
      </div>
    </div>
  );
};

export default ApplyLoan;