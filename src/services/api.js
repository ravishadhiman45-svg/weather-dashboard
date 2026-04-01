import axios from "axios";

const BASE_URL = "https://api.open-meteo.com/v1/forecast";

export const fetchWeatherData = async (lat, lon) => {
  const response = await axios.get(BASE_URL, {
    params: {
      latitude: lat,
      longitude: lon,
      hourly: [
        "temperature_2m",
        "relativehumidity_2m",
        "precipitation",
        "precipitation_probability",
        "visibility",
        "windspeed_10m",
      ].join(","),
      daily: [
        "temperature_2m_max",
        "temperature_2m_min",
        "sunrise",
        "sunset",
      ].join(","),
      current_weather: true,
      timezone: "auto",
    },
  });

  return response.data;
};

// AIR QUALITY API
export const fetchAirQuality = async (lat, lon) => {
  const response = await axios.get(
    "https://air-quality-api.open-meteo.com/v1/air-quality",
    {
      params: {
        latitude: lat,
        longitude: lon,
        hourly: [
          "pm10",
          "pm2_5",
          "carbon_monoxide",
          "nitrogen_dioxide",
          "sulphur_dioxide",
        ].join(","),
      },
    }
  );

  return response.data;
};

// REVERSE GEOCODING API (prefers Open-Meteo and fallbacks to Nominatim)
export const fetchCityName = async (lat, lon) => {
  try {
    const openMeteoResp = await fetch(
      `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${lat}&longitude=${lon}&language=en&count=1`
    );
    const openMeteoData = await openMeteoResp.json();

    if (openMeteoData?.results?.length > 0) {
      const result = openMeteoData.results[0];
      const place = result.name || result.locality || result.admin1 || result.admin2 || "";
      const state = result.admin1 || result.admin2 || "";
      const country = result.country || "";
      const parts = [place, state, country].filter(Boolean);
      if (parts.length > 0) return parts.join(", ");
    }
  } catch (err) {
    // ignore and fallback
  }

  // Fallback to Nominatim if Open-Meteo has no result
  try {
    const nominatimResp = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`,
      { headers: { "Accept-Language": "en" } }
    );
    const nominatimData = await nominatimResp.json();
    const address = nominatimData.address || {};
    const place =
      address.city ||
      address.town ||
      address.village ||
      address.municipality ||
      address.county ||
      address.suburb ||
      address.district ||
      address.region ||
      "";
    const state = address.state || "";
    const country = address.country || "";
    const parts = [place, state, country].filter(Boolean);
    if (parts.length > 0) return parts.join(", ");
  } catch (err) {
    // ignore
  }

  // final fallback to coordinates
  return `${lat.toFixed(4)}, ${lon.toFixed(4)}`;
};

export const fetchHistoricalData = async (lat, lon, start, end) => {
  const res = await fetch(
    `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&start_date=${start}&end_date=${end}&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_sum,windspeed_10m_max&timezone=auto`
  );

  return res.json();
};

