const weatherService = require('../services/weatherService');

exports.getWeather = async (req, res, next) => {
  try {
    const { city, lat, lon } = req.query;
    
    if (!city && (!lat || !lon)) {
      return res.status(400).json({ error: 'City or coordinates (lat, lon) are required.' });
    }

    let weatherData;
    if (lat && lon) {
      weatherData = await weatherService.getWeatherDataByCoords(lat, lon);
    } else {
      weatherData = await weatherService.getWeatherData(city);
    }
    
    res.status(200).json(weatherData);
  } catch (error) {
    console.error('Error in getWeather:', error);
    next(error);
  }
};
