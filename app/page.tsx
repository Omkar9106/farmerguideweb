"use client";

import { motion } from "framer-motion";
import { 
  Leaf,
  BookOpen,
  Camera,
  Cloud,
  Users,
  Shield,
  ArrowRight,
  TrendingUp
} from "lucide-react";
import Navbar from "./components/navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100 dark:from-gray-900 dark:via-green-950 dark:to-emerald-950">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-emerald-600/20"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center mb-6">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="p-3 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900 dark:to-emerald-900 rounded-full shadow-lg"
              >
                <Leaf className="h-10 w-10 text-green-600 dark:text-green-400" />
              </motion.div>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4">
              <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                Farming AI Guide
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              AI-powered solutions to help farmers increase productivity, reduce losses, and maximize profits
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 justify-center mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/crop-guide'}
                className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-medium rounded-full shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-1.5"
              >
                <BookOpen className="h-4 w-4" />
                Crop Guide
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/chat'}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-600 text-white text-sm font-medium rounded-full shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-1.5"
              >
                <Camera className="h-4 w-4" />
                Scan Disease
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/market-prices'}
                className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white text-sm font-medium rounded-full shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-1.5"
              >
                <TrendingUp className="h-4 w-4" />
                Market Prices
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/weather'}
                className="px-4 py-2 bg-gradient-to-r from-sky-500 to-blue-600 text-white text-sm font-medium rounded-full shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-1.5"
              >
                <Cloud className="h-4 w-4" />
                Weather
              </motion.button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl p-4 text-center shadow-sm"
              >
                <Users className="h-6 w-6 text-green-600 dark:text-green-400 mx-auto mb-2" />
                <div className="text-xl font-bold text-gray-900 dark:text-white">50K+</div>
                <div className="text-xs text-gray-600 dark:text-gray-300">Farmers Helped</div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl p-4 text-center shadow-sm"
              >
                <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400 mx-auto mb-2" />
                <div className="text-xl font-bold text-gray-900 dark:text-white">40%</div>
                <div className="text-xs text-gray-600 dark:text-gray-300">Yield Increase</div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl p-4 text-center shadow-sm"
              >
                <Shield className="h-6 w-6 text-green-600 dark:text-green-400 mx-auto mb-2" />
                <div className="text-xl font-bold text-gray-900 dark:text-white">24/7</div>
                <div className="text-xs text-gray-600 dark:text-gray-300">AI Support</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Smart Farming Solutions
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              AI-powered tools to solve your biggest farming challenges
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Camera,
                title: "Disease Detection",
                desc: "AI-powered crop disease identification",
                color: "from-red-500 to-orange-600"
              },
              {
                icon: Cloud,
                title: "Weather Forecast",
                desc: "Accurate weather predictions",
                color: "from-blue-500 to-cyan-600"
              },
              {
                icon: TrendingUp,
                title: "Market Analysis",
                desc: "Real-time price tracking",
                color: "from-green-500 to-emerald-600"
              },
              {
                icon: BookOpen,
                title: "Crop Guide",
                desc: "Complete farming knowledge base",
                color: "from-purple-500 to-pink-600"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -3 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 text-center"
              >
                <div className={`inline-flex p-2 rounded-lg bg-gradient-to-r ${item.color} mb-4`}>
                  <item.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-green-600 to-emerald-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Start Your Smart Farming Journey
            </h2>
            <p className="text-lg text-green-100 mb-6 max-w-2xl mx-auto">
              Join thousands of farmers using AI to transform their agricultural practices
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/crop-guide'}
                className="px-4 py-2 bg-white text-green-600 text-sm font-medium rounded-full shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-1.5"
              >
                <BookOpen className="h-4 w-4" />
                Explore Features
                <ArrowRight className="h-3 w-3" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/disease-detector'}
                className="px-4 py-2 bg-green-700 text-white text-sm font-medium rounded-full shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-1.5"
              >
                <Camera className="h-4 w-4" />
                Try Disease Scanner
                <ArrowRight className="h-3 w-3" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
