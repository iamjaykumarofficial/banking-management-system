import  { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyAccounts } from '../../redux/slices/accountSlice';
import { fetchMyTransactions } from '../../redux/slices/transactionSlice';
import StatisticsCard from './StatisticsCard';

const UserDashboard = () => {
  const dispatch = useDispatch();
  const { accounts } = useSelector((state) => state.accounts);
  const { transactions } = useSelector((state) => state.transactions);
  const { userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchMyAccounts());
    dispatch(fetchMyTransactions());
  }, [dispatch]);

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);
  const recentTx = transactions.slice(0, 5);

  return (
    <div>
      <h2>Welcome, {userInfo?.name}</h2>
      <div className="row mb-4">
        <StatisticsCard title="Total Balance" value={`$${totalBalance}`} color="info" />
        <StatisticsCard title="Total Accounts" value={accounts.length} color="success" />
        <StatisticsCard title="Recent Transactions" value={transactions.length} color="warning" />
      </div>
      <h4>Recent Transactions</h4>
      <table className="table table-sm">
        <thead><tr><th>Type</th><th>Amount</th><th>Date</th></tr></thead>
        <tbody>
          {recentTx.map(tx => (
            <tr key={tx._id}><td>{tx.type}</td><td>${tx.amount}</td><td>{new Date(tx.createdAt).toLocaleDateString()}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserDashboard;