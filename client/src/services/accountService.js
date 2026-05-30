import axios from '../api/axios';

const accountService = {
  getAccounts: () => axios.get('/accounts'),
  createAccount: (data) => axios.post('/accounts', data),
  getAccountById: (id) => axios.get(`/accounts/${id}`),
};

export default accountService;