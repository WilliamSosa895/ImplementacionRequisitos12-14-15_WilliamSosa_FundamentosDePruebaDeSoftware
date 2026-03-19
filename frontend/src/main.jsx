import React from 'react';
import { createRoot } from 'react-dom/client';
import { PasswordResetRequestPage } from './pages/PasswordResetRequestPage.jsx';
import { PasswordResetConfirmPage } from './pages/PasswordResetConfirmPage.jsx';
import './styles/app.css';

const query = new URLSearchParams(window.location.search);
const token = query.get('token');

function App() {
  return token ? <PasswordResetConfirmPage token={token} /> : <PasswordResetRequestPage />;
}

const root = createRoot(document.getElementById('root'));
root.render(<App />);
