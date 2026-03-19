"use client";

import { motion } from "framer-motion";
import { 
  BookOpen, 
  Search, 
  Filter,
  Calendar,
  Thermometer,
  Droplets,
  Sun,
  Sprout,
  AlertCircle,
  CheckCircle
} from "lucide-react";
import Navbar from "../components/navbar";

export default function CropGuide() {
  const crops = [
    {
      name: "Tomato",
      season: "Summer",
      water: "Moderate",
      temperature: "20-25°C",
      difficulty: "Easy",
      description: "Perfect for beginners, high yield crop"
    },
    {
      name: "Wheat",
      season: "Winter",
      water: "Low",
      temperature: "15-20°C",
      difficulty: "Medium",
      description: "Staple crop with good market demand"
    },
    {
      name: "Rice",
      season: "Monsoon",
      water: "High",
      temperature: "25-30°C",
      difficulty: "Medium",
      description: "Requires waterlogged conditions"
    },
    {
      name: "Potato",
      season: "Spring",
      water: "Moderate",
      temperature: "15-20°C",
      difficulty: "Easy",
      description: "Versatile crop with multiple varieties"
    },
    {
      name: "Corn",
      season: "Summer",
      water: "Moderate",
      temperature: "25-30°C",
      difficulty: "Easy",
      description: "Fast growing with high returns"
    },
    {
      name: "Onion",
      season: "Winter",
      water: "Low",
      temperature: "15-20°C",
      difficulty: "Medium",
      description: "Good storage capacity"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100 dark:from-gray-900 dark:via-green-950 dark:to-emerald-950">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Crop Guide
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Complete guide for growing different crops with AI-powered recommendations
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search crops..."
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
            </div>
            <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300 flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </button>
          </div>
        </motion.div>

        {/* Crops Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {crops.map((crop, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                    {crop.name}
                  </h3>
                  <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${
                    crop.difficulty === 'Easy' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                  }`}>
                    {crop.difficulty}
                  </span>
                </div>
                <div className="p-3 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900 dark:to-emerald-900 rounded-lg">
                  <Sprout className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {crop.description}
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    Season: <span className="font-medium">{crop.season}</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    Water: <span className="font-medium">{crop.water}</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Thermometer className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    Temp: <span className="font-medium">{crop.temperature}</span>
                  </span>
                </div>
              </div>

              <button className="w-full mt-4 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300">
                View Details
              </button>
            </motion.div>
          ))}
        </div>

        {/* Quick Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl p-8 text-white"
        >
          <h2 className="text-2xl font-bold mb-4">AI Growing Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Soil Testing</h3>
                <p className="text-green-100 text-sm">Test soil pH and nutrients before planting</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Crop Rotation</h3>
                <p className="text-green-100 text-sm">Rotate crops annually to maintain soil health</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Timely Harvest</h3>
                <p className="text-green-100 text-sm">Harvest at optimal maturity for best quality</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
