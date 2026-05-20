import React from 'react';
import PropTypes from 'prop-types';
import { formatPopulation, getCapital } from '../utils/formatters';
import './CountryCard.css';

function CountryCard({ country, isSelected, onClick }) {
  const name    = country?.name?.common ?? 'Desconocido';
  const flag    = country?.flags?.svg ?? country?.flags?.png ?? '';
  const capital = getCapital(country) ?? 'N/A';
  const region  = country?.region ?? '';
  const pop     = formatPopulation(country?.population);

  return (
    <button
      className={`country-card ${isSelected ? 'country-card--selected' : ''}`}
      onClick={() => onClick(country)}
      aria-label={`Ver detalles de ${name}`}
      aria-pressed={isSelected}
    >
      <div className="country-card__flag-wrap">
        {flag
          ? <img src={flag} alt={`Bandera de ${name}`} className="country-card__flag" />
          : <div className="country-card__flag-placeholder">🏳</div>
        }
      </div>
      <div className="country-card__body">
        <h3 className="country-card__name">{name}</h3>
        <span className="country-card__capital">{capital}</span>
        <div className="country-card__meta">
          <span className="country-card__region">{region}</span>
          <span className="country-card__pop">{pop}</span>
        </div>
      </div>
      {isSelected && <div className="country-card__indicator" aria-hidden="true" />}
    </button>
  );
}

CountryCard.propTypes = {
  country:    PropTypes.object.isRequired,
  isSelected: PropTypes.bool,
  onClick:    PropTypes.func.isRequired,
};

CountryCard.defaultProps = {
  isSelected: false,
};

export default CountryCard;
