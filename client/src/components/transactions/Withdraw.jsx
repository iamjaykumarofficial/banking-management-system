import  { useState } from 'react';
import { useDispatch } from 'react-redux';
import { withdrawMoney } from '../../redux/slices/transactionSlice';
import { toast } from 'react-toastify';

const Withdraw = () => {
  const [accountNumber, setAccountNumber] = useState('');
  const [amount, setAmount] = useState('');
  const dispatch = useDispatch();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(withdrawMoney({ accountNumber, amount }));
    if (!result.error) toast.success('Withdrawal successful');
  };
  return (
    <div className="card">
      <div className="card-body">
        <h4>Withdraw Money</h4>
        <form onSubmit={handleSubmit}>
          <input type="text" className="form-control mb-2" placeholder="Account Number" value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} required />
          <input type="number" className="form-control mb-2" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} required />
          <button type="submit" className="btn btn-danger">Withdraw</button>
        </form>
      </div>
    </div>
  );
};

export default Withdraw;