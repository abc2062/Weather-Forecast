
import { useState, useEffect } from "react";

import {
  cities,
  getWeather,
  getWeatherCondition
} from "../api/weatherApi";

function Home() {

  const [selectedCity, setSelectedCity] = useState(cities[0]);

  const [weather, setWeather] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  // Get saved temperature unit
  const [unit, setUnit] = useState(
    localStorage.getItem("temperatureUnit") || "C"
  );

  // Fetch weather data
  useEffect(() => {

    let active = true;

    async function fetchWeather() {

      setLoading(true);
      setError("");

      try {
        const data = await getWeather(selectedCity);

        if (active) {
          setWeather(data);
        }

      } catch (error) {

        if (active) {
          setError("Unable to load weather data.");
        }

      } finally {

        if (active) {
          setLoading(false);
        }

      }
    }

    fetchWeather();

    return () => {
      active = false;
    };

  }, [selectedCity]);

  // Change temperature unit
  const changeUnit = (value) => {

    setUnit(value);

    localStorage.setItem("temperatureUnit", value);

  };

  // Convert Celsius to Fahrenheit
  const convertTemp = (temp) => {

    if (temp === undefined || temp === null) {
      return "--";
    }

    if (unit === "F") {
      return Math.round((temp * 9 / 5) + 32);
    }

    return Math.round(temp);

  };

  // Weather icons
  const getWeatherIcon = (code, isDay = true) => {

    if (code === 0) return isDay ? "☀️" : "🌙";
    if (code === 1) return "🌤️";
    if (code === 2) return "⛅";
    if (code === 3) return "☁️";
    if (code === 45 || code === 48) return "🌫️";

    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
      return "🌧️";
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
      return "❄️";
    }

    if ([95, 96, 99].includes(code)) {
      return "⛈️";
    }

    return "🌤️";

  };

  // Get next 8 hours
  let hourlyForecast = [];

  if (weather) {

    let currentIndex = weather.hourly.time.findIndex(
      (time) => time >= weather.current.time
    );

    if (currentIndex === -1) {
      currentIndex = 0;
    }

    hourlyForecast = weather.hourly.time
      .slice(currentIndex, currentIndex + 8)
      .map((time, index) => {

        const i = currentIndex + index;

        return {
          time: time,
          temperature: weather.hourly.temperature_2m[i],
          code: weather.hourly.weather_code[i],
          rain: weather.hourly.precipitation_probability[i]
        };

      });

  }

  return (

    <main className="home">

      {/* Location and City Selection */}

      <section className="location-section">

        <div>
          <p className="small-heading">CURRENT LOCATION</p>

          <h2>
            📍 {selectedCity.name}, {selectedCity.country}
          </h2>
        </div>

        <div className="controls">

          <select
            value={selectedCity.name}
            onChange={(e) => {

              const city = cities.find(
                (item) => item.name === e.target.value
              );

              setSelectedCity(city);

            }}
          >

            {cities.map((city) => (

              <option key={city.name} value={city.name}>
                {city.name}, {city.country}
              </option>

            ))}

          </select>

          <div className="unit-buttons">

            <button
              className={unit === "C" ? "selected" : ""}
              onClick={() => changeUnit("C")}
            >
              °C
            </button>

            <button
              className={unit === "F" ? "selected" : ""}
              onClick={() => changeUnit("F")}
            >
              °F
            </button>

          </div>

        </div>

      </section>

      {/* Loading Message */}

      {loading && (
        <p className="message">Loading weather data...</p>
      )}

      {/* Error Message */}

      {error && (
        <p className="message error">{error}</p>
      )}

      {/* Weather Information */}

      {!loading && !error && weather && (

        <>

          {/* Current Weather */}

          <section className="current-weather">

            <div className="main-weather">

              <div className="weather-icon">
                {getWeatherIcon(
                  weather.current.weather_code,
                  weather.current.is_day === 1
                )}
              </div>

              <div>

                <h1>
                  {convertTemp(weather.current.temperature_2m)}
                  <span>°{unit}</span>
                </h1>

                <h3>
                  {getWeatherCondition(weather.current.weather_code)}
                </h3>

                <p className="feels-like">
                  Feels like {convertTemp(
                    weather.current.apparent_temperature
                  )}°{unit}
                </p>

              </div>

            </div>

            <div className="weather-details">

              <div className="detail-card">
                <span>💧</span>
                <p>Humidity</p>
                <h3>
                  {weather.current.relative_humidity_2m}%
                </h3>
              </div>

              <div className="detail-card">
                <span>💨</span>
                <p>Wind Speed</p>
                <h3>
                  {weather.current.wind_speed_10m} km/h
                </h3>
              </div>

              <div className="detail-card">
                <span>🌧️</span>
                <p>Precipitation</p>
                <h3>
                  {weather.current.precipitation} mm
                </h3>
              </div>

            </div>

          </section>

          {/* Hourly Forecast */}

          <section className="forecast-section">

            <h2>Hourly Forecast</h2>

            <div className="hourly-forecast">

              {hourlyForecast.map((hour, index) => (

                <div className="hour-card" key={hour.time}>

                  <p>
                    {index === 0
                      ? "Now"
                      : new Date(
                          hour.time
                        ).toLocaleTimeString("en-US", {
                          hour: "numeric",
                          hour12: true
                        })}
                  </p>

                  <span className="forecast-icon">
                    {getWeatherIcon(hour.code)}
                  </span>

                  <h3>
                    {convertTemp(hour.temperature)}°
                  </h3>

                  <small>{hour.rain ?? 0}% rain</small>

                </div>

              ))}

            </div>

          </section>

          {/* Seven Day Forecast */}

          <section className="forecast-section">

            <h2>7-Day Forecast</h2>

            <div className="weekly-forecast">

              {weather.daily.time.map((day, index) => (

                <div className="day-card" key={day}>

                  <p>
                    {index === 0
                      ? "Today"
                      : new Date(
                          day + "T12:00:00"
                        ).toLocaleDateString("en-US", {
                          weekday: "short"
                        })}
                  </p>

                  <span className="forecast-icon">
                    {getWeatherIcon(
                      weather.daily.weather_code[index]
                    )}
                  </span>

                  <div className="day-temperature">

                    <strong>
                      {convertTemp(
                        weather.daily.temperature_2m_max[index]
                      )}°
                    </strong>

                    <span>
                      {convertTemp(
                        weather.daily.temperature_2m_min[index]
                      )}°
                    </span>

                  </div>

                </div>

              ))}

            </div>

          </section>

        </>

      )}

    </main>

  );

}

export default Home;
