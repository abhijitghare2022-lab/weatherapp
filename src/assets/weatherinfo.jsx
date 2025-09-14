import React, { useState } from "react";

const API_KEY = "187f4597c72fe034c7922998308de18d"; // Your API key

const WeatherInfo = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [cities, setCities] = useState([]);

  const fetchWeather = async () => {
    setError("");
    if (!city) return setError("Enter city name");
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!res.ok) throw new Error("Not found");
      const data = await res.json();

      setWeather(data);

      setCities(prev =>
        [
          ...prev.filter(c => c.name !== data.name), // remove duplicate city if any
          { name: data.name, temp: data.main.temp, condition: data.weather[0].main },
        ]
      );
      setCity("");
    } catch (e) {
      setWeather(null);
      setError("City not found");
    }
  };

  const getRecommendation = (weather) => {
    if (!weather) return "";
    if (weather.condition === "Rain") return "Take an umbrella! ☔";
    if (weather.temp < 15) return "Wear warm clothes! 🧣";
    if (weather.temp > 30) return "Stay hydrated! 🥤";
    return "Have a great day! 🙂";
  };

  return (
    <div className="weather-card">
      <input
        placeholder="Enter city"
        value={city}
        onChange={e => setCity(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") fetchWeather();
        }}
      />
      <button onClick={fetchWeather}>Check</button>
      {error && <div className="error">{error}</div>}

      {weather && (
        <>
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>
          <h3>
            {Math.round(weather.main.temp)}°C, {weather.weather[0].main}
          </h3>
          <div>Humidity: {weather.main.humidity}%</div>
          <div>Wind: {weather.wind.speed} m/s</div>
          <div className="recommend">{getRecommendation({temp: weather.main.temp, condition: weather.weather[0].main})}</div>
        </>
      )}

      {cities.length > 0 && (
        <div className="saved-cities">
          <h3>Saved Cities Weather</h3>
          {cities.map((cityObj, idx) => (
            <div key={idx} className="saved-city">
              <strong>{cityObj.name}</strong>: {Math.round(cityObj.temp)}°C, {cityObj.condition} — {getRecommendation(cityObj)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WeatherInfo;
