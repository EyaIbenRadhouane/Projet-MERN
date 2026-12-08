import React, { useState } from 'react';
import Header from './components/Header';
import Counter from './components/Counter';
import AutoTimer from './components/AutoTimer';
import './index.css';

export default function App() {
  const [showTimer, setShowTimer] = useState(true);

  return (
    <div className="app-container">
      <Header
        titre="My React Counter App"
        sousTitre="Mastering Fundamental Hooks : useState & useEffect"
      />

      <Counter />

      <button
        className="btn btn-reset"
        onClick={() => setShowTimer(!showTimer)}
      >
        {showTimer ? 'Masquer le Chronomètre' : 'Afficher le Chronomètre'}
      </button>

      {showTimer && <AutoTimer />}
    </div>
  );
}