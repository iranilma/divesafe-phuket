import React from 'react';
import ReactDOM from 'react-dom/client';
import BusinessHubApp from './BusinessHubApp';
import './index.css';

function mountBusinessHub() {
  const rootEl = document.getElementById('root');
  if (rootEl) {
    ReactDOM.createRoot(rootEl).render(
      <React.StrictMode>
        <BusinessHubApp />
      </React.StrictMode>
    );
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountBusinessHub);
} else {
  mountBusinessHub();
}
