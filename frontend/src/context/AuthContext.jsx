import PropTypes from 'prop-types';
import { createContext, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
const defaultProvider = {
  user: null,
  loading: true,
  isLoggingIn: false,
  setUser: () => null,
  setLoading: () => Boolean,
  setIsLoggingIn: () => Boolean,
  login: () => Promise.resolve(),
  logout: () => Promise.resolve(),
};

const AuthContext = createContext(defaultProvider);

function AuthProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = async (params, errorCallback) => {
    try {
      const redirectURL =
        returnUrl && returnUrl !== '/dashboard' ? returnUrl : '/dashboard';
      navigate(redirectURL);
    } catch (error) {
      console.error(error);
      setIsLoggingIn(false);

      if (errorCallback) errorCallback(error);
    }
  };

  const handleLogout = async () => {
    navigate('/login');
  };

  const value = {
    user,
    loading,
    isLoggingIn,
    setUser,
    setLoading,
    setIsLoggingIn,
    login: handleLogin,
    logout: handleLogout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

AuthProvider.propTypes = {
  children: PropTypes.node,
};

export { AuthContext, AuthProvider };
