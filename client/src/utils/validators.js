export const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const validateAmount = (amount) => {
  return amount > 0 && !isNaN(amount);
};