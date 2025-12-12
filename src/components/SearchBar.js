import React, { useState } from 'react';

const SearchBar = ({ onSearch, loading }) => {
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!loading && value.trim()) {
      onSearch(value);
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-input-container">
        <div className="search-icon">
          <svg viewBox="0 0 24 24">
            <path d="M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z" />
          </svg>
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Rechercher une ville..."
          className="search-input"
          disabled={loading}
          aria-label="Nom de la ville"
        />
        {value && (
          <button 
            type="button" 
            className="clear-button"
            onClick={() => setValue('')}
            aria-label="Effacer la recherche"
          >
            <svg viewBox="0 0 24 24">
              <path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" />
            </svg>
          </button>
        )}
      </div>
      <button 
        type="submit" 
        className={`search-button ${loading ? 'loading' : ''}`} 
        disabled={loading || !value.trim()}
        aria-label="Rechercher la météo"
      >
        {loading ? (
          <div className="button-loader"></div>
        ) : (
          <>
            <div className="button-icon">
              <svg viewBox="0 0 24 24">
                <path d="M14.3,16.7L19.6,11.4C20,11 20,10.4 19.6,10L14.3,4.7C13.9,4.3 13.3,4.3 12.9,4.7C12.5,5.1 12.5,5.7 12.9,6.1L16.2,9.4H5C4.4,9.4 4,9.8 4,10.4C4,11 4.4,11.4 5,11.4H16.2L12.9,14.7C12.5,15.1 12.5,15.7 12.9,16.1C13.3,16.5 13.9,16.5 14.3,16.1L14.3,16.7Z" />
              </svg>
            </div>
            <span>Rechercher</span>
          </>
        )}
      </button>
    </form>
  );
};

export default SearchBar;