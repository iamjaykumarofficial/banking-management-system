import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Send, PlusCircle, MinusCircle, QrCode } from 'lucide-react';
import TransactionHistory from '../components/transactions/TransactionHistory';
import TransferMoney      from '../components/transactions/TransferMoney';
import { Deposit }        from '../components/transactions/Deposit';
import Withdraw from '../components/transactions/Withdraw';
import ReceiveMoney       from '../components/transactions/ReceiveMoney';
import Modal              from '../components/common/Modal';
import { fetchAccounts }  from '../redux/slices/accountSlice';

export default function Transactions() {
  const [modal, setModal] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchAccounts());
  }, [dispatch]);

  return (
    <div>
      <div style={{ background: 'white', borderBottom: '1px solid var(--slate-200)', padding: '.75rem 2.5rem', display: 'flex', gap: '.75rem' }}>
        {[
          { key: 'transfer', icon: Send,        label: 'New Transfer',  cls: 'btn-primary' },
          { key: 'receive',  icon: QrCode,      label: 'Receive Money', cls: 'btn-outline' },
          { key: 'deposit',  icon: PlusCircle,  label: 'Deposit',       cls: 'btn-outline' },
          { key: 'withdraw', icon: MinusCircle, label: 'Withdraw',      cls: 'btn-outline' },
        ].map(({ key, icon: Icon, label, cls }) => (
          <button key={key} className={`btn ${cls} btn-sm`} onClick={() => setModal(key)}>
            <Icon size={15} /> {label}
          </button>
        ))}
      </div>

      <TransactionHistory />

      <Modal isOpen={modal === 'transfer'} onClose={() => setModal(null)} title="Money Transfer">
        <TransferMoney onSuccess={() => setModal(null)} />
      </Modal>
       <Modal isOpen={modal === 'receive'} onClose={() => setModal(null)} title="Receive Money">
        <ReceiveMoney />
      </Modal>
      <Modal isOpen={modal === 'deposit'}  onClose={() => setModal(null)} title="Cash Deposit">
        <Deposit  onSuccess={() => setModal(null)} />
      </Modal>
      <Modal isOpen={modal === 'withdraw'} onClose={() => setModal(null)} title="Cash Withdrawal">
        <Withdraw onSuccess={() => setModal(null)} />
      </Modal>
    </div>
  );
}