import React from 'react';
import './LoadingSpinner.css';

function LoadingSpinner({ message = 'Cargando...' }) {
  return (
    <div className="spinner-wrap">
      <div className="spinner">
        <div className="spinner-ring"></div>
        <div className="spinner-ring spinner-ring--2"></div>
      </div>
      <p className="spinner-msg">{message}</p>
    </div>
  );
}

export default LoadingSpinner;
