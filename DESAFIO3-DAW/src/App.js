import React, { useState } from 'react';
import { useCountries } from './hooks/useCountries';
import CountryList from './components/CountryList';
import CountryDetail from './components/CountryDetail';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import './App.css';

function App() {
  const { countries, loading, error } = useCountries();
  const [selectedCountry, setSelectedCountry] = useState(null);

  function handleSelectCountry(country) {
    setSelectedCountry(country);
  }

  function handleBack() {
    setSelectedCountry(null);
  }

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__header-inner">
          <div className="app__logo">
            <div className="app__logo-icon">🌍</div>
            <span className="app__logo-text">World Explorer</span>
          </div>
          <p className="app__tagline">Países · Capitales · Clima</p>
        </div>
      </header>

      <main className="app__main">
        {loading && <LoadingSpinner message="Cargando países del mundo..." />}

        {error && !loading && (
          <div className="app__error-wrap">
            <ErrorMessage message={`Error al cargar países: ${error}`} />
          </div>
        )}

        {!loading && !error && (
          <div className="app__layout">
            <aside className="app__sidebar">
              <CountryList
                countries={countries}
                selectedCountry={selectedCountry}
                onSelect={handleSelectCountry}
              />
            </aside>

            <section className="app__detail">
              {selectedCountry ? (
                <CountryDetail
                  country={selectedCountry}
                  onBack={handleBack}
                />
              ) : (
                <div className="app__placeholder">
                  <div className="app__placeholder-globe">
                    <div className="app__placeholder-ring" />
                    <div className="app__placeholder-globe-inner">🌐</div>
                  </div>
                  <p className="app__placeholder-title">Selecciona un País</p>
                  <p className="app__placeholder-sub">
                    Explora el mundo. Elige cualquier país para ver su información detallada y el clima actual de su capital.
                  </p>
                  <div className="app__placeholder-arrow">
                    ← elige de la lista
                  </div>
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
