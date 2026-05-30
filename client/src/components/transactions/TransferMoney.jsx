import  { useState } from 'react';
import { useDispatch } from 'react-redux';
import { transferFunds } from '../../redux/slices/transactionSlice';
import { toast } from 'react-toastify';

const TransferMoney = () => {
  const [form, setForm] = useState({ fromAccount: '', toAccount: '', amount: '' });
  const dispatch = useDispatch();
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(transferFunds(form));
    if (!result.error) toast.success('Transfer successful');
  };
  return (
    <div className="card">
      <div className="card-body">
        <h4>Transfer Money</h4>
        <form onSubmit={handleSubmit}>
          <input type="text" name="fromAccount" className="form-control mb-2" placeholder="Your Account Number" onChange={handleChange} required />
          <input type="text" name="toAccount" className="form-control mb-2" placeholder="Recipient Account Number" onChange={handleChange} required />
          <input type="number" name="amount" className="form-control mb-2" placeholder="Amount" onChange={handleChange} required />
          <button type="submit" className="btn btn-warning">Transfer</button>
        </form>
      </div>
    </div>
  );
};

export default TransferMoney;