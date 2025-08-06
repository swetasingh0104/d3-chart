import axios from 'axios';
import { toast } from 'react-hot-toast';
import env from 'src/configs/environments';

const instance = axios.create({
  baseURL: env.baseurl ? env.baseurl + '/api' : '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

if (typeof window !== 'undefined') {
  instance.interceptors.request.use(
    (config) => {
      const token = window.sessionStorage.getItem('accessToken');
      if (token) {
        config.headers['Authorization'] = 'Bearer ' + token;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    },
  );
}

export default instance;
