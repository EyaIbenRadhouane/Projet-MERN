import React from 'react';

// Composant fonctionnel recevant deux props : title et subtitle
export default function Header({ title, subtitle }) {
  // 1. Logique JavaScript : formater la date locale actuelle
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // 2. Ce que le composant renvoie à React
  return (
    <header className="header">
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <small style={{ color: '#94a3b8', display: 'block', marginTop: '6px' }}>
        Session Date : {currentDate}
      </small>
    </header>
  );
}