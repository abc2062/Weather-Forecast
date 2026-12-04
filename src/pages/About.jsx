
function About() {

  return (

    <div className="content-page">

      <h1>About WeatherApp</h1>

      <p>
        WeatherApp is a simple weather forecasting application
        developed using React. It provides current weather
        information and forecasts for different cities around
        the world.
      </p>

      <h2>Project Features</h2>

      <ul>
        <li>Live weather information</li>
        <li>Multiple city selection</li>
        <li>Current temperature and weather conditions</li>
        <li>Humidity, wind speed and precipitation</li>
        <li>Hourly weather forecast</li>
        <li>Seven-day weather forecast</li>
        <li>Celsius and Fahrenheit temperature options</li>
        <li>Saved temperature preferences</li>
      </ul>

      <h2>Technologies Used</h2>

      <ul>
        <li>React JS</li>
        <li>JavaScript</li>
        <li>HTML5</li>
        <li>CSS3</li>
        <li>React Router</li>
        <li>Open-Meteo Weather API</li>
        <li>Browser Local Storage</li>
      </ul>

      <h2>API Information</h2>

      <p>
        This application uses the Open-Meteo API to collect
        real-time weather information and weather forecasts.
        The API provides weather data without requiring an
        API key.
      </p>

    </div>

  );

}

export default About;
