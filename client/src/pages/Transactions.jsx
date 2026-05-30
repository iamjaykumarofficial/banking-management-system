import 'react';
import Deposit from '../components/transactions/Deposit';
import Withdraw from '../components/transactions/Withdraw';
import TransferMoney from '../components/transactions/TransferMoney';
import TransactionHistory from '../components/transactions/TransactionHistory';

const Transactions = () => {
  return (
    <div>
      <h2>Transactions</h2>
      <div className="row">
        <div className="col-md-4"><Deposit /></div>
        <div className="col-md-4"><Withdraw /></div>
        <div className="col-md-4"><TransferMoney /></div>
      </div>
      <hr />
      <TransactionHistory />
    </div>
  );
};

export default Transactions;