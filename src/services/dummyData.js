export const currentWeatherCards = [
  { id: 1, label: 'Temperature', value: '19-26°C', subtitle: 'Current 22°C' },
  { id: 2, label: 'Precipitation', value: '4 mm', subtitle: 'Today' },
  { id: 3, label: 'Relative Humidity', value: '68%', subtitle: 'Comfortable' },
  { id: 4, label: 'UV Index', value: '5', subtitle: 'Moderate' },
  { id: 5, label: 'Sunrise / Sunset', value: '06:03 / 18:12', subtitle: 'Local Time' },
  { id: 6, label: 'Max Wind Speed', value: '18 km/h', subtitle: 'NE' },
  { id: 7, label: 'Precipitation Probability', value: '40%', subtitle: 'Max Today' },
  { id: 8, label: 'Air Quality Index', value: '67', subtitle: 'Moderate' },
  { id: 9, label: 'PM10', value: '54 µg/m³', subtitle: 'Good' },
  { id: 10, label: 'PM2.5', value: '32 µg/m³', subtitle: 'Moderate' },
  { id: 11, label: 'CO', value: '0.6 ppm', subtitle: '' },
  { id: 12, label: 'NO2', value: '12 ppb', subtitle: '' },
  { id: 13, label: 'SO2', value: '5 ppb', subtitle: '' },
  { id: 14, label: 'CO2', value: '410 ppm', subtitle: '' },
];

export const chartData = [
  { name: '00:00', tempC: 16, tempF: 61, humidity: 80, precipitation: 0.1, visibility: 11, wind: 5, pm10: 48, pm25: 29 },
  { name: '03:00', tempC: 15, tempF: 59, humidity: 83, precipitation: 0.3, visibility: 10, wind: 7, pm10: 52, pm25: 30 },
  { name: '06:00', tempC: 17, tempF: 63, humidity: 78, precipitation: 0.0, visibility: 12, wind: 8, pm10: 50, pm25: 31 },
  { name: '09:00', tempC: 21, tempF: 70, humidity: 65, precipitation: 0.0, visibility: 13, wind: 10, pm10: 47, pm25: 28 },
  { name: '12:00', tempC: 24, tempF: 75, humidity: 55, precipitation: 0.6, visibility: 14, wind: 12, pm10: 45, pm25: 26 },
  { name: '15:00', tempC: 26, tempF: 79, humidity: 50, precipitation: 1.0, visibility: 13, wind: 15, pm10: 53, pm25: 33 },
  { name: '18:00', tempC: 23, tempF: 73, humidity: 58, precipitation: 0.4, visibility: 12, wind: 13, pm10: 49, pm25: 30 },
  { name: '21:00', tempC: 20, tempF: 68, humidity: 65, precipitation: 0.0, visibility: 11, wind: 9, pm10: 46, pm25: 27 },
];

export const historyData = [
  { name: '2024-03-01', min: 14, max: 26, mean: 20, sunrise: 6.1, sunset: 18.2, precip: 5, windSpeed: 12, windDir: 65, pm10: 50, pm25: 31 },
  { name: '2024-04-01', min: 15, max: 27, mean: 21, sunrise: 6.0, sunset: 18.5, precip: 2, windSpeed: 11, windDir: 75, pm10: 48, pm25: 29 },
  { name: '2024-05-01', min: 17, max: 28, mean: 22, sunrise: 5.8, sunset: 19.1, precip: 6, windSpeed: 13, windDir: 80, pm10: 52, pm25: 33 },
  { name: '2024-06-01', min: 20, max: 31, mean: 25, sunrise: 5.6, sunset: 19.5, precip: 8, windSpeed: 14, windDir: 90, pm10: 55, pm25: 35 },
  { name: '2024-07-01', min: 22, max: 33, mean: 26, sunrise: 5.4, sunset: 19.7, precip: 10, windSpeed: 16, windDir: 100, pm10: 57, pm25: 38 },
];
