import axios from 'axios';
import { toast } from 'react-hot-toast';
import env from 'src/configs/environments';

const instance = axios.create({
  baseURL: 'http://localhost:4000',
  headers: {
    'Content-Type': 'application/json',
  },
});
console.log({ instance });
if (typeof window !== 'undefined') {
  instance.interceptors.request.use(
    (config) => {
      const token = window.localStorage.getItem('accessToken');
      if (token) {
        config.headers['Authorization'] = 'Bearer ' + token;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    },
  );
  instance.interceptors.response.use(
    (res) => {
      return res;
    },
    async (err) => {
      const originalConfig = err.config;
      if (originalConfig.url !== '/auth/system-login' && err.response) {
        const refreshToken = window.localStorage.getItem('refreshToken');
        if (!refreshToken) {
          window.localStorage.removeItem('userData');
          window.localStorage.removeItem('accessToken');
          window.location.replace('/login');
          return Promise.reject(err);
        }
        if (err.response.status === 401 && !originalConfig._retry) {
          originalConfig._retry = true;
          const token = window.localStorage.getItem('refreshToken');
          try {
            const rs = await instance.get(`/auth/refresh?token=${token}`);
            const { accessToken, refreshToken } = rs.data;
            window.localStorage.setItem('accessToken', accessToken);
            window.localStorage.setItem('refreshToken', refreshToken);
            return instance(originalConfig);
          } catch (_error) {
            window.localStorage.removeItem('refreshToken');
            window.localStorage.removeItem('accessToken');
            window.localStorage.removeItem('userData');
            window.location.replace('/login');
            toast.error('Your session has expired. Please login again.');
            return Promise.reject(_error);
          }
        }
      }
      return Promise.reject(err);
    },
  );
}

export default instance;
