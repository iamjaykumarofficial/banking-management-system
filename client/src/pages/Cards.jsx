import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import DebitCard  from '../components/cards/DebitCard';
import CreditCard from '../components/cards/CreditCard';
import axios      from '../api/axios';
import toast      from 'react-hot-toast';

export default function Cards() {
  const { user }         = useSelector(s => s.auth);
  const [cards, setCards]       = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    axios.get('/cards')
      .then(r => setCards(r.data.cards || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleFreeze   = async (card) => {
    await axios.put(`/cards/${card._id}/freeze`);
    setCards(cs => cs.map(c => c._id === card._id ? { ...c, status: 'frozen' } : c));
    toast.success('Card frozen');
  };
  const handleUnfreeze = async (card) => {
    await axios.put(`/cards/${card._id}/unfreeze`);
    setCards(cs => cs.map(c => c._id === card._id ? { ...c, status: 'active' } : c));
    toast.success('Card unfrozen');
  };

  const debitCards  = cards.filter(c => c.cardType === 'debit');
  const creditCards = cards.filter(c => c.cardType === 'credit');

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.75rem' }}>
        <h1 style={{ fontSize: '1.6rem', color: 'var(--navy-900)' }}>My Cards</h1>
        <p style={{ color: 'var(--slate-500)', marginTop: '.25rem' }}>Manage your debit and credit cards</p>
      </div>

      {loading ? (
        <p style={{ color: 'var(--slate-400)', textAlign: 'center', padding: '3rem' }}>Loading cards…</p>
      ) : (
        <div className="grid-2">
          <div>
            <h3 style={{ marginBottom: '1rem', color: 'var(--navy-900)' }}>Debit Cards</h3>
            {debitCards.length > 0
              ? debitCards.map(c => <DebitCard  key={c._id} card={c} onFreeze={handleFreeze} onUnfreeze={handleUnfreeze} />)
              : <DebitCard  card={{ userId: { name: user?.name } }} onFreeze={() => toast('Demo mode')} onUnfreeze={() => {}} />
            }
          </div>
          <div>
            <h3 style={{ marginBottom: '1rem', color: 'var(--navy-900)' }}>Credit Cards</h3>
            {creditCards.length > 0
              ? creditCards.map(c => <CreditCard key={c._id} card={c} onFreeze={handleFreeze} onUnfreeze={handleUnfreeze} />)
              : <CreditCard card={{ userId: { name: user?.name } }} onFreeze={() => toast('Demo mode')} onUnfreeze={() => {}} />
            }
          </div>
        </div>
      )}
    </div>
  );
}