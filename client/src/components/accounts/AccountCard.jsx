import { Eye, EyeOff, Copy } from 'lucide-react';
import { useState } from 'react';
import { formatCurrency } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './Accounts.css';

const AccountCard = ({ account }) => {
  const [showNum, setShowNum] = useState(false);
  const num = account.accountNumber;
  const displayed = showNum ? num : `•••• •••• ${num?.slice(-4)}`;

  const copy = () => { navigator.clipboard.writeText(num); toast.success('Account number copied!'); };

  const colors = { savings:'#1a56db', current:'#0694a2', fixed_deposit:'#6d28d9' };
  const bg = colors[account.accountType] || '#1a56db';

  return (
    <div className="bank-card" style={{ '--card-color': bg }}>
      <div className="bank-card-top">
        <div>
          <p className="bank-card-bank">NexaBank</p>
          <p className="bank-card-type">{account.accountType.replace('_',' ').toUpperCase()} ACCOUNT</p>
        </div>
        <div className="bank-card-chip">
          <div className="chip-inner"/>
        </div>
      </div>
      <div className="bank-card-number">
        <span>{displayed}</span>
        <div style={{ display:'flex', gap:6 }}>
          <button className="card-icon-btn" onClick={() => setShowNum(p => !p)}>{showNum ? <EyeOff size={14}/> : <Eye size={14}/>}</button>
          <button className="card-icon-btn" onClick={copy}><Copy size={14}/></button>
        </div>
      </div>
      <div className="bank-card-footer">
        <div>
          <p className="bank-card-label">Available Balance</p>
          <p className="bank-card-balance">{formatCurrency(account.balance)}</p>
        </div>
        <div style={{ textAlign:'right' }}>
          <p className="bank-card-label">IFSC Code</p>
          <p className="bank-card-ifsc">{account.ifscCode || 'BANK0001234'}</p>
        </div>
      </div>
    </div>
  );
};

export default AccountCard;

