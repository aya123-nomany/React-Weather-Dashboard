import React, { useEffect, useState } from 'react';

const CityItem = ({ city }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [timeData, setTimeData] = useState(null);

  useEffect(() => {
    if (city) {
      setIsVisible(false);
      setTimeout(() => setIsVisible(true), 100);

      fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&timezone=auto`)
        .then(res => res.json())
        .then(data => setTimeData(data))
        .catch(console.error);
    }
  }, [city]);

  if (!city) {
    return null;
  }

  const getCountryFlag = (countryCode) => {
    return countryCode;
  };

  const getPopulationText = (population) => {
    if (!population) return 'Non disponible';
    if (population > 1000000) return `${(population / 1000000).toFixed(1)} million`;
    if (population > 1000) return `${Math.round(population / 1000)}k`;
    return population.toString();
  };

  return (
    <div className={`city-item-container ${isVisible ? 'visible' : ''}`}>
      <div className="city-header">
        <div className="city-icon">
          <svg viewBox="0 0 24 24">
            <path d="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z" />
          </svg>
        </div>
        <div className="city-info">
          <h2 className="city-title">{city.name}</h2>
          <div className="city-meta">
            <span className="city-country">{city.country}</span>
            {city.admin1 && <span className="city-region"> • {city.admin1}</span>}
          </div>
        </div>
        <div className="city-coordinates">
          <div className="coordinate-item">
            <span className="coord-label">Latitude</span>
            <span className="coord-value">{city.latitude.toFixed(4)}°</span>
          </div>
          <div className="coordinate-item">
            <span className="coord-label">Longitude</span>
            <span className="coord-value">{city.longitude.toFixed(4)}°</span>
          </div>
        </div>
      </div>
      
      <div className="city-details">
        <div className="detail-row">
          <div className="detail-item">
            <div className="detail-label">
              <svg viewBox="0 0 24 24" className="detail-icon-small">
                <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M7.07,18.28C7.5,17.38 10.12,16.5 12,16.5C13.88,16.5 16.5,17.38 16.93,18.28C15.57,19.36 13.86,20 12,20C10.14,20 8.43,19.36 7.07,18.28M18.36,16.83C16.93,15.09 13.46,14.5 12,14.5C10.54,14.5 7.07,15.09 5.64,16.83C4.62,15.5 4,13.82 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,13.82 19.38,15.5 18.36,16.83M12,6C10.06,6 8.5,7.56 8.5,9.5C8.5,11.44 10.06,13 12,13C13.94,13 15.5,11.44 15.5,9.5C15.5,7.56 13.94,6 12,6M12,11A1.5,1.5 0 0,1 10.5,9.5A1.5,1.5 0 0,1 12,8A1.5,1.5 0 0,1 13.5,9.5A1.5,1.5 0 0,1 12,11Z" />
              </svg>
              Population
            </div>
            <div className="detail-value-large">{getPopulationText(city.population)}</div>
          </div>
          
          <div className="detail-item">
            <div className="detail-label">
              <svg viewBox="0 0 24 24" className="detail-icon-small">
                <path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.22,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.22,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.68 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" />
              </svg>
              Fuseau horaire
            </div>
            <div className="detail-value-large">
              {timeData?.timezone || 'UTC'}
            </div>
          </div>
          
          <div className="detail-item">
            <div className="detail-label">
              <svg viewBox="0 0 24 24" className="detail-icon-small">
                <path d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12C4,14.39 5.05,16.53 6.71,18H9V12H17L19.15,15.59C19.69,14.5 20,13.29 20,12A8,8 0 0,0 12,4Z" />
              </svg>
              Altitude
            </div>
            <div className="detail-value-large">
              {city.elevation ? `${Math.round(city.elevation)} m` : 'Non disponible'}
            </div>
          </div>
        </div>
      </div>
      
      <div className="city-map">
        <div className="map-container">
          <div className="map-grid">
            <div className="latitude-lines">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="lat-line"></div>
              ))}
            </div>
            <div className="longitude-lines">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="long-line"></div>
              ))}
            </div>
            <div 
              className="city-marker"
              style={{
                left: `${((city.longitude + 180) / 360) * 100}%`,
                top: `${((90 - city.latitude) / 180) * 100}%`
              }}
            >
              <div className="marker-dot"></div>
              <div className="marker-ring"></div>
            </div>
          </div>
          <div className="map-coordinates-display">
            <div className="coord-display">
              <span className="coord-type">Lat:</span>
              <span className="coord-value">{city.latitude.toFixed(2)}°</span>
            </div>
            <div className="coord-display">
              <span className="coord-type">Long:</span>
              <span className="coord-value">{city.longitude.toFixed(2)}°</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CityItem;