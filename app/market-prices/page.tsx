"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  TrendingUp, 
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  Info
} from "lucide-react";
import Navbar from "../components/navbar";

export default function MarketPrices() {
  const [selectedCrop, setSelectedCrop] = useState("Tomato");
  const [loading, setLoading] = useState(false);
  const [prices, setPrices] = useState<{
    crop: string;
    current: number;
    previous: number;
    change: number;
    trend: "up" | "down";
    unit: string;
    markets: Array<{
      name: string;
      price: number;
      volume: string;
    }>;
    predictions: Array<{
      period: string;
      price: number;
      confidence: number;
    }>;
  } | null>(null);

  const crops = ["Tomato", "Potato", "Onion", "Rice", "Wheat", "Corn", "Sugarcane", "Cotton"];

  const marketData: Record<string, {
    current: number;
    previous: number;
    change: number;
    trend: "up" | "down";
    unit: string;
  }> = {
    "Tomato": { current: 25, previous: 22, change: 13.6, trend: "up", unit: "kg" },
    "Potato": { current: 18, previous: 20, change: -10, trend: "down", unit: "kg" },
    "Onion": { current: 35, previous: 32, change: 9.4, trend: "up", unit: "kg" },
    "Rice": { current: 45, previous: 43, change: 4.7, trend: "up", unit: "kg" },
    "Wheat": { current: 28, previous: 30, change: -6.7, trend: "down", unit: "kg" },
    "Corn": { current: 22, previous: 20, change: 10, trend: "up", unit: "kg" },
    "Sugarcane": { current: 3.5, previous: 3.2, change: 9.4, trend: "up", unit: "kg" },
    "Cotton": { current: 85, previous: 82, change: 3.7, trend: "up", unit: "quintal" }
  };

  const fetchPrices = async () => {
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const cropData = marketData[selectedCrop as keyof typeof marketData];
      setPrices({
        crop: selectedCrop,
        ...cropData,
        markets: [
          { name: "Delhi Mandi", price: cropData.current, volume: "High" },
          { name: "Mumbai Market", price: cropData.current * 1.1, volume: "Medium" },
          { name: "Kolkata Market", price: cropData.current * 0.95, volume: "Medium" },
          { name: "Chennai Market", price: cropData.current * 1.05, volume: "Low" }
        ],
        predictions: [
          { period: "1 Week", price: cropData.current * 1.05, confidence: 85 },
          { period: "2 Weeks", price: cropData.current * 1.08, confidence: 75 },
          { period: "1 Month", price: cropData.current * 1.12, confidence: 65 }
        ]
      });
    } catch {
      console.error("Failed to fetch prices");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-100 dark:from-gray-900 dark:via-purple-950 dark:to-indigo-950">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Market Prices
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Real-time crop prices and market trends for informed selling decisions
          </p>
        </motion.div>

        {/* Crop Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Select Crop
              </label>
              <select
                value={selectedCrop}
                onChange={(e) => setSelectedCrop(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              >
                {crops.map((crop) => (
                  <option key={crop} value={crop}>
                    {crop}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={fetchPrices}
              disabled={loading}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300 flex items-center gap-2 disabled:opacity-50"
            >
              <BarChart3 className="h-4 w-4" />
              {loading ? "Loading..." : "Get Prices"}
            </button>
          </div>
        </motion.div>

        {prices && (
          <>
            {/* Current Price Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-8"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {prices.crop}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300">
                    Current Market Price
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-gray-900 dark:text-white">
                    ₹{prices.current}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    per {prices.unit}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    {prices.trend === "up" ? (
                      <ArrowUpRight className="h-5 w-5 text-green-500" />
                    ) : (
                      <ArrowDownRight className="h-5 w-5 text-red-500" />
                    )}
                    <span className={`font-semibold ${
                      prices.trend === "up" ? "text-green-600" : "text-red-600"
                    }`}>
                      {prices.change > 0 ? "+" : ""}{prices.change}%
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    from last week
                  </p>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                    ₹{prices.previous}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Previous Price
                  </p>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                    {prices.trend === "up" ? "📈" : "📉"}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Market Trend
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Market Comparison */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8"
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Market Comparison
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {prices.markets.map((market: any, index: number) => (
                  <div
                    key={index}
                    className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg text-center"
                  >
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                      {market.name}
                    </h4>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                      ₹{market.price}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      Volume: {market.volume}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Price Predictions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8"
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                AI Price Predictions
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {prices.predictions.map((prediction: any, index: number) => (
                  <div
                    key={index}
                    className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900 dark:text-white">
                        {prediction.period}
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-300">
                        {prediction.confidence}% confidence
                      </span>
                    </div>
                    <div className="text-xl font-bold text-gray-900 dark:text-white">
                      ₹{prediction.price}
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mt-2">
                      <div
                        className="bg-gradient-to-r from-purple-500 to-pink-600 h-2 rounded-full"
                        style={{ width: `${prediction.confidence}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Market Insights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 text-white"
            >
              <h3 className="text-xl font-semibold mb-4">
                Market Insights & Recommendations
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Info className="h-5 w-5 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium mb-1">Best Time to Sell</h4>
                    <p className="text-purple-100 text-sm">
                      {prices.trend === "up" 
                        ? "Current prices are favorable. Consider selling now."
                        : "Wait for prices to improve before selling."}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-5 w-5 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium mb-1">Market Outlook</h4>
                    <p className="text-purple-100 text-sm">
                      Prices expected to {prices.trend === "up" ? "continue rising" : "stabilize"} 
                      in the coming weeks.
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
