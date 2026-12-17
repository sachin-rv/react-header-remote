import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import Header from './Header';

import './Header.scss';

ReactDOM.createRoot(
  document.getElementById('root')!
).render(
  <React.StrictMode>
    <BrowserRouter>
      <Header siteName="ReactMFEApplication" />
    </BrowserRouter>
  </React.StrictMode>
);