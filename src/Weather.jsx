import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios"; 
import CityTable from "./CityTable"; 

const API_KEY = "2531e58aad4d2ba95f13d9d6f187aa4f";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [history, setHistory] = useState([]); 

  const getWeather = async () => {
    if (!city) return;

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather`,
        {
          params: {
            q: city,
            appid: API_KEY,
            units: "metric",
          },
        }
      );

      const data = response.data;

      if (response.status === 200) {
        const weatherData = {
          name: data.name,
          country: data.sys.country,
          temp: data.main.temp,
          description: data.weather[0].description,
          main: data.weather[0].main,
          icon: data.weather[0].icon,
        };

        setWeather(weatherData);
        setHistory((prev) => [...prev, weatherData]); 
      } else {
        setWeather(null);
        alert("City not found!");
      }
    } catch (error) {
      console.error(error);
      alert("Error fetching weather!");
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 p-5">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="backdrop-blur-lg bg-white/20 shadow-2xl rounded-3xl p-10 w-96 text-white text-center mb-8"
      >
        <h1 className="text-3xl font-bold mb-2">🌤 Weather Report</h1>
        <p className="mb-6 text-sm text-gray-200">
          Get the latest weather updates for your city
        </p>

        <input
          type="text"
          placeholder="Enter your city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full p-3 rounded-xl border-none outline-none text-black mb-4"
        />

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          onClick={getWeather}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg"
        >
          Get Report
        </motion.button>

        {weather && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mt-6 p-5 bg-white/10 rounded-xl shadow-inner"
          >
            <img
              src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
              alt="weather icon"
              className="mx-auto"
            />
            <p className="text-xl font-bold">{weather.name}, {weather.country}</p>
            <p className="text-2xl font-semibold">{weather.temp}°C</p>
            <p className="capitalize">{weather.main} – {weather.description}</p>
          </motion.div>
        )}
      </motion.div>

      <CityTable history={history} />
    </div>
  );
}

export default Weather;
