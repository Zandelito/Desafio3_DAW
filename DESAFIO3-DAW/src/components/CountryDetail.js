import React from 'react';
import PropTypes from 'prop-types';
import { formatPopulation, getCapital, getLanguages } from '../utils/formatters';
import { useWeather } from '../hooks/useWeather';
import WeatherInfo from './WeatherInfo';
import './CountryDetail.css';

function DetailRow({ label, value }) {
  if (!value) return null;
  return (
    <div className="detail-row">
      <span className="detail-row__label">{label}</span>
      <span className="detail-row__value">{value}</span>
    </div>
  );
}

DetailRow.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string,
};

function CountryDetail({ country, onBack }) {
  const name      = country?.name?.common ?? 'Desconocido';
  const official  = country?.name?.official ?? '';
  const flag      = country?.flags?.svg ?? country?.flags?.png ?? '';
  const capital   = getCapital(country);
  const region    = country?.region ?? 'N/A';
  const subregion = country?.subregion ?? '';
  const pop       = formatPopulation(country?.population);
  const langs     = getLanguages(country);
  const cca3      = country?.cca3 ?? '';

  const { weather, loading: weatherLoading, error: weatherError } = useWeather(capital);

  return (
    <div className="country-detail">
      <button className="country-detail__back" onClick={onBack} aria-label="Volver a la lista">
        ← Volver
      </button>

      <div className="country-detail__hero">
        {flag && (
          <img
            src={flag}
            alt={`Bandera de ${name}`}
            className="country-detail__flag"
          />
        )}
        <div className="country-detail__titles">
          <h1 className="country-detail__name">{name}</h1>
          {official !== name && (
            <p className="country-detail__official">{official}</p>
          )}
          {cca3 && <span className="country-detail__code">{cca3}</span>}
        </div>
      </div>

      <div className="country-detail__info">
        <section className="country-detail__section">
          <h2 className="country-detail__section-title">Información General</h2>
          <div className="country-detail__rows">
            <DetailRow label="Capital"     value={capital ?? 'Sin capital'} />
            <DetailRow label="Región"      value={region} />
            <DetailRow label="Subregión"   value={subregion} />
            <DetailRow label="Población"   value={pop} />
            <DetailRow label="Idiomas"     value={langs} />
          </div>
        </section>

        {capital ? (
          <section className="country-detail__section">
            <h2 className="country-detail__section-title">
              Clima en {capital}
            </h2>
            <WeatherInfo
              cityName={capital}
              weather={weather}
              loading={weatherLoading}
              error={weatherError}
            />
          </section>
        ) : (
          <p className="country-detail__no-capital">
            Este país no tiene capital registrada, por lo que no se puede consultar el clima.
          </p>
        )}
      </div>
    </div>
  );
}

CountryDetail.propTypes = {
  country: PropTypes.object.isRequired,
  onBack:  PropTypes.func.isRequired,
};

export default CountryDetail;
