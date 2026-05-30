import  { useState } from 'react';
import { useDispatch } from 'react-redux';
import { depositMoney } from '../../redux/slices/transactionSlice';
import { toast } from 'react-toastify';

const Deposit = () => {
  const [accountNumber, setAccountNumber] = useState('');
  const [amount, setAmount] = useState('');
  const dispatch = useDispatch();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(depositMoney({ accountNumber, amount }));
    if (!result.error) toast.success('Deposit successful');
  };
  return (
    <div className="card">
      <div className="card-body">
        <h4>Deposit Money</h4>
        <form onSubmit={handleSubmit}>
          <input type="text" className="form-control mb-2" placeholder="Account Number" value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} required />
          <input type="number" className="form-control mb-2" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} required />
          <button type="submit" className="btn btn-success">Deposit</button>
        </form>
      </div>
    </div>
  );
};

export default Deposit;