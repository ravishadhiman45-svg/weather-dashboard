import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import WeatherCard from "../components/WeatherCard";
import ChartContainer from "../components/ChartContainer";

import useLocation from "../hooks/useLocation";
import {
  fetchWeatherData,
  fetchAirQuality,
  fetchCityName,
} from "../services/api";
import {
  Loader2,
  MapPinOff,
  Sun,
  Cloud,
  Droplet,
  Wind,
  Sunrise,
  Sunset,
  Thermometer,
} from "lucide-react";

const CurrentWeather = () => {
  const [unit, setUnit] = useState("C");

  const { lat, lon, loading, error } = useLocation();

  const [weather, setWeather] = useState(null);
  const [air, setAir] = useState(null);
  const [locationName, setLocationName] = useState("Locating...");

  const weatherCodeMap = {
    0: "Clear Sky",
    1: "Mainly Clear",
    2: "Partly Cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing Rime Fog",
    51: "Drizzle",
    53: "Moderate Drizzle",
    55: "Dense Drizzle",
    56: "Freezing Drizzle",
    57: "Dense Freezing Drizzle",
    61: "Slight Rain",
    63: "Moderate Rain",
    65: "Heavy Rain",
    66: "Freezing Rain",
    67: "Heavy Freezing Rain",
    71: "Snow Fall",
    73: "Moderate Snow",
    75: "Heavy Snow",
    80: "Light Rain Showers",
    81: "Moderate Rain Showers",
    82: "Violent Rain Showers",
    95: "Thunderstorm",
    96: "Thunderstorm with Hail",
    99: "Thunderstorm with Heavy Hail",
  };

  const weatherCondition = weather
    ? weatherCodeMap[weather.current_weather.weathercode] || "Unknown"
    : "Loading...";

  const conditionIcon = (() => {
    const code = weather?.current_weather?.weathercode;
    if (code === 0) return Sun;
    if ([1, 2, 3].includes(code)) return Cloud;
    if ([45, 48, 51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code))
      return Droplet;
    if ([95, 96, 99].includes(code)) return Wind;
    return Sun;
  })();

  const ConditionIcon = conditionIcon;

  useEffect(() => {
    if (lat && lon) {
      fetchWeatherData(lat, lon).then(setWeather);
      fetchAirQuality(lat, lon).then(setAir);

      fetchCityName(lat, lon)
        .then((name) => {
          setLocationName(name || `${lat.toFixed(4)}, ${lon.toFixed(4)}`);
        })
        .catch(() => setLocationName(`${lat.toFixed(4)}, ${lon.toFixed(4)}`));
    }
  }, [lat, lon]);

  // Chart Data
  const chartData =
    weather?.hourly?.time?.map((time, index) => ({
      name: time.slice(11, 16),
      tempC: weather.hourly.temperature_2m[index],
      tempF: (weather.hourly.temperature_2m[index] * 9) / 5 + 32,
      humidity: weather.hourly.relativehumidity_2m[index],
      precipitation: weather.hourly.precipitation[index],
      visibility: weather.hourly.visibility[index],
      wind: weather.hourly.windspeed_10m[index],
      pm10: air?.hourly?.pm10?.[index] || 0,
      pm25: air?.hourly?.pm2_5?.[index] || 0,
    })) || [];

  const tempKey = unit === "C" ? "tempC" : "tempF";
  const tempSymbol = unit;

  const currentTemp = weather
    ? unit === "C"
      ? weather.current_weather.temperature
      : (weather.current_weather.temperature * 9) / 5 + 32
    : null;

  const currentHour = weather?.current_weather?.time;
  const currentHourIndex = weather?.hourly?.time?.findIndex(
    (t) => t === currentHour,
  );
  const chanceRain =
    currentHourIndex >= 0
      ? weather?.hourly?.precipitation_probability?.[currentHourIndex]
      : (weather?.hourly?.precipitation_probability?.[0] ?? null);

  const airQualityText = air
    ? `PM10 ${air.hourly.pm10[0]} / PM2.5 ${air.hourly.pm2_5[0]}`
    : "N/A";

  // Loading states — must be AFTER all hooks
  if (loading)
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center">
        <div className="bg-blue-100 p-6 rounded-full mb-4 shadow-md animate-pulse">
          <Loader2 className="h-8 w-8 text-blue-500 animate-spin" />
        </div>
        <h2 className="text-lg font-semibold text-slate-700">
          Detecting your location...
        </h2>
        <p className="text-sm text-slate-500 mt-1">Please allow GPS access</p>
      </div>
    );

  if (error)
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center">
        <div className="bg-red-100 p-6 rounded-full mb-4 shadow-md">
          <MapPinOff className="h-8 w-8 text-red-500" />
        </div>
        <h2 className="text-lg font-semibold text-red-600">Location Error</h2>
        <p className="text-sm text-slate-500 mt-1">{error}</p>
      </div>
    );

  if (!weather)
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center">
        <div className="bg-indigo-100 p-6 rounded-full mb-4 shadow-md animate-pulse">
          <Cloud className="h-8 w-8 text-indigo-500 animate-bounce" />
        </div>
        <h2 className="text-lg font-semibold text-slate-700">
          Loading weather data...
        </h2>
        <p className="text-sm text-slate-500 mt-1">Fetching latest updates</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-500 via-purple-500 to-sky-500 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">

        {/* Hero card */}
        <div className="rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-8 shadow-2xl text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3">
            <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs uppercase tracking-wide">
              {locationName}
            </span>
            <div className="flex items-center gap-4">
              <p className="text-6xl font-bold leading-none">
                {currentTemp?.toFixed(1)}°{tempSymbol}
              </p>
              <div className="flex flex-col text-right">
                <p className="text-xl font-semibold">{weatherCondition}</p>
                <p className="text-sm text-white/80">
                  Humidity: {weather.hourly.relativehumidity_2m[0]}% | Wind:{" "}
                  {weather.current_weather.windspeed} km/h
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-white/80">Temp unit:</span>
              <button
                onClick={() => setUnit("C")}
                className={`px-3 py-1 rounded-full text-sm border ${
                  unit === "C"
                    ? "bg-white text-indigo-700"
                    : "bg-white/20 text-white border-white/40"
                }`}
              >
                °C
              </button>
              <button
                onClick={() => setUnit("F")}
                className={`px-3 py-1 rounded-full text-sm border ${
                  unit === "F"
                    ? "bg-white text-indigo-700"
                    : "bg-white/20 text-white border-white/40"
                }`}
              >
                °F
              </button>
            </div>
            <div className="mt-2 text-white/90 flex flex-wrap gap-4">
              <div className="flex items-center gap-1 text-sm">
                <Sunset className="h-4 w-4 text-pink-300" />
                <span>
                  Sunset{" "}
                  {new Date(weather.daily.sunset[0]).toLocaleTimeString()}
                </span>
              </div>
              <div className="flex items-center gap-1 text-sm">
                <Droplet className="h-4 w-4 text-blue-200" />
                <span>
                  Rain:{" "}
                  {chanceRain !== null ? `${chanceRain.toFixed(0)}%` : "N/A"}
                </span>
              </div>
            </div>
          </div>
          <div className="text-white">
            {ConditionIcon && (
              <ConditionIcon className="h-28 w-28 text-yellow-300" />
            )}
          </div>
        </div>

        {/* Stat cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <WeatherCard
            label="Temperature"
            value={`${currentTemp?.toFixed(1)}°${tempSymbol}`}
            icon={Thermometer}
            iconColor="text-orange-500"
          />
          <WeatherCard
            label="Humidity"
            value={`${weather.hourly.relativehumidity_2m[0]}%`}
            icon={Droplet}
            iconColor="text-blue-500"
          />
          <WeatherCard
            label="Wind Speed"
            value={`${weather.current_weather.windspeed} km/h`}
            icon={Wind}
            iconColor="text-green-500"
          />
          <WeatherCard
            label="Sunrise"
            value={new Date(weather.daily.sunrise[0]).toLocaleTimeString()}
            icon={Sunrise}
            iconColor="text-amber-400"
          />
          <WeatherCard
            label="Sunset"
            value={new Date(weather.daily.sunset[0]).toLocaleTimeString()}
            icon={Sunset}
            iconColor="text-pink-400"
          />
          <WeatherCard
            label="Rain Chances"
            value={chanceRain !== null ? `${chanceRain.toFixed(0)}%` : "N/A"}
            icon={Droplet}
            iconColor="text-blue-400"
          />
          <WeatherCard
            label="Air Quality"
            value={airQualityText}
            icon={Cloud}
            iconColor="text-purple-500"
          />
        </section>

        {/* Charts section */}
        <section className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">

          {/* Temperature */}
          <ChartContainer
            title={`Temperature (${unit})`}
            icon={Thermometer}
            iconColor="text-red-500"
          >
            <div className="overflow-x-auto scrollbar-hide">
              <div style={{ width: "800px", height: "280px" }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line dataKey={tempKey} stroke="#6366f1" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </ChartContainer>

          {/* Humidity */}
          <ChartContainer
            title="Humidity"
            icon={Droplet}
            iconColor="text-blue-500"
          >
            <div className="overflow-x-auto scrollbar-hide">
              <div style={{ width: "800px", height: "280px" }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Area dataKey="humidity" stroke="#0ea5e9" fill="#bae6fd" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </ChartContainer>

          {/* Precipitation */}
          <ChartContainer
            title="Precipitation"
            icon={Droplet}
            iconColor="text-blue-500"
          >
            <div className="overflow-x-auto scrollbar-hide">
              <div style={{ width: "800px", height: "280px" }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="precipitation" fill="#38bdf8" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </ChartContainer>

          {/* Wind */}
          <ChartContainer
            title="Wind Speed"
            icon={Wind}
            iconColor="text-green-500"
          >
            <div className="overflow-x-auto scrollbar-hide">
              <div style={{ width: "800px", height: "280px" }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line dataKey="wind" stroke="#f97316" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </ChartContainer>

          {/* PM10 & PM2.5 */}
          <ChartContainer
            title="PM10 & PM2.5"
            icon={Cloud}
            iconColor="text-purple-500"
          >
            <div className="overflow-x-auto scrollbar-hide">
              <div style={{ width: "800px", height: "280px" }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line dataKey="pm10" stroke="#f43f5e" />
                    <Line dataKey="pm25" stroke="#8b5cf6" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </ChartContainer>

        </section>
      </div>
    </div>
  );
};

export default CurrentWeather;