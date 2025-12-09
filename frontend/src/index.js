import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
// Note: StrictMode is disabled to prevent double-mounting issues with react-beautiful-dnd
// In production, this should be re-enabled for better error detection
root.render(
  <App />
);

