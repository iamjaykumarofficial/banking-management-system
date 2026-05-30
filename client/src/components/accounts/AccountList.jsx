import  { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyAccounts } from '../../redux/slices/accountSlice';
import AccountCard from './AccountCard';

const AccountList = () => {
  const dispatch = useDispatch();
  const { accounts, loading } = useSelector((state) => state.accounts);
  useEffect(() => {
    dispatch(fetchMyAccounts());
  }, [dispatch]);

  if (loading) return <div>Loading...</div>;
  return (
    <div className="row">
      {accounts.map(acc => <AccountCard key={acc._id} account={acc} />)}
    </div>
  );
};

export default AccountList;