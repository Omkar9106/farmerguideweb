"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Cloud, 
  CloudRain, 
  Sun, 
  Droplets, 
  Thermometer,
  Eye,
  Gauge,
  MapPin,
  Search,
  AlertTriangle
} from "lucide-react";
import Navbar from "../components/navbar";

export default function Weather() {
  const [city, setCity] = useState("Delhi");
  const [weather, setWeather] = useState<{
    city: string;
    temperature: number;
    condition: string;
    humidity: number;
    windSpeed: number;
    visibility: number;
    pressure: number;
    feelsLike: number;
    forecast: Array<{
      day: string;
      high: number;
      low: number;
      condition: string;
    }>;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'clear':
        return <Sun className="h-8 w-8 text-yellow-500" />;
      case 'clouds':
        return <Cloud className="h-8 w-8 text-gray-500" />;
      case 'rain':
        return <CloudRain className="h-8 w-8 text-blue-500" />;
      default:
        return <Cloud className="h-8 w-8 text-gray-500" />;
    }
  };

  const fetchWeather = async () => {
    if (!city.trim()) return;
    
    setLoading(true);
    setError("");
    
    try {
      // Simulate API call with mock data
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockWeather = {
        city: city,
        temperature: Math.floor(Math.random() * 15) + 20,
        condition: ['Clear', 'Clouds', 'Rain'][Math.floor(Math.random() * 3)],
        humidity: Math.floor(Math.random() * 30) + 50,
        windSpeed: Math.floor(Math.random() * 20) + 5,
        visibility: Math.floor(Math.random() * 5) + 5,
        pressure: Math.floor(Math.random() * 20) + 1000,
        feelsLike: Math.floor(Math.random() * 15) + 20,
        forecast: [
          { day: 'Tomorrow', high: 28, low: 18, condition: 'Partly Cloudy' },
          { day: 'Day After', high: 30, low: 20, condition: 'Sunny' },
          { day: '3 Days', high: 26, low: 17, condition: 'Rainy' },
          { day: '4 Days', high: 27, low: 19, condition: 'Cloudy' },
          { day: '5 Days', high: 29, low: 21, condition: 'Sunny' }
        ]
      };
      setWeather(mockWeather);
    } catch {
      setError("Failed to fetch weather data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-indigo-100 dark:from-gray-900 dark:via-blue-950 dark:to-indigo-950">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Weather Forecast
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Get accurate weather predictions for optimal farming decisions
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter your city..."
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
            </div>
            <button
              onClick={fetchWeather}
              disabled={loading}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300 flex items-center gap-2 disabled:opacity-50"
            >
              <Search className="h-4 w-4" />
              {loading ? "Loading..." : "Get Weather"}
            </button>
          </div>
        </motion.div>

        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg flex items-center gap-3"
          >
            <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
            <span className="text-red-800 dark:text-red-200">{error}</span>
          </motion.div>
        )}

        {weather && (
          <>
            {/* Current Weather */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8"
            >
              {/* Main Weather Card */}
              <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {weather.city}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300">
                      Current Conditions
                    </p>
                  </div>
                  {getWeatherIcon(weather.condition)}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-gray-900 dark:text-white mb-2">
                      {weather.temperature}°C
                    </div>
                    <p className="text-gray-600 dark:text-gray-300">
                      Feels like {weather.feelsLike}°C
                    </p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Condition</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {weather.condition}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Humidity</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {weather.humidity}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Wind Speed</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {weather.windSpeed} km/h
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Additional Info
                </h3>
                <div className="flex items-center gap-3">
                  <Eye className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Visibility</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {weather.visibility} km
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Gauge className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Pressure</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {weather.pressure} hPa
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Droplets className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Humidity</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {weather.humidity}%
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 5-Day Forecast */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                5-Day Forecast
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {weather.forecast.map((day, index: number) => (
                  <div
                    key={index}
                    className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <p className="font-medium text-gray-900 dark:text-white mb-2">
                      {day.day}
                    </p>
                    <div className="flex justify-center mb-2">
                      {getWeatherIcon(day.condition)}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                      {day.condition}
                    </p>
                    <div className="flex justify-center gap-2 text-sm">
                      <span className="font-medium text-gray-900 dark:text-white">
                        {day.high}°
                      </span>
                      <span className="text-gray-500">
                        {day.low}°
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Farming Recommendations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-6 text-white"
            >
              <h3 className="text-xl font-semibold mb-4">
                Farming Recommendations
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="flex items-start gap-3">
                  <Droplets className="h-5 w-5 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium mb-1">Irrigation</h4>
                    <p className="text-blue-100 text-sm">
                      {weather.humidity > 70 
                        ? "No irrigation needed today"
                        : "Light watering recommended"}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Sun className="h-5 w-5 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium mb-1">Field Work</h4>
                    <p className="text-blue-100 text-sm">
                      {weather.condition === 'Rain' 
                        ? "Avoid field operations"
                        : "Good conditions for field work"}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Thermometer className="h-5 w-5 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium mb-1">Temperature</h4>
                    <p className="text-blue-100 text-sm">
                      {weather.temperature > 25 
                        ? "Provide shade to sensitive crops"
                        : "Optimal temperature for most crops"}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
