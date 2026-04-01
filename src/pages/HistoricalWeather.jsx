import React, { useEffect, useState } from "react";
import { Loader2, MapPinOff } from "lucide-react";
import {
  ComposedChart,
  Line,
  Bar,
  BarChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import ChartContainer from "../components/ChartContainer";
import useLocation from "../hooks/useLocation";
import { fetchHistoricalData } from "../services/api";
import {
  Sunrise,
  Sunset,
  Droplet,
  Wind,
  Thermometer,
  Cloud,
} from "lucide-react";

const HistoricalWeather = () => {
  const { lat, lon, loading, error } = useLocation();

  const [data, setData] = useState(null);
  const [startDate, setStartDate] = useState("2024-03-01");
  const [endDate, setEndDate] = useState("2024-07-01");

  useEffect(() => {
    if (lat && lon) {
      fetchHistoricalData(lat, lon, startDate, endDate).then(setData);
    }
  }, [lat, lon, startDate, endDate]);

  const chartData =
    data?.daily?.time?.map((date, index) => ({
      name: date,
      min: data.daily.temperature_2m_min[index],
      max: data.daily.temperature_2m_max[index],
      mean:
        (data.daily.temperature_2m_min[index] +
          data.daily.temperature_2m_max[index]) /
        2,
      sunrise: new Date(data.daily.sunrise[index]).getHours(),
      sunset: new Date(data.daily.sunset[index]).getHours(),
      precip: data.daily.precipitation_sum[index],
      windSpeed: data.daily.windspeed_10m_max[index],
      windDir: 0,
      pm10: 0,
      pm25: 0,
    })) || [];

  // Loading states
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

  if (!data)
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center">
        <div className="bg-indigo-100 p-6 rounded-full mb-4 shadow-md animate-pulse">
          <Cloud className="h-8 w-8 text-indigo-500 animate-bounce" />
        </div>
        <h2 className="text-lg font-semibold text-slate-700">
          Loading historical data...
        </h2>
        <p className="text-sm text-slate-500 mt-1">Fetching past records</p>
      </div>
    );

  return (
    <div className="min-h-screen pb-8 bg-gradient-to-b from-blue-500 via-purple-500 to-sky-500">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">

        {/* Header */}
        <div className="rounded-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 p-6 text-white shadow-2xl mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold">Historical Weather</h1>
              <p className="text-sm text-white/80 mt-1">
                Analyze past conditions with modern insights
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Sunrise className="h-5 w-5 text-yellow-300" />
              <Sunset className="h-5 w-5 text-pink-300" />
              <Droplet className="h-5 w-5 text-blue-300" />
              <Wind className="h-5 w-5 text-green-300" />
            </div>
          </div>
        </div>

        {/* Date Picker */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3 bg-white/20 rounded-2xl p-4 backdrop-blur-md border border-white/25 mb-6">
          <div className="flex items-center gap-2 text-white/90 text-sm font-medium">
            <span className="rounded-full bg-white/20 px-3 py-1">Start</span>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="rounded-lg border border-white/30 bg-white/80 px-3 py-2 text-sm text-slate-900"
            />
          </div>
          <div className="flex items-center gap-2 text-white/90 text-sm font-medium">
            <span className="rounded-full bg-white/20 px-3 py-1">End</span>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="rounded-lg border border-white/30 bg-white/80 px-3 py-2 text-sm text-slate-900"
            />
          </div>
        </div>

        {/* Charts */}
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

            {/* Temperature */}
            <ChartContainer
              title="Temperature (min/max/mean)"
              icon={Thermometer}
              iconColor="text-orange-500"
            >
              <div className="overflow-x-auto scrollbar-hide">
                <div style={{ width: "900px", height: "320px" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Area dataKey="min" fill="#60a5fa" stroke="#3b82f6" />
                      <Area dataKey="mean" fill="#34d399" stroke="#10b981" />
                      <Area dataKey="max" fill="#fbbf24" stroke="#f59e0b" />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </ChartContainer>

            {/* Sun Cycle */}
            <ChartContainer
              title="Sunrise and Sunset (IST)"
              icon={Sunrise}
              iconColor="text-amber-400"
            >
              <div className="overflow-x-auto scrollbar-hide">
                <div style={{ width: "900px", height: "320px" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line dataKey="sunrise" stroke="#2563eb" />
                      <Line dataKey="sunset" stroke="#f97316" />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </ChartContainer>

            {/* Precipitation */}
            <ChartContainer
              title="Precipitation Total"
              icon={Droplet}
              iconColor="text-blue-500"
            >
              <div className="overflow-x-auto scrollbar-hide">
                <div style={{ width: "900px", height: "320px" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="precip" fill="#0ea5e9" />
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
                <div style={{ width: "900px", height: "320px" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="windSpeed" fill="#f97316" />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </ChartContainer>

            {/* PM (placeholder) */}
            <ChartContainer
              title="PM10 and PM2.5 (Not Available in Historical API)"
              icon={Cloud}
              iconColor="text-purple-500"
            >
              <div className="overflow-x-auto scrollbar-hide">
                <div style={{ width: "900px", height: "320px" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line dataKey="pm10" stroke="#ef4444" />
                      <Line dataKey="pm25" stroke="#6366f1" />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </ChartContainer>

          </div>
        </section>
      </div>
    </div>
  );
};

export default HistoricalWeather;