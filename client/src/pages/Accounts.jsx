import 'react';
import AccountList from '../components/accounts/AccountList';
import CreateAccount from '../components/accounts/CreateAccount';

const Accounts = () => {
  return (
    <div>
      <h2>My Accounts</h2>
      <CreateAccount />
      <hr />
      <AccountList />
    </div>
  );
};

export default Accounts;