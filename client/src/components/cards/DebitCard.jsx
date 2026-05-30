import  { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDebitCard } from '../../redux/slices/accountSlice';

const DebitCard = () => {
  const dispatch = useDispatch();
  const { debitCard } = useSelector((state) => state.accounts);
  useEffect(() => {
    dispatch(fetchDebitCard());
  }, [dispatch]);
  if (!debitCard) return <div>No debit card found</div>;
  return (
    <div className="card bg-dark text-white">
      <div className="card-body">
        <h5>Debit Card</h5>
        <p>Card Number: **** **** **** {debitCard.last4}</p>
        <p>Expiry: {debitCard.expiry}</p>
        <p>CVV: ***</p>
      </div>
    </div>
  );
};

export default DebitCard;