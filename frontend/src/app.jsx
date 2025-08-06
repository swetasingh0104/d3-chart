/* eslint-disable perfectionist/sort-imports */
import 'src/global.css';

import { useScrollToTop } from 'src/hooks/use-scroll-to-top';
import { useState, useRef, useEffect } from 'react';
import Router from 'src/routes/sections';
import ThemeProvider from 'src/theme';
import { AuthProvider } from './context/AuthContext';
import { Provider } from 'react-redux';
import { store } from 'src/store';
import { Buffer } from 'buffer';

import { Box, CircularProgress, Typography } from '@mui/material';
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';
// ----------------------------------------------------------------------

export default function App() {
  useScrollToTop();

  return (
    <ThemeProvider>
      <AuthProvider>
        <Provider store={store}>
          <Router />
        </Provider>
      </AuthProvider>
    </ThemeProvider>
  );
}
