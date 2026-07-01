import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowDownLeft, ArrowUpRight, ArrowLeftRight, Search, FileText } from 'lucide-react';
import { fetchTransactions } from '../../redux/slices/transactionSlice';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const fmt = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
const fmtPDF = n => 'Rs.' + Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });
const isCreditType = type => ['deposit', 'loan_disbursement', 'voucher_redemption'].includes(type);

export default function TransactionHistory() {
  const dispatch = useDispatch();
  const { transactions, loading } = useSelector(s => s.transactions);
  const { user } = useSelector(s => s.auth);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [page, setPage] = useState(1);
  const PER = 10;

  useEffect(() => { dispatch(fetchTransactions({})); }, [dispatch]);

  const filtered = transactions.filter(t => {
    const matchSearch = !search || t.description?.toLowerCase().includes(search.toLowerCase()) || String(t.amount).includes(search);
    let matchType = true;
    if (typeFilter === 'credit')   matchType = isCreditType(t.type);
    else if (typeFilter === 'debit')    matchType = t.type === 'withdrawal';
    else if (typeFilter === 'transfer') matchType = t.type === 'transfer';
    return matchSearch && matchType;
  });

  const pages = Math.ceil(filtered.length / PER);
  const paginated = filtered.slice((page - 1) * PER, page * PER);

  // ─── PDF Download ───────────────────────────────────────────────
  const downloadPDF = () => {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pageW = doc.internal.pageSize.getWidth();
    const now   = new Date();

    // Header bar
    doc.setFillColor(26, 86, 219);
    doc.rect(0, 0, pageW, 28, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('NexaBank', 14, 12);

    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text('Personal Banking · Account Statement', 14, 20);

    doc.setFontSize(9);
    doc.text(`Generated: ${now.toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' })} ${now.toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' })}`, pageW - 14, 20, { align: 'right' });

    // Account Holder Info
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('Account Holder', 14, 38);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text(`Name   : ${user?.firstName || ''} ${user?.lastName || ''}`, 14, 46);
    doc.text(`Email  : ${user?.email || '—'}`, 14, 52);
    doc.text(`Phone  : ${user?.phone || '—'}`, 14, 58);

    // Summary box
    const totalCredit = filtered.filter(t => isCreditType(t.type)).reduce((s, t) => s + parseFloat(t.amount), 0);
    const totalDebit  = filtered.filter(t => !isCreditType(t.type)).reduce((s, t) => s + parseFloat(t.amount), 0);

    doc.setFillColor(241, 245, 249);
    doc.roundedRect(14, 65, pageW - 28, 22, 3, 3, 'F');

    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text('Total Transactions', 20, 73);
    doc.text('Total Credit', 80, 73);
    doc.text('Total Debit', 140, 73);

    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(30, 41, 59);
    doc.text(String(filtered.length), 20, 81);

    doc.setTextColor(16, 185, 129);
    doc.text(fmtPDF(totalCredit), 80, 81);

    doc.setTextColor(239, 68, 68);
    doc.text(fmtPDF(totalDebit), 140, 81);

    // Divider
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.line(14, 92, pageW - 14, 92);

    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(30, 41, 59);
    doc.text('Transaction Details', 14, 100);

    // Table
    autoTable(doc, {
      startY: 105,
      head: [['#', 'Date', 'Description', 'Type', 'Account', 'Amount', 'Status']],
      body: filtered.map((t, i) => {
        const credit  = isCreditType(t.type);
        const acctNum = t.toAccount?.accountNumber || t.fromAccount?.accountNumber;
        return [
          i + 1,
          new Date(t.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
          t.description || t.type,
          t.type.replace(/_/g, ' '),
          acctNum ? `···${String(acctNum).slice(-4)}` : '—',
          `${credit ? '+' : '-'}${fmtPDF(t.amount)}`,
          t.status,
        ];
      }),
      headStyles: {
        fillColor: [26, 86, 219],
        textColor: 255,
        fontStyle: 'bold',
        fontSize: 8,
      },
      bodyStyles: { fontSize: 8, textColor: [30, 41, 59] },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      columnStyles: {
        0: { cellWidth: 8,  halign: 'center' },
        1: { cellWidth: 26 },
        2: { cellWidth: 50 },
        3: { cellWidth: 26 },
        4: { cellWidth: 18, halign: 'center' },
        5: { cellWidth: 28, halign: 'right' },
        6: { cellWidth: 18, halign: 'center' },
      },
      didParseCell: (data) => {
        if (data.column.index === 5 && data.section === 'body') {
          const val = String(data.cell.raw);
          data.cell.styles.textColor = val.startsWith('+') ? [16, 185, 129] : [239, 68, 68];
          data.cell.styles.fontStyle = 'bold';
        }
        if (data.column.index === 6 && data.section === 'body') {
          data.cell.styles.textColor = data.cell.raw === 'completed' ? [16, 185, 129] : [239, 68, 68];
        }
      },
      margin: { left: 14, right: 14 },
    });

    // Footer
    const finalY = doc.lastAutoTable.finalY + 8;
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.setFont('helvetica', 'normal');
    doc.text('This is a system-generated statement. For queries, contact support@nexabank.com', pageW / 2, finalY, { align: 'center' });
    doc.text('© 2026 NexaBank · Your deposits are insured up to ₹5,00,000 by DICGC', pageW / 2, finalY + 5, { align: 'center' });

    const fileName = `NexaBank_Statement_${now.toISOString().slice(0, 10)}.pdf`;
    doc.save(fileName);
  };
  // ────────────────────────────────────────────────────────────────

  const TxnIcon = ({ type }) => {
    if (type === 'transfer') return <div className="txn-icon txn-icon-transfer"><ArrowLeftRight size={16} /></div>;
    if (isCreditType(type))  return <div className="txn-icon txn-icon-credit"><ArrowDownLeft size={16} /></div>;
    return <div className="txn-icon txn-icon-debit"><ArrowUpRight size={16} /></div>;
  };

  return (
    <div className="page-wrapper">
      <div className="flex-between" style={{ marginBottom: '1.75rem' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', color: 'var(--navy-900)' }}>Transaction History</h1>
          <p style={{ color: 'var(--slate-500)', marginTop: '.25rem' }}>View and filter all your transactions</p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={downloadPDF} disabled={filtered.length === 0}>
          <FileText size={14} /> Download Statement
        </button>
      </div>

      {/* Filters */}
      <div className="card card-pad" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
            <Search size={15} style={{ position: 'absolute', left: '.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--slate-400)' }} />
            <input
              className="form-input"
              placeholder="Search transactions…"
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              style={{ paddingLeft: '2.4rem' }}
            />
          </div>
          <div style={{ display: 'flex', gap: '.5rem' }}>
            {['all', 'credit', 'debit', 'transfer'].map(t => (
              <button
                key={t}
                onClick={() => { setTypeFilter(t); setPage(1); }}
                className={`btn btn-sm${typeFilter === t ? ' btn-primary' : ' btn-outline'}`}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Transaction</th>
                <th>Date & Time</th>
                <th>Account</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: '3rem', color: 'var(--slate-400)' }}>Loading…</td></tr>
              ) : paginated.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <div className="empty-state">
                      <div className="empty-state-icon"><ArrowLeftRight size={24} /></div>
                      <h3>No transactions found</h3>
                      <p>Try adjusting your filters.</p>
                    </div>
                  </td>
                </tr>
              ) : paginated.map(txn => {
                const credit = isCreditType(txn.type);
                const acctNum = txn.toAccount?.accountNumber || txn.fromAccount?.accountNumber;
                return (
                  <tr key={txn.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
                        <TxnIcon type={txn.type} />
                        <div>
                          <div style={{ fontWeight: 600, color: 'var(--navy-900)', fontSize: '.875rem' }}>{txn.description || txn.type}</div>
                          <div style={{ fontSize: '.72rem', color: 'var(--slate-400)' }}>{txn.referenceId ? String(txn.referenceId).slice(-8).toUpperCase() : `#${txn.id}`}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ color: 'var(--slate-500)', fontWeight: 400 }}>
                      <div>{new Date(txn.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</div>
                      <div style={{ fontSize: '.72rem', color: 'var(--slate-400)' }}>{new Date(txn.createdAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</div>
                    </td>
                    <td style={{ fontWeight: 400, color: 'var(--slate-500)' }}>
                      {acctNum ? `···${String(acctNum).slice(-4)}` : '—'}
                    </td>
                    <td>
                      <span className={`badge badge-${txn.type === 'transfer' ? 'blue' : credit ? 'green' : 'red'}`}>
                        {txn.type}
                      </span>
                    </td>
                    <td className={`td-amount-${credit ? 'credit' : 'debit'}`}>
                      {credit ? '+' : '-'}{fmt(txn.amount)}
                    </td>
                    <td>
                      <span className={`badge badge-${txn.status === 'completed' ? 'green' : txn.status === 'pending' ? 'yellow' : 'red'}`}>
                        <span className="badge-dot" />{txn.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '.5rem', padding: '1rem', borderTop: '1px solid var(--slate-100)' }}>
            <button className="btn btn-outline btn-sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</button>
            {Array.from({ length: pages }, (_, i) => (
              <button key={i} className={`btn btn-sm${page === i+1 ? ' btn-primary' : ' btn-outline'}`} onClick={() => setPage(i+1)}>{i+1}</button>
            ))}
            <button className="btn btn-outline btn-sm" disabled={page === pages} onClick={() => setPage(p => p + 1)}>Next</button>
          </div>
        )}
      </div>
    </div>
  );
}