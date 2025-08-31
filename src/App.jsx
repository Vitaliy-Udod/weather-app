import axios from "axios";
import { useState } from "react";

function App() {
  const [weatherData, setWeatherData] = useState({});
  const [currentCity, setCurrentCity] = useState("");

  const API_KEY = "a06f9c82ca89e18a833194e6c23b41e9";

  const getWeatgerData = () => {
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${currentCity}&appid=${API_KEY}`
      )
      .then((resp) => {
        setWeatherData(resp.data);
      });
  };

  const searchClick = (e) => {
    e.preventDefault();
    if (!currentCity.length) {
      return;
    }
    setWeatherData({});
    getWeatgerData();
    setCurrentCity("");
  };

  return (
    <div className="min-h-screen text-center text-white flex items-center justify-center flex-col bg-[#222831] px-3">
      <h1 className="relative text-5xl font-bold mb-20">
        My weather
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="yellow"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="size-9 absolute -top-5 -right-7"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
          />
        </svg>
      </h1>
      <form className="relative mb-14" onSubmit={searchClick}>
        <input
          className="p-3 pr-10 border border-white rounded-2xl w-xs"
          value={currentCity}
          onChange={(e) => {
            setCurrentCity(e.target.value);
          }}
          type="text"
          placeholder="Enter your city"
        />
        <svg
          onClick={searchClick}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="absolute size-6 top-3 right-3 cursor-pointer"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
          />
        </svg>
      </form>

      {weatherData.name !== undefined ? (
        <>
          <h2 className="text-yellow-200 text-4xl font-bold mb-10">
            Today in {weatherData.name}({weatherData.sys.country}){" "}
            {weatherData.weather[0].description}
          </h2>

          <p className="mb-5 text-2xl">
            Temperature: {Math.round(weatherData.main.temp - 273.15)} °C
          </p>

          <p className="text-2xl">
            Wind speed: {Math.round(weatherData.wind.speed)} m/s
          </p>
        </>
      ) : (
        <h2 className="text-yellow-200 text-4xl font-bold">Enter your city</h2>
      )}
    </div>
  );
}

export default App;
