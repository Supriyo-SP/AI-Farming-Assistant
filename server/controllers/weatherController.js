const weatherService = require('../services/weatherService');

exports.getWeather = async (req, res, next) => {
  try {
    const { city } = req.query;
    
    if (!city) {
      return res.status(400).json({ error: 'City parameter is required.' });
    }

    const weatherData = await weatherService.getWeatherData(city);
    
    res.status(200).json(weatherData);
  } catch (error) {
    console.error('Error in getWeather:', error);
    next(error);
  }
};
