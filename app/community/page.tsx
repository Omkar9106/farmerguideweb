"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Users, 
  MessageSquare, 
  ThumbsUp, 
  Share, 
  Search,
  Filter,
  Plus,
  Calendar,
  MapPin,
  Award,
  Clock
} from "lucide-react";
import Image from "next/image";
import Navbar from "../components/navbar";

export default function Community() {
  const [activeTab, setActiveTab] = useState("posts");
  const [searchQuery, setSearchQuery] = useState("");

  const posts = [
    {
      id: 1,
      author: "Suresh Patel",
      avatar: "SP",
      role: "Expert Farmer",
      time: "2 hours ago",
      content: "Just harvested my wheat crop! Using the AI disease detector helped me identify early signs of rust and I was able to treat it in time. Yield increased by 25%!",
      image: "/api/placeholder/400/300",
      likes: 45,
      comments: 12,
      shares: 3,
      category: "Success Story"
    },
    {
      id: 2,
      author: "Priya Sharma",
      avatar: "PS",
      role: "Agricultural Expert",
      time: "5 hours ago",
      content: "Quick tip: Monsoon season is approaching. Make sure to check your drainage systems and prepare rain shelters for sensitive crops. Also, consider planting flood-resistant varieties.",
      likes: 89,
      comments: 23,
      shares: 15,
      category: "Tips & Tricks"
    },
    {
      id: 3,
      author: "Rajesh Kumar",
      avatar: "RK",
      role: "Beginner Farmer",
      time: "1 day ago",
      content: "Can someone help me identify this pest on my tomato plants? I've tried organic pesticides but they keep coming back. Attached photos for reference.",
      image: "/api/placeholder/400/300",
      likes: 12,
      comments: 28,
      shares: 2,
      category: "Help Needed"
    },
    {
      id: 4,
      author: "Anita Desai",
      avatar: "AD",
      role: "Organic Farmer",
      time: "2 days ago",
      content: "Market prices for organic vegetables are really good this season! I've been getting 30% higher prices for my organic tomatoes compared to conventional ones.",
      likes: 67,
      comments: 19,
      shares: 8,
      category: "Market Update"
    }
  ];

  const events = [
    {
      id: 1,
      title: "Organic Farming Workshop",
      date: "March 25, 2024",
      time: "10:00 AM",
      location: "Punjab Agricultural University",
      attendees: 45,
      type: "Workshop"
    },
    {
      id: 2,
      title: "Modern Irrigation Techniques",
      date: "March 28, 2024",
      time: "2:00 PM",
      location: "Online Webinar",
      attendees: 120,
      type: "Webinar"
    },
    {
      id: 3,
      title: "Farmers' Meetup - Delhi",
      date: "April 2, 2024",
      time: "5:00 PM",
      location: "Delhi Haat",
      attendees: 80,
      type: "Meetup"
    }
  ];

  const experts = [
    {
      id: 1,
      name: "Dr. Rajesh Verma",
      specialty: "Crop Diseases",
      experience: "15 years",
      rating: 4.8,
      consultations: 342,
      avatar: "RV"
    },
    {
      id: 2,
      name: "Sunita Patel",
      specialty: "Organic Farming",
      experience: "12 years",
      rating: 4.9,
      consultations: 256,
      avatar: "SP"
    },
    {
      id: 3,
      name: "Amit Kumar",
      specialty: "Irrigation Systems",
      experience: "10 years",
      rating: 4.7,
      consultations: 189,
      avatar: "AK"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-100 dark:from-gray-900 dark:via-indigo-950 dark:to-purple-950">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Farming Community
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Connect with farmers, share experiences, and learn from agricultural experts
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-2 mb-8"
        >
          <div className="flex flex-wrap gap-2">
            {[
              { id: "posts", label: "Posts", icon: MessageSquare },
              { id: "events", label: "Events", icon: Calendar },
              { id: "experts", label: "Experts", icon: Award }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-[120px] px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white"
                    : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 mb-8"
        >
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder={`Search ${activeTab}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
            </div>
            <button className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300 flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </button>
          </div>
        </motion.div>

        {/* Content Based on Active Tab */}
        {activeTab === "posts" && (
          <div className="space-y-6">
            {/* Create Post */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
            >
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                  YOU
                </div>
                <div className="flex-1">
                  <textarea
                    placeholder="Share your farming experience, ask questions, or share tips..."
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
                    rows={3}
                  />
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex gap-2">
                      <button className="px-3 py-1 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                        📷 Photo
                      </button>
                      <button className="px-3 py-1 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                        📁 File
                      </button>
                    </div>
                    <button className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300 flex items-center gap-2">
                      <Plus className="h-4 w-4" />
                      Post
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Posts */}
            {posts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                    {post.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {post.author}
                      </h3>
                      <span className="px-2 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300 text-xs rounded-full">
                        {post.role}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.time}
                      </span>
                      <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  {post.content}
                </p>

                {post.image && (
                  <div className="mb-4 rounded-lg overflow-hidden">
                    <Image 
                    src={post.image} 
                    alt="Post image"
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover"
                  />
                  </div>
                )}

                <div className="flex items-center gap-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    <ThumbsUp className="h-4 w-4" />
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    <MessageSquare className="h-4 w-4" />
                    <span>{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    <Share className="h-4 w-4" />
                    <span>{post.shares}</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {activeTab === "events" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    event.type === "Workshop" ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300" :
                    event.type === "Webinar" ? "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300" :
                    "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300"
                  }`}>
                    {event.type}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {event.title}
                </h3>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                    <Calendar className="h-4 w-4" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                    <Clock className="h-4 w-4" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                    <MapPin className="h-4 w-4" />
                    <span>{event.location}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                    <Users className="h-4 w-4" />
                    <span>{event.attendees} attending</span>
                  </div>
                  <button className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300">
                    Register
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {activeTab === "experts" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {experts.map((expert, index) => (
              <motion.div
                key={expert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
              >
                <div className="text-center mb-4">
                  <div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
                    {expert.avatar}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    {expert.name}
                  </h3>
                  <p className="text-indigo-600 dark:text-indigo-400 font-medium">
                    {expert.specialty}
                  </p>
                </div>
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Experience</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {expert.experience}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Rating</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      ⭐ {expert.rating}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Consultations</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {expert.consultations}
                    </span>
                  </div>
                </div>
                <button className="w-full px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300">
                  Consult Expert
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
