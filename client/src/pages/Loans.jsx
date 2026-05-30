import 'react';
import ApplyLoan from '../components/loans/ApplyLoan';
import LoanStatus from '../components/loans/LoanStatus';
import EMIcalculator from '../components/loans/EMIcalculator';

const Loans = () => {
  return (
    <div>
      <h2>Loans</h2>
      <div className="row">
        <div className="col-md-6"><ApplyLoan /></div>
        <div className="col-md-6"><EMIcalculator /></div>
      </div>
      <hr />
      <LoanStatus />
    </div>
  );
};

export default Loans;