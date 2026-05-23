import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const diagnoseCrop = async (imageFile) => {
  const formData = new FormData();
  formData.append('image', imageFile);

  const response = await axios.post(`${API_URL}/diagnose`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
  return response.data;
};

export const getWeatherData = async (city, lat, lon) => {
  let url = `${API_URL}/weather`;
  if (lat && lon) {
    url += `?lat=${lat}&lon=${lon}`;
  } else if (city) {
    url += `?city=${city}`;
  }
  const response = await axios.get(url);
  return response.data;
};

export const getScanHistory = async () => {
  const response = await axios.get(`${API_URL}/history`);
  return response.data.data;
};

export const getHistoryPrediction = async () => {
  const response = await axios.get(`${API_URL}/history/predict`);
  return response.data;
};

export const saveScanHistory = async (scanData) => {
  const response = await axios.post(`${API_URL}/history/save`, scanData);
  return response.data;
};
