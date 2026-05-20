import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import CountryCard from './CountryCard';
import SearchBar from './SearchBar';
import './CountryList.css';

function CountryList({ countries, selectedCountry, onSelect }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return countries;
    return countries.filter((c) => {
      const name    = c?.name?.common?.toLowerCase() ?? '';
      const capital = c?.capital?.[0]?.toLowerCase() ?? '';
      const region  = c?.region?.toLowerCase() ?? '';
      return name.includes(q) || capital.includes(q) || region.includes(q);
    });
  }, [countries, query]);

  return (
    <div className="country-list">
      <SearchBar value={query} onChange={setQuery} count={filtered.length} />

      {filtered.length === 0 ? (
        <div className="country-list__empty">
          <p>No se encontraron países para <strong>"{query}"</strong></p>
        </div>
      ) : (
        <div className="country-list__grid">
          {filtered.map((country) => (
            <CountryCard
              key={country.cca3}
              country={country}
              isSelected={selectedCountry?.cca3 === country.cca3}
              onClick={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
}

CountryList.propTypes = {
  countries:       PropTypes.array.isRequired,
  selectedCountry: PropTypes.object,
  onSelect:        PropTypes.func.isRequired,
};

export default CountryList;
