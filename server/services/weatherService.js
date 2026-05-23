const axios = require('axios');
const dotenv = require('dotenv');
dotenv.config();

const API_KEY = process.env.OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

exports.getWeatherData = async (city) => {
  try {
    const response = await axios.get(`${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`);
    const data = response.data;
    
    // Logic to generate recommendation based on weather
    const temp = data.main.temp;
    const humidity = data.main.humidity;
    const weatherMain = data.weather[0].main;
    const windSpeed = data.wind.speed;

    let recommendation = "Conditions are optimal for regular farming activities.";
    
    if (weatherMain.toLowerCase().includes('rain')) {
      recommendation = "Avoid irrigation today due to expected rainfall. Check drainage systems.";
    } else if (temp > 35) {
      recommendation = "High temperature alert. Ensure adequate irrigation and consider shading for sensitive crops.";
    } else if (temp < 10) {
      recommendation = "Low temperature alert. Protect sensitive crops from frost if temperature drops further.";
    } else if (humidity > 80) {
      recommendation = "High humidity detected. Monitor for fungal diseases like powdery mildew.";
    } else if (windSpeed > 10) {
      recommendation = "Strong winds. Avoid spraying chemicals or fertilizers today.";
    }

    return {
      temperature: `${Math.round(temp)}°C`,
      humidity: `${humidity}%`,
      forecast: data.weather[0].description,
      windSpeed: `${windSpeed} m/s`,
      recommendation: recommendation
    };

  } catch (error) {
    console.error("Error fetching weather data:", error.message);
    throw new Error("Failed to fetch weather data.");
  }
};
