import React from 'react';
import PropTypes from 'prop-types';
import { getWeatherIconUrl } from '../utils/formatters';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import './WeatherInfo.css';

function WeatherStat({ label, value, unit }) {
  return (
    <div className="weather-stat">
      <span className="weather-stat__label">{label}</span>
      <span className="weather-stat__value">
        {value}<span className="weather-stat__unit">{unit}</span>
      </span>
    </div>
  );
}

WeatherStat.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  unit:  PropTypes.string,
};

function WeatherInfo({ cityName, weather, loading, error }) {
  if (loading) return <LoadingSpinner message="Obteniendo clima..." />;
  if (error)   return <ErrorMessage message={error} />;
  if (!weather) return null;

  return (
    <div className="weather-info">
      <div className="weather-info__header">
        <img
          src={getWeatherIconUrl(weather.icon)}
          alt={weather.description}
          className="weather-info__icon"
        />
        <div>
          <p className="weather-info__desc">{weather.description}</p>
          <p className="weather-info__city">{cityName}</p>
        </div>
      </div>

      <div className="weather-info__temp">
        {weather.temperature}
        <span className="weather-info__temp-unit">°C</span>
      </div>

      <div className="weather-info__stats">
        <WeatherStat label="Sensación"  value={weather.feelsLike}  unit="°C" />
        <WeatherStat label="Humedad"    value={weather.humidity}   unit="%" />
        <WeatherStat label="Viento"     value={weather.windSpeed}  unit=" m/s" />
      </div>
    </div>
  );
}

WeatherInfo.propTypes = {
  cityName: PropTypes.string,
  weather:  PropTypes.shape({
    temperature: PropTypes.number,
    feelsLike:   PropTypes.number,
    humidity:    PropTypes.number,
    windSpeed:   PropTypes.number,
    description: PropTypes.string,
    icon:        PropTypes.string,
    cityName:    PropTypes.string,
  }),
  loading: PropTypes.bool,
  error:   PropTypes.string,
};

export default WeatherInfo;
