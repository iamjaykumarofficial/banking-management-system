import  { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyLoans } from '../../redux/slices/loanSlice';

const LoanStatus = () => {
  const dispatch = useDispatch();
  const { loans, loading } = useSelector((state) => state.loans);
  useEffect(() => {
    dispatch(fetchMyLoans());
  }, [dispatch]);

  if (loading) return <div>Loading...</div>;
  return (
    <div>
      <h4>My Loans</h4>
      <table className="table">
        <thead><tr><th>Amount</th><th>Term</th><th>Status</th><th>EMI</th></tr></thead>
        <tbody>
          {loans.map(loan => (
            <tr key={loan._id}>
              <td>${loan.amount}</td>
              <td>{loan.termMonths} months</td>
              <td>{loan.status}</td>
              <td>${loan.emiAmount || 'N/A'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LoanStatus;