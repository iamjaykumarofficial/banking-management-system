import  { useState } from 'react';

const EMIcalculator = () => {
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('10.5');
  const [months, setMonths] = useState('');
  const [emi, setEmi] = useState(null);
  const calculateEMI = () => {
    const P = parseFloat(amount);
    const R = parseFloat(rate) / 12 / 100;
    const N = parseInt(months);
    if (P && R && N) {
      const emiValue = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
      setEmi(emiValue.toFixed(2));
    }
  };
  return (
    <div className="card">
      <div className="card-body">
        <h4>EMI Calculator</h4>
        <input type="number" className="form-control mb-2" placeholder="Loan Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <input type="number" className="form-control mb-2" placeholder="Interest Rate (% p.a.)" value={rate} onChange={(e) => setRate(e.target.value)} />
        <input type="number" className="form-control mb-2" placeholder="Tenure (months)" value={months} onChange={(e) => setMonths(e.target.value)} />
        <button className="btn btn-info" onClick={calculateEMI}>Calculate EMI</button>
        {emi && <h5 className="mt-3">Monthly EMI: ${emi}</h5>}
      </div>
    </div>
  );
};

export default EMIcalculator;