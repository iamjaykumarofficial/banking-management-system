import axios from '../api/axios';

const authService = {
  login: (data) => axios.post('/auth/login', data),
  register: (data) => axios.post('/auth/register', data),
  forgotPassword: (email) => axios.post('/auth/forgot-password', { email }),
  getProfile: () => axios.get('/auth/profile'),
};

export default authService;