export const isValidEmail  = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
export const isValidPhone  = (v) => /^\d{10}$/.test(v);
export const isValidAmount = (v) => !isNaN(v) && Number(v) > 0;
export const isValidPAN    = (v) => /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(v);
export const isStrongPass  = (v) => v.length >= 8 && /[A-Z]/.test(v) && /[0-9]/.test(v);