/**
 * ============================================================================
 * WEATHERNOW – LIVE METEOROLOGICAL DASHBOARD
 * InternCircle Web Development Internship Project
 * Author: Kowsalya B
 *
 * Technologies: HTML5, CSS3, Vanilla JavaScript, Fetch API, Async/Await
 * APIs: Open-Meteo Geocoding API & Open-Meteo Forecast API (Zero Keys Needed)
 *
 * Features:
 * 1. Search by city name with input validation and Enter-key support.
 * 2. Real-time meteorological data: Temp, Feels-like, Humidity, Wind, Pressure.
 * 3. WMO Weather Code Interpreter with rich vector SVG icons.
 * 4. Dynamically rendered 5-Day Weather Forecast (Min & Max temperatures).
 * 5. Recent Search History stored in LocalStorage with one-click re-search.
 * 6. Celsius (&deg;C) and Fahrenheit (&deg;F) unit toggle.
 * 7. Browser Geolocation API support.
 * 8. Loading state indicators and robust error handling.
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Constants & Storage Keys
  const RECENT_CITIES_KEY = 'weathernow_recent_searches_v1';
  const DEFAULT_CITY = 'Chennai';

  // State Management
  let currentUnit = 'C'; // 'C' or 'F'
  let cachedWeatherData = null;
  let cachedLocationData = null;
  let recentCities = [];

  // DOM Elements
  const searchForm = document.getElementById('weather-search-form');
  const cityInput = document.getElementById('city-search-input');
  const clearSearchBtn = document.getElementById('clear-search-btn');
  const geoLocationBtn = document.getElementById('geo-location-btn');
  const statusAlertBox = document.getElementById('status-alert-box');
  const recentPillsWrap = document.getElementById('recent-pills-wrap');
  const loadingSpinner = document.getElementById('loading-spinner');
  const weatherDisplay = document.getElementById('weather-display');

  // Weather Display Elements
  const cityNameEl = document.getElementById('city-name');
  const cityCountryEl = document.getElementById('city-country');
  const currentTimestampEl = document.getElementById('current-timestamp');
  const currentTempEl = document.getElementById('current-temp');
  const currentUnitLetterEl = document.getElementById('current-unit-letter');
  const weatherConditionEl = document.getElementById('weather-condition');
  const feelsLikeTextEl = document.getElementById('feels-like-text');
  const weatherIconContainer = document.getElementById('weather-icon-container');

  // Metrics Elements
  const metricFeelsLike = document.getElementById('metric-feels-like');
  const metricHumidity = document.getElementById('metric-humidity');
  const metricWind = document.getElementById('metric-wind');
  const metricPressure = document.getElementById('metric-pressure');
  const metricConditionIndex = document.getElementById('metric-condition-index');

  // Forecast Container
  const forecastGrid = document.getElementById('forecast-grid');

  // Unit Buttons
  const unitCBtn = document.getElementById('unit-c-btn');
  const unitFBtn = document.getElementById('unit-f-btn');

  /* --------------------------------------------------------------------------
     1. WMO WEATHER CODE INTERPRETER & SVG ICONS
     -------------------------------------------------------------------------- */
  const getWeatherInfo = (code, isDay = 1) => {
    // Mapping standard WMO weather codes to user-friendly titles and custom SVGs
    switch (code) {
      case 0:
        return {
          title: 'Clear Sky',
          iconSvg: `
            <svg viewBox="0 0 64 64" width="100%" height="100%">
              <circle cx="32" cy="32" r="14" fill="#f59e0b"/>
              <g stroke="#f59e0b" stroke-width="3" stroke-linecap="round">
                <line x1="32" y1="6" x2="32" y2="12"/>
                <line x1="32" y1="52" x2="32" y2="58"/>
                <line x1="6" y1="32" x2="12" y2="32"/>
                <line x1="52" y1="32" x2="58" y2="32"/>
                <line x1="13.6" y1="13.6" x2="17.8" y2="17.8"/>
                <line x1="46.2" y1="46.2" x2="50.4" y2="50.4"/>
                <line x1="13.6" y1="50.4" x2="17.8" y2="46.2"/>
                <line x1="46.2" y1="17.8" x2="50.4" y2="13.6"/>
              </g>
            </svg>
          `
        };
      case 1:
      case 2:
        return {
          title: code === 1 ? 'Mainly Clear' : 'Partly Cloudy',
          iconSvg: `
            <svg viewBox="0 0 64 64" width="100%" height="100%">
              <circle cx="24" cy="24" r="11" fill="#f59e0b"/>
              <path d="M46 44a10 10 0 0 0-2-19.8A14 14 0 0 0 17 28a9 9 0 0 0-1 16z" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1.5"/>
            </svg>
          `
        };
      case 3:
        return {
          title: 'Overcast',
          iconSvg: `
            <svg viewBox="0 0 64 64" width="100%" height="100%">
              <path d="M48 46a11 11 0 0 0-3-21.6A16 16 0 0 0 16 30a10 10 0 0 0 0 16z" fill="#94a3b8" stroke="#64748b" stroke-width="1.5"/>
            </svg>
          `
        };
      case 45:
      case 48:
        return {
          title: 'Foggy Conditions',
          iconSvg: `
            <svg viewBox="0 0 64 64" width="100%" height="100%">
              <path d="M48 38a11 11 0 0 0-3-21.6A16 16 0 0 0 16 22a10 10 0 0 0 0 16z" fill="#cbd5e1"/>
              <line x1="14" y1="46" x2="50" y2="46" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
              <line x1="18" y1="52" x2="46" y2="52" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
            </svg>
          `
        };
      case 51:
      case 53:
      case 55:
        return {
          title: 'Light Drizzle',
          iconSvg: `
            <svg viewBox="0 0 64 64" width="100%" height="100%">
              <path d="M46 36a10 10 0 0 0-2-19.8A14 14 0 0 0 17 20a9 9 0 0 0-1 16z" fill="#cbd5e1"/>
              <line x1="22" y1="42" x2="20" y2="48" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
              <line x1="32" y1="42" x2="30" y2="48" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
              <line x1="42" y1="42" x2="40" y2="48" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
            </svg>
          `
        };
      case 61:
      case 63:
      case 65:
      case 80:
      case 81:
      case 82:
        return {
          title: code >= 65 || code === 82 ? 'Heavy Rain' : 'Moderate Rain',
          iconSvg: `
            <svg viewBox="0 0 64 64" width="100%" height="100%">
              <path d="M46 34a10 10 0 0 0-2-19.8A14 14 0 0 0 17 18a9 9 0 0 0-1 16z" fill="#94a3b8"/>
              <line x1="22" y1="40" x2="18" y2="52" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
              <line x1="32" y1="40" x2="28" y2="52" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
              <line x1="42" y1="40" x2="38" y2="52" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
            </svg>
          `
        };
      case 71:
      case 73:
      case 75:
      case 85:
      case 86:
        return {
          title: 'Snowfall',
          iconSvg: `
            <svg viewBox="0 0 64 64" width="100%" height="100%">
              <path d="M46 34a10 10 0 0 0-2-19.8A14 14 0 0 0 17 18a9 9 0 0 0-1 16z" fill="#e2e8f0"/>
              <circle cx="22" cy="46" r="2.5" fill="#38bdf8"/>
              <circle cx="32" cy="46" r="2.5" fill="#38bdf8"/>
              <circle cx="42" cy="46" r="2.5" fill="#38bdf8"/>
            </svg>
          `
        };
      case 95:
      case 96:
      case 99:
        return {
          title: 'Thunderstorm',
          iconSvg: `
            <svg viewBox="0 0 64 64" width="100%" height="100%">
              <path d="M46 32a10 10 0 0 0-2-19.8A14 14 0 0 0 17 16a9 9 0 0 0-1 16z" fill="#475569"/>
              <polygon points="30 36 22 48 30 48 26 58 40 44 32 44" fill="#fbbf24"/>
            </svg>
          `
        };
      default:
        return {
          title: 'Partly Cloudy',
          iconSvg: `
            <svg viewBox="0 0 64 64" width="100%" height="100%">
              <circle cx="24" cy="24" r="10" fill="#f59e0b"/>
              <path d="M46 42a9 9 0 0 0-2-17.8A13 13 0 0 0 18 26a8 8 0 0 0-1 16z" fill="#e2e8f0"/>
            </svg>
          `
        };
    }
  };

  /* --------------------------------------------------------------------------
     2. TEMPERATURE CONVERSION UTILITIES
     -------------------------------------------------------------------------- */
  const convertTemp = (celsius) => {
    if (celsius === null || celsius === undefined) return '--';
    if (currentUnit === 'F') {
      return Math.round((celsius * 9) / 5 + 32);
    }
    return Math.round(celsius);
  };

  /* --------------------------------------------------------------------------
     3. ALERTS & NOTIFICATIONS
     -------------------------------------------------------------------------- */
  const showAlert = (message, type = 'error') => {
    if (!statusAlertBox) return;
    statusAlertBox.className = `status-alert-box visible ${type}`;
    statusAlertBox.innerHTML = `
      <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18">
        <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
      </svg>
      <span>${escapeHtml(message)}</span>
    `;
  };

  const hideAlert = () => {
    if (!statusAlertBox) return;
    statusAlertBox.className = 'status-alert-box';
    statusAlertBox.innerHTML = '';
  };

  /* --------------------------------------------------------------------------
     4. RECENT SEARCHES MANAGEMENT (LOCALSTORAGE)
     -------------------------------------------------------------------------- */
  const loadRecentSearches = () => {
    try {
      const data = localStorage.getItem(RECENT_CITIES_KEY);
      recentCities = data ? JSON.parse(data) : ['Chennai', 'London', 'Tokyo', 'New York'];
    } catch (err) {
      recentCities = ['Chennai', 'London', 'Tokyo'];
    }
    renderRecentSearches();
  };

  const saveRecentCity = (cityName) => {
    if (!cityName) return;
    // Remove if already exists (case-insensitive)
    recentCities = recentCities.filter(c => c.toLowerCase() !== cityName.toLowerCase());
    // Prepend to top
    recentCities.unshift(cityName);
    // Keep top 6
    if (recentCities.length > 6) recentCities.pop();
    try {
      localStorage.setItem(RECENT_CITIES_KEY, JSON.stringify(recentCities));
    } catch (err) {
      console.warn('LocalStorage save error:', err);
    }
    renderRecentSearches();
  };

  const renderRecentSearches = () => {
    if (!recentPillsWrap) return;
    recentPillsWrap.innerHTML = '';

    recentCities.forEach(city => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'recent-pill-btn';
      btn.textContent = city;
      btn.addEventListener('click', () => {
        cityInput.value = city;
        fetchWeatherByCity(city);
      });
      recentPillsWrap.appendChild(btn);
    });
  };

  /* --------------------------------------------------------------------------
     5. ASYNC/AWAIT FETCH API IMPLEMENTATION
     -------------------------------------------------------------------------- */
  /**
   * Step 1: Geocode City Name -> Lat, Lon, Country
   */
  const geocodeCity = async (cityName) => {
    const cleanQuery = cityName.trim();
    if (!cleanQuery) throw new Error('Please enter a valid city name.');

    const geocodingUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cleanQuery)}&count=1&language=en&format=json`;
    const response = await fetch(geocodingUrl);

    if (!response.ok) {
      throw new Error(`Geocoding service unavailable (HTTP ${response.status}).`);
    }

    const data = await response.json();
    if (!data.results || data.results.length === 0) {
      throw new Error(`City "${cleanQuery}" could not be found. Please check spelling.`);
    }

    const result = data.results[0];
    return {
      name: result.name,
      country: result.country || '',
      admin1: result.admin1 || '',
      latitude: result.latitude,
      longitude: result.longitude
    };
  };

  /**
   * Step 2: Fetch Live Weather & 5-Day Forecast
   */
  const fetchWeatherData = async (latitude, longitude) => {
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,surface_pressure,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=6`;
    const response = await fetch(weatherUrl);

    if (!response.ok) {
      throw new Error(`Weather service unavailable (HTTP ${response.status}).`);
    }

    return await response.json();
  };

  /**
   * Master Workflow: Search City -> Geocode -> Fetch Weather -> Render
   */
  const fetchWeatherByCity = async (cityName) => {
    hideAlert();
    setLoadingState(true);

    try {
      const location = await geocodeCity(cityName);
      const weather = await fetchWeatherData(location.latitude, location.longitude);

      cachedLocationData = location;
      cachedWeatherData = weather;

      renderCurrentWeather(location, weather);
      renderForecast(weather);
      saveRecentCity(location.name);
    } catch (error) {
      console.error('Weather Fetch Error:', error);
      showAlert(error.message || 'An error occurred while fetching weather data.');
    } finally {
      setLoadingState(false);
    }
  };

  /**
   * Geolocation Reverse Search
   */
  const fetchWeatherByCoords = async (lat, lon) => {
    hideAlert();
    setLoadingState(true);

    try {
      const weather = await fetchWeatherData(lat, lon);
      const location = {
        name: 'My Current Location',
        country: `Lat: ${lat.toFixed(2)}°, Lon: ${lon.toFixed(2)}°`,
        admin1: ''
      };

      cachedLocationData = location;
      cachedWeatherData = weather;

      renderCurrentWeather(location, weather);
      renderForecast(weather);
    } catch (error) {
      console.error('Coordinates Weather Error:', error);
      showAlert('Could not retrieve weather for your coordinates.');
    } finally {
      setLoadingState(false);
    }
  };

  /* --------------------------------------------------------------------------
     6. DOM MANIPULATION & RENDERING
     -------------------------------------------------------------------------- */
  const setLoadingState = (isLoading) => {
    if (loadingSpinner) loadingSpinner.style.display = isLoading ? 'flex' : 'none';
    if (weatherDisplay) weatherDisplay.style.opacity = isLoading ? '0.35' : '1';
  };

  /**
   * Render Current Weather Card
   */
  const renderCurrentWeather = (location, weather) => {
    const current = weather.current;
    if (!current) return;

    // Location & Time
    if (cityNameEl) cityNameEl.textContent = location.name;
    if (cityCountryEl) {
      const parts = [location.admin1, location.country].filter(Boolean);
      cityCountryEl.textContent = parts.join(', ');
    }

    if (currentTimestampEl) {
      const now = new Date();
      currentTimestampEl.textContent = `Updated ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    }

    // Temperature & Condition
    const weatherInfo = getWeatherInfo(current.weather_code);
    if (currentTempEl) currentTempEl.textContent = convertTemp(current.temperature_2m);
    if (currentUnitLetterEl) currentUnitLetterEl.textContent = currentUnit;
    if (weatherConditionEl) weatherConditionEl.textContent = weatherInfo.title;

    if (feelsLikeTextEl) {
      const feelsLikeConverted = convertTemp(current.apparent_temperature);
      feelsLikeTextEl.textContent = `Feels like ${feelsLikeConverted}°${currentUnit} • Atmospheric readings updated`;
    }

    if (weatherIconContainer) {
      weatherIconContainer.innerHTML = weatherInfo.iconSvg;
    }

    // Detailed Metrics (5 cards)
    if (metricFeelsLike) metricFeelsLike.textContent = `${convertTemp(current.apparent_temperature)}°${currentUnit}`;
    if (metricHumidity) metricHumidity.textContent = `${current.relative_humidity_2m}%`;
    if (metricWind) metricWind.textContent = `${Math.round(current.wind_speed_10m)} km/h`;
    if (metricPressure) metricPressure.textContent = `${Math.round(current.surface_pressure)} hPa`;
    if (metricConditionIndex) {
      const indexText = current.relative_humidity_2m > 80 ? 'High Humidity' : (current.wind_speed_10m > 25 ? 'Breezy' : 'Comfortable');
      metricConditionIndex.textContent = indexText;
    }
  };

  /**
   * Render 5-Day Forecast Grid
   */
  const renderForecast = (weather) => {
    if (!forecastGrid || !weather.daily) return;
    forecastGrid.innerHTML = '';

    const daily = weather.daily;
    const daysCount = Math.min(daily.time.length, 6);

    // Skip index 0 (today) to display the next 5 days
    for (let i = 1; i < daysCount; i++) {
      const dateStr = daily.time[i];
      const dateObj = new Date(dateStr);
      const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
      const monthDay = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

      const wCode = daily.weather_code[i];
      const wInfo = getWeatherInfo(wCode);
      const maxTemp = convertTemp(daily.temperature_2m_max[i]);
      const minTemp = convertTemp(daily.temperature_2m_min[i]);

      const card = document.createElement('div');
      card.className = 'forecast-day-card';
      card.innerHTML = `
        <h4 class="forecast-day-title">${dayName}</h4>
        <span class="forecast-date-label">${monthDay}</span>
        <div class="forecast-icon-box" aria-hidden="true">
          ${wInfo.iconSvg}
        </div>
        <span class="forecast-condition-name">${wInfo.title}</span>
        <div class="forecast-temps-row">
          <span class="temp-high" title="Maximum Temperature">${maxTemp}&deg;</span>
          <span class="temp-low" title="Minimum Temperature">${minTemp}&deg;</span>
        </div>
      `;

      forecastGrid.appendChild(card);
    }
  };

  /* --------------------------------------------------------------------------
     7. TEMPERATURE UNIT TOGGLE (&deg;C / &deg;F)
     -------------------------------------------------------------------------- */
  const setTemperatureUnit = (unit) => {
    if (currentUnit === unit) return;
    currentUnit = unit;

    if (unit === 'C') {
      unitCBtn.classList.add('active');
      unitCBtn.setAttribute('aria-pressed', 'true');
      unitFBtn.classList.remove('active');
      unitFBtn.setAttribute('aria-pressed', 'false');
    } else {
      unitFBtn.classList.add('active');
      unitFBtn.setAttribute('aria-pressed', 'true');
      unitCBtn.classList.remove('active');
      unitCBtn.setAttribute('aria-pressed', 'false');
    }

    // Re-render currently cached data without network roundtrip
    if (cachedLocationData && cachedWeatherData) {
      renderCurrentWeather(cachedLocationData, cachedWeatherData);
      renderForecast(cachedWeatherData);
    }
  };

  if (unitCBtn) unitCBtn.addEventListener('click', () => setTemperatureUnit('C'));
  if (unitFBtn) unitFBtn.addEventListener('click', () => setTemperatureUnit('F'));

  /* --------------------------------------------------------------------------
     8. SEARCH FORM & INPUT EVENT LISTENERS
     -------------------------------------------------------------------------- */
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = cityInput.value.trim();
      if (!query) {
        showAlert('Please enter a city name to search.', 'error');
        cityInput.focus();
        return;
      }
      fetchWeatherByCity(query);
    });
  }

  // Clear button visibility & action
  if (cityInput && clearSearchBtn) {
    cityInput.addEventListener('input', () => {
      clearSearchBtn.style.display = cityInput.value.length > 0 ? 'block' : 'none';
      if (cityInput.value.length === 0) hideAlert();
    });

    clearSearchBtn.addEventListener('click', () => {
      cityInput.value = '';
      clearSearchBtn.style.display = 'none';
      cityInput.focus();
      hideAlert();
    });
  }

  // Geolocation Button
  if (geoLocationBtn) {
    geoLocationBtn.addEventListener('click', () => {
      if (!navigator.geolocation) {
        showAlert('Geolocation is not supported by your browser.', 'error');
        return;
      }

      showAlert('Detecting your GPS location...', 'info');
      navigator.geolocation.getCurrentPosition(
        (position) => {
          hideAlert();
          fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          console.warn('Geolocation Error:', error);
          showAlert('Location access was denied or timed out. Please search manually.', 'error');
        },
        { timeout: 8000 }
      );
    });
  }

  /* --------------------------------------------------------------------------
     9. UTILITY SANITIZATION
     -------------------------------------------------------------------------- */
  function escapeHtml(string) {
    const div = document.createElement('div');
    div.innerText = string;
    return div.innerHTML;
  }

  /* --------------------------------------------------------------------------
     10. INITIALIZATION
     -------------------------------------------------------------------------- */
  loadRecentSearches();
  fetchWeatherByCity(DEFAULT_CITY);
});
