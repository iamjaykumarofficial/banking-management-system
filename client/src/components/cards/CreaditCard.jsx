import  { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCreditCard } from '../../redux/slices/accountSlice';

const CreditCard = () => {
  const dispatch = useDispatch();
  const { creditCard } = useSelector((state) => state.accounts);
  useEffect(() => {
    dispatch(fetchCreditCard());
  }, [dispatch]);
  if (!creditCard) return <div>No credit card found</div>;
  return (
    <div className="card bg-primary text-white">
      <div className="card-body">
        <h5>Credit Card</h5>
        <p>Card Number: **** **** **** {creditCard.last4}</p>
        <p>Limit: ${creditCard.limit}</p>
        <p>Outstanding: ${creditCard.outstanding}</p>
      </div>
    </div>
  );
};

export default CreditCard;