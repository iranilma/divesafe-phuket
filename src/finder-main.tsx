import React from 'react';
import ReactDOM from 'react-dom/client';
import FinderApp from './FinderApp';
import './index.css';

function mountFinder() {
  const rootEl = document.getElementById('root');
  if (rootEl) {
    ReactDOM.createRoot(rootEl).render(
      <React.StrictMode>
        <FinderApp />
      </React.StrictMode>
    );
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountFinder);
} else {
  mountFinder();
}
