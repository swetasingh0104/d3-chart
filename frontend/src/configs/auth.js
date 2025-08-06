export default {
  meEndpoint: '/user/me',
  loginEndpoint: '/auth/login',
  adminLoginEndpoint: '/auth/system-login',
  logoutEndpoint: '/auth/logout',
  registerEndpoint: '/jwt/register',
  storageTokenKeyName: 'accessToken',
  onTokenExpiration: 'refreshToken', // logout | refreshToken
};
