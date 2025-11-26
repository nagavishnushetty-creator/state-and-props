import React, { useState } from 'react';
import StatesPage from './StatesPage';
import PropsPage from './PropsPage';
import './App.css'; // External CSS

function App() {
  const [page, setPage] = useState('state');

  return (
    <div>
      <nav>
        <button
          className={page === 'state' ? 'active' : ''}
          onClick={() => setPage('state')}
        >
          State Page
        </button>
        <button
          className={page === 'props' ? 'active' : ''}
          onClick={() => setPage('props')}
        >
          Props Page
        </button>
      </nav>

      {page === 'state' && <StatesPage />}
      {page === 'props' && <PropsPage message="Hello from Nagavishnu!" />}
    </div>
  );
}

export default App;
