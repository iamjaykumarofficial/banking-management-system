import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAccounts } from '../redux/slices/accountSlice';
import { Gift, Plus, Tag, Clock, CheckCircle, XCircle, Copy, Check } from 'lucide-react';
import API from '../api/axios';
import toast from 'react-hot-toast';

const fmt = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const statusColor = s => ({ active: 'green', redeemed: 'blue', expired: 'red', cancelled: 'gray' }[s] || 'gray');
const statusIcon  = s => ({ active: <CheckCircle size={14}/>, redeemed: <CheckCircle size={14}/>, expired: <XCircle size={14}/>, cancelled: <XCircle size={14}/> }[s]);

export default function GiftVoucher() {
  const { accounts } = useSelector(s => s.accounts);
  const [tab, setTab] = useState('generate');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState({ created: [], redeemed: [] });
  const [copiedCode, setCopiedCode] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchAccounts());
  }, [dispatch]);

  // Generate form
  const [gen, setGen] = useState({ accountId: accounts?.[0]?.id || '', amount: '', message: '' });
  const [generatedVoucher, setGeneratedVoucher] = useState(null);

  // Redeem form
  const [red, setRed] = useState({ code: '', accountId: accounts?.[0]?.id || '' });

  useEffect(() => {
    if (accounts?.length && !gen.accountId) {
      setGen(g => ({ ...g, accountId: accounts[0].id }));
      setRed(r => ({ ...r, accountId: accounts[0].id }));
    }
  }, [accounts]);

  const loadHistory = async () => {
    try {
      const { data } = await API.get('/vouchers/my');
      setHistory({ created: data.created || [], redeemed: data.redeemed || [] });
    } catch { toast.error('Failed to load voucher history'); }
  };

  useEffect(() => { if (tab === 'history') loadHistory(); }, [tab]);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!gen.accountId) return toast.error('Select an account');
    if (!gen.amount || Number(gen.amount) < 10) return toast.error('Minimum amount is ₹10');
    setLoading(true);
    try {
      const { data } = await API.post('/vouchers/generate', {
        accountId: gen.accountId,
        amount: Number(gen.amount),
        message: gen.message,
      });
      setGeneratedVoucher(data.voucher);
      toast.success('Gift voucher created!');
      setGen(g => ({ ...g, amount: '', message: '' }));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create voucher');
    } finally { setLoading(false); }
  };

  const handleRedeem = async (e) => {
    e.preventDefault();
    if (!red.code.trim()) return toast.error('Enter a voucher code');
    if (!red.accountId) return toast.error('Select an account');
    setLoading(true);
    try {
      const { data } = await API.post('/vouchers/redeem', {
        code: red.code.trim().toUpperCase(),
        accountId: red.accountId,
      });
      toast.success(`${fmt(data.voucher.amount)} credited to your account!`);
      setRed(r => ({ ...r, code: '' }));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to redeem voucher');
    } finally { setLoading(false); }
  };

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    toast.success('Code copied!');
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const srcAcc = accounts?.find(a => a.id === gen.accountId);

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div style={{ marginBottom: '1.75rem' }}>
        <h1 style={{ fontSize: '1.6rem', color: 'var(--navy-900)', display: 'flex', alignItems: 'center', gap: '.6rem' }}>
          <Gift size={26} /> Gift Vouchers
        </h1>
        <p style={{ color: 'var(--slate-500)', marginTop: '.25rem' }}>Create and redeem gift vouchers instantly</p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '.5rem', marginBottom: '1.5rem', background: 'var(--slate-100)', padding: '.35rem', borderRadius: 'var(--radius-md)', width: 'fit-content' }}>
        {[
          { key: 'generate', icon: <Plus size={14}/>,  label: 'Create Voucher' },
          { key: 'redeem',   icon: <Tag size={14}/>,   label: 'Redeem Voucher' },
          { key: 'history',  icon: <Clock size={14}/>, label: 'My Vouchers' },
        ].map(t => (
          <button key={t.key} onClick={() => { setTab(t.key); setGeneratedVoucher(null); }}
            className={`btn btn-sm${tab === t.key ? ' btn-primary' : ' btn-ghost'}`}
            style={{ display: 'flex', alignItems: 'center', gap: '.4rem' }}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* GENERATE TAB */}
      {tab === 'generate' && (
        <div style={{ display: 'grid', gridTemplateColumns: generatedVoucher ? '1fr 1fr' : '1fr', gap: '1.5rem', maxWidth: generatedVoucher ? '900px' : '500px' }}>
          <div className="card card-pad">
            <h3 style={{ marginBottom: '1.25rem', color: 'var(--navy-900)' }}>Create Gift Voucher</h3>
            <form onSubmit={handleGenerate}>
              <div className="form-group">
                <label className="form-label">Debit From Account</label>
                <select className="form-input" value={gen.accountId} onChange={e => setGen(g => ({ ...g, accountId: e.target.value }))}>
                  {accounts?.map(a => (
                    <option key={a.id} value={a.id}>
                      {a.accountType?.toUpperCase()} — ···{String(a.accountNumber).slice(-4)} (₹{Number(a.balance).toLocaleString('en-IN')})
                    </option>
                  ))}
                </select>
                {srcAcc && <p className="form-hint">Available: ₹{Number(srcAcc.balance).toLocaleString('en-IN')}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Voucher Amount (₹)</label>
                <input className="form-input" type="number" min="10" placeholder="Minimum ₹10"
                  value={gen.amount} onChange={e => setGen(g => ({ ...g, amount: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Gift Message (optional)</label>
                <input className="form-input" placeholder="e.g. Happy Birthday! 🎂"
                  value={gen.message} onChange={e => setGen(g => ({ ...g, message: e.target.value }))} />
              </div>
              <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading}>
                {loading ? 'Creating…' : <><Gift size={18}/> Generate Voucher</>}
              </button>
            </form>
          </div>

          {/* Generated Voucher Card */}
          {generatedVoucher && (
            <div className="card card-pad" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #1a56db 0%, #7c3aed 100%)', color: 'white', textAlign: 'center' }}>
              <Gift size={40} style={{ marginBottom: '1rem', opacity: .9 }} />
              <p style={{ fontSize: '.8rem', opacity: .8, marginBottom: '.4rem' }}>YOUR GIFT VOUCHER</p>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '.5rem' }}>{fmt(generatedVoucher.amount)}</h2>
              {generatedVoucher.message && (
                <p style={{ fontSize: '.9rem', opacity: .85, marginBottom: '1rem', fontStyle: 'italic' }}>"{generatedVoucher.message}"</p>
              )}
              <div style={{ background: 'rgba(255,255,255,.15)', borderRadius: '10px', padding: '.75rem 1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '.75rem' }}>
                <span style={{ fontFamily: 'monospace', fontSize: '1.4rem', fontWeight: 700, letterSpacing: '2px' }}>
                  {generatedVoucher.code}
                </span>
                <button onClick={() => copyCode(generatedVoucher.code)}
                  style={{ background: 'rgba(255,255,255,.2)', border: 'none', borderRadius: '6px', padding: '6px', cursor: 'pointer', color: 'white', display: 'flex' }}>
                  {copiedCode === generatedVoucher.code ? <Check size={16}/> : <Copy size={16}/>}
                </button>
              </div>
              <p style={{ fontSize: '.72rem', opacity: .7 }}>
                Valid for 90 days · Share this code to gift money
              </p>
            </div>
          )}
        </div>
      )}

      {/* REDEEM TAB */}
      {tab === 'redeem' && (
        <div style={{ maxWidth: '500px' }}>
          <div className="card card-pad">
            <h3 style={{ marginBottom: '1.25rem', color: 'var(--navy-900)' }}>Redeem Gift Voucher</h3>
            <form onSubmit={handleRedeem}>
              <div className="form-group">
                <label className="form-label">Voucher Code</label>
                <input className="form-input" placeholder="e.g. NXB-A1B2C3D4"
                  value={red.code}
                  onChange={e => setRed(r => ({ ...r, code: e.target.value.toUpperCase() }))}
                  style={{ fontFamily: 'monospace', fontSize: '1.1rem', letterSpacing: '1px' }} />
              </div>
              <div className="form-group">
                <label className="form-label">Credit To Account</label>
                <select className="form-input" value={red.accountId} onChange={e => setRed(r => ({ ...r, accountId: e.target.value }))}>
                  {accounts?.map(a => (
                    <option key={a.id} value={a.id}>
                      {a.accountType?.toUpperCase()} — ···{String(a.accountNumber).slice(-4)}
                    </option>
                  ))}
                </select>
              </div>
              <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading}>
                {loading ? 'Redeeming…' : <><Tag size={18}/> Redeem Voucher</>}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* HISTORY TAB */}
      {tab === 'history' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Created Vouchers */}
          <div className="card">
            <div className="card-header" style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--slate-100)' }}>
              <span className="card-title">Vouchers I Created</span>
              <span className="badge badge-info">{history.created.length}</span>
            </div>
            {history.created.length === 0 ? (
              <div className="empty-state" style={{ padding: '2rem', textAlign: 'center', color: 'var(--slate-400)' }}>
                <Gift size={32} style={{ marginBottom: '.5rem', opacity: .4 }} />
                <p>No vouchers created yet</p>
              </div>
            ) : (
              <div className="table-wrapper">
                <table className="data-table">
                  <thead><tr><th>Code</th><th>Amount</th><th>Message</th><th>Status</th><th>Redeemed By</th><th>Expires</th></tr></thead>
                  <tbody>
                    {history.created.map(v => (
                      <tr key={v.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem' }}>
                            <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '.85rem' }}>{v.code}</span>
                            <button onClick={() => copyCode(v.code)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--slate-400)', display: 'flex' }}>
                              {copiedCode === v.code ? <Check size={13}/> : <Copy size={13}/>}
                            </button>
                          </div>
                        </td>
                        <td style={{ fontWeight: 700 }}>{fmt(v.amount)}</td>
                        <td style={{ color: 'var(--slate-500)', fontSize: '.8rem' }}>{v.message || '—'}</td>
                        <td>
                          <span className={`badge badge-${statusColor(v.status)}`} style={{ display: 'flex', alignItems: 'center', gap: '.3rem', width: 'fit-content' }}>
                            {statusIcon(v.status)} {v.status}
                          </span>
                        </td>
                        <td style={{ fontSize: '.8rem', color: 'var(--slate-500)' }}>
                          {v.redeemer ? `${v.redeemer.firstName} ${v.redeemer.lastName}` : '—'}
                        </td>
                        <td style={{ fontSize: '.75rem', color: 'var(--slate-400)' }}>
                          {v.expiresAt ? new Date(v.expiresAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Redeemed Vouchers */}
          <div className="card">
            <div className="card-header" style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--slate-100)' }}>
              <span className="card-title">Vouchers I Redeemed</span>
              <span className="badge badge-success">{history.redeemed.length}</span>
            </div>
            {history.redeemed.length === 0 ? (
              <div className="empty-state" style={{ padding: '2rem', textAlign: 'center', color: 'var(--slate-400)' }}>
                <Tag size={32} style={{ marginBottom: '.5rem', opacity: .4 }} />
                <p>No vouchers redeemed yet</p>
              </div>
            ) : (
              <div className="table-wrapper">
                <table className="data-table">
                  <thead><tr><th>Code</th><th>Amount</th><th>Message</th><th>From</th><th>Redeemed On</th></tr></thead>
                  <tbody>
                    {history.redeemed.map(v => (
                      <tr key={v.id}>
                        <td style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '.85rem' }}>{v.code}</td>
                        <td style={{ fontWeight: 700, color: 'var(--green-600)' }}>+{fmt(v.amount)}</td>
                        <td style={{ color: 'var(--slate-500)', fontSize: '.8rem' }}>{v.message || '—'}</td>
                        <td style={{ fontSize: '.8rem', color: 'var(--slate-500)' }}>
                          {v.creator ? `${v.creator.firstName} ${v.creator.lastName}` : '—'}
                        </td>
                        <td style={{ fontSize: '.75rem', color: 'var(--slate-400)' }}>
                          {new Date(v.redeemedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}