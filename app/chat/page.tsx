"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  MessageCircle, 
  Send, 
  Bot, 
  User,
  Sparkles,
  Leaf,
  Camera,
  Upload
} from "lucide-react";
import Navbar from "../components/navbar";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: string;
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "0",
      text: "Hello! I'm your AI farming assistant. I can help you with crop diseases, farming tips, weather information, and market prices. How can I assist you today?",
      sender: "bot",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const generateId = () => {
    return crypto.randomUUID();
  };

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleSendMessage = async () => {
    if (!inputText.trim() && !uploadedImage) return;

    const userMessage: Message = {
      id: generateId(),
      text: inputText.trim(),
      sender: "user",
      timestamp: getCurrentTime()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText("");
    setIsLoading(true);

    try {
      // Simulate API call to OpenAI
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      let botResponse = "";
      
      if (uploadedImage) {
        // Simulate image analysis for disease detection
        botResponse = "I can see this is a tomato plant leaf. Based on the visual analysis, I notice some yellow spots and curling edges, which could indicate early signs of bacterial spot or nutrient deficiency. I recommend:\n\n1. Remove affected leaves\n2. Apply copper-based fungicide\n3. Ensure proper nitrogen balance in soil\n4. Improve air circulation around plants\n\nWould you like more specific treatment recommendations?";
      } else if (inputText.toLowerCase().includes("disease")) {
        botResponse = "For plant disease identification, you can:\n\n1. Upload a photo of the affected plant\n2. Describe symptoms (color, spots, wilting, etc.)\n3. Mention the plant type and growing conditions\n\nI'll analyze the information and provide specific treatment recommendations.";
      } else if (inputText.toLowerCase().includes("weather")) {
        botResponse = "For current weather information and farming recommendations, check our Weather page. It provides:\n\n• Current conditions and temperature\n• 5-day forecast\n• Irrigation recommendations\n• Field work suitability\n• Crop-specific weather advice";
      } else if (inputText.toLowerCase().includes("market") || inputText.toLowerCase().includes("price")) {
        botResponse = "For real-time market prices and predictions, visit our Market Prices page. You'll find:\n\n• Current crop prices\n• Market comparisons across cities\n• Price trend analysis\n• AI-powered price predictions\n• Best selling recommendations";
      } else if (inputText.toLowerCase().includes("tomato")) {
        botResponse = "Tomato growing tips:\n\n🍅 **Best Season**: Winter/Spring\n💧 **Water Needs**: Moderate (1-1.5 inches per week)\n🌡️ **Temperature**: 20-25°C optimal\n🌱 **Soil**: Well-draining, pH 6.0-6.8\n\n**Common Issues**:\n• Blossom end rot - add calcium\n• Hornworms - handpick or use Bt\n• Early blight - copper spray prevention\n\nNeed specific advice about any tomato issue?";
      } else {
        botResponse = "I'm here to help with all your farming needs! I can assist with:\n\n🌱 **Crop Guidance** - Growing tips for any crop\n🔍 **Disease Detection** - Analyze plant problems\n🌤️ **Weather Info** - Farming weather advice\n💰 **Market Analysis** - Price trends and predictions\n📱 **Pest Control** - Integrated pest management\n\nWhat specific farming question can I help you with today?";
      }

      const botMessage: Message = {
        id: generateId(),
        text: botResponse,
        sender: "bot",
        timestamp: getCurrentTime()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat API error:", error);
      const errorMessage: Message = {
        id: generateId(),
        text: "Sorry, I'm having trouble connecting right now. Please try again in a moment.",
        sender: "bot",
        timestamp: getCurrentTime()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setUploadedImage(null);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-100 dark:from-gray-900 dark:via-blue-950 dark:to-teal-950">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            AI Farming Assistant
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Get instant help with crop diseases, farming tips, weather, and market prices
          </p>
        </motion.div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-blue-500 to-cyan-600 p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-lg">
                <Bot className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-semibold">Farming AI Assistant</h2>
                <p className="text-blue-100 text-sm">Always here to help</p>
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <div className="h-[500px] overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.sender === 'bot' && (
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                )}
                
                <div className={`max-w-[70%] p-3 rounded-lg ${
                  message.sender === 'user' 
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white' 
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                }`}>
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                  <p className="text-xs mt-1 opacity-70">
                    {message.timestamp}
                  </p>
                </div>

                {message.sender === 'user' && (
                  <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="h-4 w-4 text-white" />
                  </div>
                )}
              </motion.div>
            ))}
            
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="flex gap-3 justify-start"
              >
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full flex items-center justify-center">
                  <Bot className="h-4 w-4 text-white" />
                </div>
                <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-blue-500 animate-pulse" />
                    <span className="text-sm text-gray-600 dark:text-gray-300">Thinking...</span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 dark:border-gray-700 p-4">
            {uploadedImage && (
              <div className="mb-3 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg flex items-center gap-2">
                <Camera className="h-4 w-4 text-green-600 dark:text-green-400" />
                <span className="text-sm text-green-700 dark:text-green-300">Image uploaded - Ready for disease analysis</span>
                <button
                  onClick={() => setUploadedImage(null)}
                  className="ml-auto text-red-500 hover:text-red-600"
                >
                  ×
                </button>
              </div>
            )}
            
            <div className="flex gap-3">
              <div className="flex-1 flex gap-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about crops, diseases, weather, or prices..."
                  className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  disabled={isLoading}
                />
                
                <label className="px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors cursor-pointer flex items-center gap-2">
                  <Upload className="h-4 w-4 text-gray-600 dark:text-gray-300" />
                  <span className="text-sm text-gray-600 dark:text-gray-300">Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    disabled={isLoading}
                  />
                </label>
              </div>
              
              <button
                onClick={handleSendMessage}
                disabled={isLoading || (!inputText.trim() && !uploadedImage)}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="h-4 w-4" />
                Send
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <button
            onClick={() => setInputText("What are the common diseases in tomato plants?")}
            className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition-all duration-300 text-left"
          >
            <Leaf className="h-5 w-5 text-green-500 mb-2" />
            <h3 className="font-medium text-gray-900 dark:text-white mb-1">Disease Help</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Ask about plant diseases</p>
          </button>
          
          <button
            onClick={() => setInputText("What's the best time to plant wheat?")}
            className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition-all duration-300 text-left"
          >
            <Sparkles className="h-5 w-5 text-blue-500 mb-2" />
            <h3 className="font-medium text-gray-900 dark:text-white mb-1">Growing Tips</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Get planting advice</p>
          </button>
          
          <button
            onClick={() => setInputText("What are the current market prices?")}
            className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition-all duration-300 text-left"
          >
            <MessageCircle className="h-5 w-5 text-purple-500 mb-2" />
            <h3 className="font-medium text-gray-900 dark:text-white mb-1">Market Info</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Price trends & predictions</p>
          </button>
        </motion.div>
      </div>
    </div>
  );
}
