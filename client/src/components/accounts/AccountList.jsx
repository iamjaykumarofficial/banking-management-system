import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Plus } from 'lucide-react';
import AccountCard from './AccountCard';
import Loader from '../common/Loader';
import Modal from '../common/Modal';
import OpenAccount from './OpenAccount';
import './Accounts.css';

const AccountList = () => {
  const { accounts, loading } = useSelector(s => s.accounts);
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.25rem' }}>
        <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}>
          <Plus size={15} /> Open New Account
        </button>
      </div>

      {loading ? (
        <Loader text="Loading accounts..."/>
      ) : !accounts.length ? (
        <div className="empty-state"><p>No accounts found. Create one to get started.</p></div>
      ) : (
        <div className="account-cards-grid">
          {accounts.map(account => (
            <AccountCard key={account.id} account={account} />
          ))}
        </div>
      )}

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Open New Account">
        <OpenAccount onSuccess={() => setShowModal(false)} />
      </Modal>
    </div>
  );
};

export default AccountList;