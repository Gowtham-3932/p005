import React, { useState } from 'react';
import './App.css';
import { APIURL, callApi } from './lib';

const App = () => {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const IMGURL = import.meta.env.BASE_URL;

  function getData() {
    setError("");
    setData(null);

    if (city.trim() === "") {
      setError("Enter name of the city");
      return;
    }

    setIsLoading(true);
    const URL = APIURL(city);
    callApi("GET", URL, "", loadData);
  }

  function loadData(res) {
    setIsLoading(false);

    // 🔥 IMPORTANT FIX
    if (res.cod && res.cod !== 200) {
      setError(res.message);
      return;
    }

    setData(res);
  }

  return (
    <div className='app'>
      <div className='header'>
        <img src={IMGURL + "weather-underground-icon-11-removebg-preview.png"} alt='' />
        Weather App
      </div>

      <div className='section'>
        <div className='inputdiv'>
          <input
            type='text'
            placeholder='Enter city name'
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={getData}>Search</button>
        </div>

        <div className='errMsg'>{error}</div>

        {/* ✅ Safe rendering */}
        {data && data.weather && (
          <div className='weatherinfo'>
            <img
              src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`}
              alt=''
            />
            <div>
              <h3>{data.name}</h3>
              <h1>{data.main.temp} °C</h1>
            </div>
            <div>
              <p><span>Condition</span><span>{data.weather[0].description}</span></p>
              <p><span>Humidity</span><span>{data.main.humidity}%</span></p>
              <p><span>Wind Speed</span><span>{data.wind.speed} m/s</span></p>
            </div>
          </div>
        )}
      </div>

      <div className='footer'>Copyright © 2026</div>

      {isLoading && (
        <div className='progress'>
          <img src={IMGURL + "loading.gif"} alt='' />
        </div>
      )}
    </div>
  );
}

export default App;
