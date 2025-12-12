import { useState, useEffect } from "react";
import axios from "axios";
import SearchBar from "./components/SearchBar";
import CityItem from "./components/CityItem";
import WeatherInfo from "./components/WeatherInfo";
import "./styles.css";

function App() {
  const [cityData, setCityData] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState(null);
  const [searchHistory, setSearchHistory] = useState([]);

  function formatCityName(cityName) {
    const cleaned = cityName.trim();
    if (cleaned.length === 0) return "";
    return cleaned.charAt(0).toUpperCase() + cleaned.slice(1).toLowerCase();
  }

  async function searchCity(cityName) {
    const formatted = formatCityName(cityName);

    if (formatted === "") {
      setError("Veuillez saisir un nom de ville");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      document.querySelector('.weather-container')?.classList.add('fade-out');
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${formatted}&count=1&language=fr&format=json`
      );
      const data = await geoRes.json();

      if (!data.results || data.results.length === 0) {
        setError("Ville introuvable. Veuillez vérifier le nom.");
        setLoading(false);
        return;
      }

      const city = data.results[0];
      setCityData(city);
      setSearchHistory(prev => {
        const newHistory = [{...city, timestamp: new Date()}, ...prev.filter(item => item.name !== city.name)];
        return newHistory.slice(0, 5);
      });
      const meteoRes = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current_weather=true&hourly=temperature_2m,relativehumidity_2m,windspeed_10m,weathercode&daily=weathercode,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto&forecast_days=7`
      );

      setWeather(meteoRes.data.current_weather);
      setForecast({
        hourly: meteoRes.data.hourly,
        daily: meteoRes.data.daily,
        current: meteoRes.data.current_weather
      });
      setTimeout(() => {
        document.querySelector('.weather-container')?.classList.remove('fade-out');
        document.querySelector('.weather-container')?.classList.add('fade-in');
      }, 300);

    } catch (err) {
      setError("Erreur de connexion au service météo. Veuillez réessayer.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
  }, []);

  return (
    <div className="app-container">
      <div className="bg-animation"></div>
      
      <div className="main-content">
        <header className="app-header">
          <div className="logo-container">
            <div className="logo-icon">
              <svg viewBox="0 0 24 24">
                <path d="M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M12,9C13.66,9 15,10.34 15,12C15,13.66 13.66,15 12,15C10.34,15 9,13.66 9,12C9,10.34 10.34,9 12,9M12,17C16.42,17 20,17.67 20,19V21H4V19C4,17.67 7.58,17 12,17Z" />
              </svg>
            </div>
            <div className="logo-text">
              <h1>Météo<span>Pro</span></h1>
              <p className="app-subtitle">Service météorologique professionnel</p>
            </div>
          </div>
        </header>

        <div className="search-section">
          <SearchBar onSearch={searchCity} loading={loading} />
          
          {error && (
            <div className="error-message">
              <div className="error-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z" />
                </svg>
              </div>
              <p>{error}</p>
            </div>
          )}
          
          {loading && (
            <div className="loading-container">
              <div className="loader">
                <div className="loader-circle"></div>
                <p>Recherche des données météo...</p>
              </div>
            </div>
          )}
        </div>

        {searchHistory.length > 0 && (
          <div className="history-section">
            <h3 className="section-title">Recherches récentes</h3>
            <div className="history-list">
              {searchHistory.map((item, index) => (
                <button
                  key={index}
                  className="history-item"
                  onClick={() => searchCity(item.name)}
                >
                  <span className="history-city">{item.name}</span>
                  <span className="history-country">{item.country}</span>
                  <span className="history-time">
                    {new Date(item.timestamp).toLocaleTimeString('fr-FR', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="weather-container">
          {cityData && <CityItem city={cityData} />}
          
          {weather && forecast && (
            <WeatherInfo weather={weather} forecast={forecast} />
          )}
        </div>

        {!cityData && !weather && !loading && (
          <div className="welcome-message">
            <div className="welcome-illustration">
              <div className="weather-icon sun-cloud">
                <div className="sun"></div>
                <div className="cloud"></div>
              </div>
            </div>
            <h2>Bienvenue sur MétéoPro</h2>
            <p>Recherchez une ville pour obtenir les prévisions météorologiques précises</p>
            <div className="example-cities">
              <button className="example-city" onClick={() => searchCity("Paris")}>Paris</button>
              <button className="example-city" onClick={() => searchCity("Londres")}>Londres</button>
              <button className="example-city" onClick={() => searchCity("New York")}>New York</button>
              <button className="example-city" onClick={() => searchCity("Tokyo")}>Tokyo</button>
            </div>
          </div>
        )}

        <footer className="app-footer">
          <div className="footer-content">
            <p>Données météorologiques fournies par <strong>Open-Meteo</strong></p>
            <p className="footer-note">Dernière mise à jour des données: {new Date().toLocaleDateString('fr-FR')}</p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;