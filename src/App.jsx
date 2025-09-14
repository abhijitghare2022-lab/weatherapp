import React from "react";
import LiveTime from "./assets/Livetime";
import WeatherInfo from "./assets/weatherinfo";
import "./App.css";

function App() {
  return (
    <div className="wrapper">
      <h1>Weather Assistant</h1>
      <LiveTime />
      <WeatherInfo />
    </div>
  );
}

export default App;
