import 'react';

const AccountCard = ({ account }) => {
  return (
    <div className="col-md-4 mb-3">
      <div className="card">
        <div className="card-body">
          <h5 className="card-title">Account: {account.accountNumber}</h5>
          <p className="card-text">Type: {account.type}</p>
          <p className="card-text">Balance: ${account.balance}</p>
          <p className="card-text">Status: {account.status}</p>
        </div>
      </div>
    </div>
  );
};

export default AccountCard;