import React, { useState, useEffect } from 'react';

const WeatherInfo = ({ weather, forecast }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [tempUnit, setTempUnit] = useState('celsius');
  const [activeTab, setActiveTab] = useState('today');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

  if (!weather || !forecast) {
    return null;
  }

  const temperature = weather.temperature;
  const windspeed = weather.windspeed;
  const weatherCode = weather.weathercode;
  
  const fahrenheit = (temperature * 9/5) + 32;
  const displayTemp = tempUnit === 'celsius' ? `${Math.round(temperature)}°C` : `${Math.round(fahrenheit)}°F`;
  const currentHour = currentTime.getHours();
  const hourlyIndex = forecast.hourly?.time?.findIndex(time => {
    const hour = new Date(time).getHours();
    return hour === currentHour;
  });
  
  const currentHumidity = hourlyIndex >= 0 ? forecast.hourly?.relativehumidity_2m?.[hourlyIndex] : 65;
  const hourlyTemp = hourlyIndex >= 0 ? forecast.hourly?.temperature_2m?.[hourlyIndex] : temperature;
  const hourlyWind = hourlyIndex >= 0 ? forecast.hourly?.windspeed_10m?.[hourlyIndex] : windspeed;

  const getWeatherIcon = (code) => {
    if (code === 0) return 'sunny';
    if (code <= 3) return 'partly-cloudy';
    if (code <= 48) return 'foggy';
    if (code <= 55) return 'drizzle';
    if (code <= 65) return 'rainy';
    if (code <= 77) return 'snowy';
    if (code <= 99) return 'thunderstorm';
    return 'clear';
  };

  const currentIcon = getWeatherIcon(weatherCode);

  const getWeatherDescription = (code) => {
    const descriptions = {
      0: "Ciel dégagé",
      1: "Principalement clair",
      2: "Partiellement nuageux",
      3: "Nuageux",
      45: "Brouillard",
      48: "Brouillard givrant",
      51: "Bruine légère",
      53: "Bruine modérée",
      55: "Bruine dense",
      61: "Pluie légère",
      63: "Pluie modérée",
      65: "Forte pluie",
      71: "Neige légère",
      73: "Neige modérée",
      75: "Forte neige",
      80: "Averses légères",
      81: "Averses modérées",
      82: "Violentes averses",
      95: "Orage",
      96: "Orage avec grêle légère",
      99: "Orage avec grêle forte"
    };
    return descriptions[code] || "Conditions variables";
  };

  const calculateFeelsLike = (temp, wind) => {
    if (temp <= 10 && wind > 4.8) {
      return 13.12 + 0.6215 * temp - 11.37 * Math.pow(wind, 0.16) + 0.3965 * temp * Math.pow(wind, 0.16);
    }
    return temp;
  };

  const feelsLike = calculateFeelsLike(temperature, windspeed);
  const getWindDirection = (degree) => {
    if (degree >= 337.5 || degree < 22.5) return "Nord";
    if (degree >= 22.5 && degree < 67.5) return "Nord-Est";
    if (degree >= 67.5 && degree < 112.5) return "Est";
    if (degree >= 112.5 && degree < 157.5) return "Sud-Est";
    if (degree >= 157.5 && degree < 202.5) return "Sud";
    if (degree >= 202.5 && degree < 247.5) return "Sud-Ouest";
    if (degree >= 247.5 && degree < 292.5) return "Ouest";
    return "Nord-Ouest";
  };

  const windDirection = getWindDirection(weather.winddirection || 0);

  return (
    <div className="weather-info-container">
      <div className="weather-header">
        <div className="temperature-display" onClick={() => setTempUnit(tempUnit === 'celsius' ? 'fahrenheit' : 'celsius')}>
          <div className="temp-value">{displayTemp}</div>
          <div className="temp-unit">Cliquez pour changer</div>
        </div>
        
        <div className="current-conditions">
          <div className={`weather-icon-large ${currentIcon}`}>
            {currentIcon === 'sunny' && (
              <svg viewBox="0 0 24 24">
                <path d="M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M12,22L9.59,18.56C10.33,18.83 11.14,19 12,19C12.82,19 13.63,18.83 14.37,18.56L12,22Z" />
              </svg>
            )}
            {currentIcon === 'partly-cloudy' && (
              <svg viewBox="0 0 24 24">
                <path d="M19,20H6C2.7,20 0,17.3 0,14C0,10.9 2.3,8.4 5.3,8C6.3,5.7 8.8,4 12,4C15.4,4 18.2,6.1 19,9C22.3,9.2 25,11.8 25,15C25,18.3 22.3,20 19,20M19,18C21.2,18 23,16.2 23,14C23,11.8 21.2,10 19,10H17.2C16.8,9.2 16.2,8.5 15.5,8L14.8,7.2C13.8,6.5 12.5,6 11,6C8.2,6 6,8.2 6,11C6,12.8 6.9,14.3 8.2,15.3C8.6,15.6 9,15.8 9.4,16H19Z" />
              </svg>
            )}
            {currentIcon === 'rainy' && (
              <svg viewBox="0 0 24 24">
                <path d="M6,14C6.55,14 7,14.45 7,15C7,15.55 6.55,16 6,16C5.45,16 5,15.55 5,15C5,14.45 5.45,14 6,14M18,14C18.55,14 19,14.45 19,15C19,15.55 18.55,16 18,16C17.45,16 17,15.55 17,15C17,14.45 17.45,14 18,14M12,16C12.55,16 13,16.45 13,17C13,17.55 12.55,18 12,18C11.45,18 11,17.55 11,17C11,16.45 11.45,16 12,16M6.5,18C7.33,18 8,18.67 8,19.5C8,20.33 7.33,21 6.5,21C5.67,21 5,20.33 5,19.5C5,18.67 5.67,18 6.5,18M17.5,18C18.33,18 19,18.67 19,19.5C19,20.33 18.33,21 17.5,21C16.67,21 16,20.33 16,19.5C16,18.67 16.67,18 17.5,18M12.5,20C13.33,20 14,20.67 14,21.5C14,22.33 13.33,23 12.5,23C11.67,23 11,22.33 11,21.5C11,20.67 11.67,20 12.5,20M15,12C17.76,12 20,14.24 20,17C20,18.66 19.16,20.12 17.91,21C17.47,21.36 16.97,21.65 16.41,21.85C15.96,22 15.48,22.09 15,22.09C14.52,22.09 14.04,22 13.59,21.85C13.03,21.65 12.53,21.36 12.09,21C10.84,20.12 10,18.66 10,17C10,14.24 12.24,12 15,12Z" />
              </svg>
            )}
            {currentIcon === 'cloudy' && (
              <svg viewBox="0 0 24 24">
                <path d="M19.35,10.03C18.67,6.59 15.64,4 12,4C9.11,4 6.6,5.64 5.35,8.03C2.34,8.36 0,10.9 0,14C0,17.31 2.69,20 6,20H19C21.76,20 24,17.76 24,15C24,12.36 21.95,10.22 19.35,10.03Z" />
              </svg>
            )}
          </div>
          <div className="conditions-text">
            <h3>{getWeatherDescription(weatherCode)}</h3>
            <p className="conditions-detail">Ressenti: {Math.round(feelsLike)}°C</p>
          </div>
        </div>
      </div>

      <div className="weather-tabs">
        <button 
          className={`tab-button ${activeTab === 'today' ? 'active' : ''}`}
          onClick={() => setActiveTab('today')}
        >
          Aujourd'hui
        </button>
        <button 
          className={`tab-button ${activeTab === 'hourly' ? 'active' : ''}`}
          onClick={() => setActiveTab('hourly')}
        >
          Prévisions horaires
        </button>
        <button 
          className={`tab-button ${activeTab === 'weekly' ? 'active' : ''}`}
          onClick={() => setActiveTab('weekly')}
        >
          7 jours
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'today' && (
          <div className="today-forecast">
            <div className="weather-details-grid">
              <div className="detail-card">
                <div className="detail-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M13,9H11V7H13M13,17H11V11H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z" />
                  </svg>
                </div>
                <div className="detail-content">
                  <h4>VENT</h4>
                  <p className="detail-value">{Math.round(windspeed)} km/h</p>
                  <p className="detail-desc">Direction: {windDirection}</p>
                </div>
              </div>

              <div className="detail-card">
                <div className="detail-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M12,6A6,6 0 0,1 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6Z" />
                  </svg>
                </div>
                <div className="detail-content">
                  <h4>HUMIDITÉ</h4>
                  <p className="detail-value">{currentHumidity}%</p>
                  <p className="detail-desc">Niveau: {currentHumidity > 70 ? 'Élevé' : currentHumidity > 40 ? 'Confortable' : 'Faible'}</p>
                </div>
              </div>

              <div className="detail-card">
                <div className="detail-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M4,12H20C20,8.27 17.44,5.13 14,4.25C13.86,5.24 13,6 12,6C11,6 10.14,5.24 10,4.25C6.56,5.13 4,8.27 4,12M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2Z" />
                  </svg>
                </div>
                <div className="detail-content">
                  <h4>PRESSION</h4>
                  <p className="detail-value">1013 hPa</p>
                  <p className="detail-desc">Stable</p>
                </div>
              </div>

              <div className="detail-card">
                <div className="detail-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M11.5,20C16.75,20 21,15.75 21,10.5C21,7.42 19.58,4.75 17.5,3C15.42,4.75 13,7.42 13,10.5H11.5C10.12,10.5 9,11.62 9,13C9,14.38 10.12,15.5 11.5,15.5H13V17.5C13,18.88 14.12,20 15.5,20H17.5C18.88,20 20,18.88 20,17.5C20,16.12 18.88,15 17.5,15H15.5C14.12,15 13,13.88 13,12.5V10.5C13,6.91 15.91,4 19.5,4C23.09,4 26,6.91 26,10.5C26,16.75 21.75,21 15.5,21H11.5C6.25,21 2,16.75 2,11.5C2,6.25 6.25,2 11.5,2V4C7.36,4 4,7.36 4,11.5C4,15.64 7.36,19 11.5,19V20Z" />
                  </svg>
                </div>
                <div className="detail-content">
                  <h4>VISIBILITÉ</h4>
                  <p className="detail-value">10 km</p>
                  <p className="detail-desc">Bonne</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'hourly' && forecast.hourly && (
          <div className="hourly-forecast">
            <div className="hourly-list">
              {forecast.hourly.time.slice(0, 12).map((time, index) => {
                const hour = new Date(time).getHours();
                const temp = forecast.hourly.temperature_2m[index];
                const code = forecast.hourly.weathercode[index];
                
                return (
                  <div key={index} className="hourly-item">
                    <div className="hour-time">{hour}h</div>
                    <div className="hour-icon">
                      <div className={`small-icon ${getWeatherIcon(code)}`}></div>
                    </div>
                    <div className="hour-temp">{Math.round(temp)}°</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'weekly' && forecast.daily && (
          <div className="weekly-forecast">
            <div className="weekly-list">
              {forecast.daily.time.map((date, index) => {
                const dayName = new Date(date).toLocaleDateString('fr-FR', { weekday: 'short' });
                const dayNumber = new Date(date).getDate();
                const maxTemp = forecast.daily.temperature_2m_max[index];
                const minTemp = forecast.daily.temperature_2m_min[index];
                const code = forecast.daily.weathercode[index];
                
                return (
                  <div key={index} className="weekly-item">
                    <div className="day-info">
                      <div className="day-name">{dayName}</div>
                      <div className="day-number">{dayNumber}</div>
                    </div>
                    <div className="day-icon">
                      <div className={`small-icon ${getWeatherIcon(code)}`}></div>
                    </div>
                    <div className="day-temps">
                      <span className="day-max">{Math.round(maxTemp)}°</span>
                      <span className="day-min">{Math.round(minTemp)}°</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="current-time">
        <div className="time-icon">
          <svg viewBox="0 0 24 24">
            <path d="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z" />
          </svg>
        </div>
        <div className="time-text">
          Dernière mise à jour: {currentTime.toLocaleTimeString('fr-FR')}
        </div>
      </div>
    </div>
  );
};

export default WeatherInfo;