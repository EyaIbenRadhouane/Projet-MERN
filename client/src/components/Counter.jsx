import React, { useState, useEffect } from 'react';

export default function Counter() {
  // 1. Initialisation de count depuis le localStorage (si existant, sinon 0)
  const [count, setCount] = useState(() => {
    const sauvegarde = localStorage.getItem('mon_compteur_valeur');
    return sauvegarde !== null ? parseInt(sauvegarde, 10) : 0;
  });

  const [step, setStep] = useState(1);
  const [message, setMessage] = useState('No clicks yet');
  const [totalClics, setTotalClics] = useState(0);
  const [historique, setHistorique] = useState([]);

  // 2. EFFET A : synchroniser le titre de l'onglet du navigateur
  useEffect(() => {
    document.title = 'Compteur : ' + count;
  }, [count]); // ne se relance que si count change

  // 3. EFFET B : sauvegarde automatique dans le localStorage
  useEffect(() => {
    localStorage.setItem('mon_compteur_valeur', count.toString());
  }, [count]);

  // Incrémenter
  const handleIncrement = () => {
    const nouveauCompte = count + step;
    setCount(nouveauCompte);
    setMessage('Added ' + step);
    setTotalClics(totalClics + 1);
    const action = '+' + step;
    setHistorique([...historique, action]);
  };

  // Décrémenter
  const handleDecrement = () => {
    const nouveauCompte = count - step;
    setCount(nouveauCompte);
    setMessage('Subtracted ' + step);
    setTotalClics(totalClics + 1);
    const action = '-' + step;
    setHistorique([...historique, action]);
  };

  // Réinitialiser
  const handleReset = () => {
    setCount(0);
    setMessage('Reset to zero');
    setTotalClics(totalClics + 1);
    setHistorique([]);
  };

  // Style dynamique selon le signe du compteur
  const getStyleClass = () => {
    if (count > 0) return 'counter-display positive';
    if (count < 0) return 'counter-display negative';
    return 'counter-display zero';
  };

  return (
    <div className="counter-card">
      <div className={getStyleClass()}>{count}</div>

      <div className="btn-group">
        <button className="btn btn-dec" onClick={handleDecrement}>
          -{step}
        </button>
        <button className="btn btn-reset" onClick={handleReset}>
          Reset
        </button>
        <button className="btn btn-inc" onClick={handleIncrement}>
          +{step}
        </button>
      </div>

      <div className="step-control">
        <label>Increment Step :</label>
        <select
          value={step}
          onChange={(e) => setStep(parseInt(e.target.value, 10))}
        >
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="5">5</option>
          <option value="10">10</option>
        </select>
      </div>

      <div className="history-card">
        <p>
          <strong>Last Action :</strong> {message}
        </p>
        <p>
          <strong>Total Clicks :</strong> {totalClics}
        </p>
        {historique.length > 0 && (
          <p>
            <strong>History :</strong> {historique.join(', ')}
          </p>
        )}
      </div>
    </div>
  );
}