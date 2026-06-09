import { api } from './api';
export const loginRequest = async (credentials) => {
  // return api.post('/auth/login', credentials);
  return { data: { token: 'jwt-token-mock' } }; 
};
