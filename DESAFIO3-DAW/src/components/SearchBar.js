import React from 'react';
import PropTypes from 'prop-types';
import './SearchBar.css';

function SearchBar({ value, onChange, count }) {
  return (
    <div className="search-wrap">
      <div className="search-field">
        <span className="search-icon">⌕</span>
        <input
          type="text"
          className="search-input"
          placeholder="Buscar país..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Buscar país"
        />
        {value && (
          <button className="search-clear" onClick={() => onChange('')} aria-label="Limpiar búsqueda">
            ×
          </button>
        )}
      </div>
      {count !== undefined && (
        <span className="search-count">{count} países</span>
      )}
    </div>
  );
}

SearchBar.propTypes = {
  value:    PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  count:    PropTypes.number,
};

export default SearchBar;
