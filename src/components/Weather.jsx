import React, { useEffect, useRef, useState } from "react";
import "./Weather.css";
import atmosphere from "../assets/atmosphere.svg";
import clear from "../assets/clear.svg";
import clouds from "../assets/clouds.svg";
import drizzle from "../assets/drizzle.svg";
import rain from "../assets/rain.svg";
import snow from "../assets/snow.svg";
import thunderstorm from "../assets/thunderstorm.svg";
import wind from "../assets/wind.png";
import humidity from "../assets/humidity.png";

const Weather = () => {
  const searchRef = useRef()
    const [weatherData, setWeatherData] = useState(false)
    const allIcons = {
        "01d": clear,
        "01n": clear,
        "02d": clouds,
        "02n": clouds,
        "03d": clouds,
        "03n": clouds,
        "04d": drizzle,
        "04n": drizzle,
        "09d": rain,
        "09n": rain,
        "10d": rain,
        "10n": rain,
        "13d": snow,
        "13n": snow
    }
const search = async (city) => {
    try {
      if(city === ""){
        alert("enter city name")
        return;
      }
        const api = import.meta.env.VITE_APP_ID;
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${api}`;
        const response = await fetch(url)
        const data = await response.json()

        if(!response.ok){
          alert(data.message)
          return;
        }

        console.log(data)
        const icon = allIcons[data.weather[0].icon] || clear;
        setWeatherData({
            humidity: data.main.humidity,
            wind: data.wind.speed,
            temperature: Math.floor(data.main.temp),
            location: data.name,
            icon: icon

        })
    } catch (error) {
        setWeatherData(false);
        console.log("Error in fetching data ")
    }
}
useEffect(() => {
    search("London");
},[])
  return (
    <div className="weather">
      <div className="search-bar">
        <input ref={searchRef} type="text" placeholder="Search" />
        <i className="fa-solid fa-magnifying-glass" onClick={() =>{search(searchRef.current.value)}}></i>
      </div>
      <img src={weatherData.icon} alt="" className="weather-icon" />
      <p className="temperature">{weatherData.temperature}°C</p>
      <p className="location">{weatherData.location}</p>
      <div className="weather-data">
        <div className="col">
          <img src={humidity} alt="" />
          <div>
            <span>Humidity</span>
            <p>{weatherData.humidity}%</p>
          </div>
        </div>
        <div className="col">
          <img src={wind} alt="" />
          <div>
            <span>Wind</span>
            <p>{weatherData.wind} Km/h</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Weather;
