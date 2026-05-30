import  { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyTransactions } from '../../redux/slices/transactionSlice';

const TransactionHistory = () => {
  const dispatch = useDispatch();
  const { transactions, loading } = useSelector((state) => state.transactions);
  useEffect(() => {
    dispatch(fetchMyTransactions());
  }, [dispatch]);

  if (loading) return <div>Loading...</div>;
  return (
    <div>
      <h4>Transaction History</h4>
      <table className="table table-striped">
        <thead><tr><th>Date</th><th>Type</th><th>Amount</th><th>From/To</th><th>Status</th></tr></thead>
        <tbody>
          {transactions.map(tx => (
            <tr key={tx._id}>
              <td>{new Date(tx.createdAt).toLocaleString()}</td>
              <td>{tx.type}</td>
              <td>${tx.amount}</td>
              <td>{tx.fromAccount || tx.toAccount || '-'}</td>
              <td>{tx.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionHistory;