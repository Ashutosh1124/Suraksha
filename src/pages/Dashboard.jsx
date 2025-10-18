
import React, { useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";
import { motion } from "framer-motion";
import { 
  FiShield, 
  FiZap, 
  FiAward, 
  FiTrendingUp, 
  FiClock, 
  FiBookOpen, 
  FiTarget, 
  FiUsers, 
  FiActivity, 
  FiCalendar,
  FiStar
} from "react-icons/fi";

const StudentPerformanceDashboard = () => {
  const [timeFrame, setTimeFrame] = useState("weekly");
  const [isLoading, setIsLoading] = useState(true);

  // Simulate data loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 10);
    return () => clearTimeout(timer);
  }, []);

  const statsData = {
    daily: { modules: 3, score: "78%", categories: 5, badges: 1, timeSpent: "2h 15m" },
    weekly: { modules: 12, score: "81%", categories: 7, badges: 3, timeSpent: "14h 30m" },
    overall: { modules: 86, score: "79%", categories: 9, badges: 7, timeSpent: "98h 45m" },
  };

  const moduleDistributionData = [
    { name: "Earthquakes", value: 25, color: "#22d3ee", icon: "🌍" },
    { name: "Floods", value: 20, color: "#34d399", icon: "🌊" },
    { name: "Wildfires", value: 18, color: "#f97316", icon: "🔥" },
    { name: "Hurricanes", value: 15, color: "#ef4444", icon: "🌀" },
    { name: "First Aid", value: 12, color: "#8884d8", icon: "🩹" },
    { name: "Emergency Plans", value: 10, color: "#a855f7", icon: "📋" },
  ];

  const modulePerformanceData = [
    { name: "Earthquakes", score: 85, time: "3h 20m", progress: 90 },
    { name: "Floods", score: 78, time: "2h 45m", progress: 85 },
    { name: "Wildfires", score: 92, time: "4h 10m", progress: 95 },
    { name: "Hurricanes", score: 65, time: "1h 50m", progress: 70 },
    { name: "First Aid", score: 88, time: "3h 05m", progress: 92 },
    { name: "Emergency Plans", score: 72, time: "2h 15m", progress: 80 },
  ];

  const leaderboardData = [
    { rank: 1, name: "Alex Johnson", score: 95, badges: 12 },
    { rank: 2, name: "Maria Garcia", score: 92, badges: 11 },
    { rank: 3, name: "David Smith", score: 90, badges: 10 },
    { rank: 4, name: "Sarah Williams", score: 88, badges: 9 },
    { rank: 5, name: "You", score: 81, badges: 7, isCurrentUser: true },
  ];

  const recentActivities = [
    { type: "quiz", module: "Earthquake Safety", score: 85, time: "2h ago", status: "completed" },
    { type: "video", module: "Flood Preparedness", score: "-", time: "5h ago", status: "watched" },
    { type: "practice", module: "First Aid Basics", score: 92, time: "1d ago", status: "completed" },
  ];

  const currentStats = statsData[timeFrame];

  // Loading skeleton
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 text-white p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex justify-between items-center mb-8">
            <div>
              <div className="h-10 bg-gray-800 rounded-xl w-64 mb-2 animate-pulse"></div>
              <div className="h-4 bg-gray-800 rounded-xl w-96 animate-pulse"></div>
            </div>
            <div className="bg-gray-800 rounded-xl w-64 h-20 animate-pulse"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="bg-gray-800 p-6 rounded-xl h-28 animate-pulse"></div>
            ))}
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-gray-800 p-6 rounded-xl h-96 animate-pulse"></div>
              <div className="bg-gray-800 p-6 rounded-xl h-80 animate-pulse"></div>
            </div>
            <div className="space-y-6">
              <div className="bg-gray-800 p-6 rounded-xl h-48 animate-pulse"></div>
              <div className="bg-gray-800 p-6 rounded-xl h-96 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-cyan-600 p-3 rounded-xl">
              <FiShield className="text-white text-2xl" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-cyan-400">Student Performance</h1>
              <p className="text-gray-400">Track your learning progress and achievements</p>
            </div>
          </div>
          
          <div className="bg-gray-800 bg-opacity-50 p-4 rounded-xl border border-gray-700 w-full lg:w-auto">
            <div className="flex items-center gap-3 mb-3">
              <FiClock className="text-cyan-400" />
              <h2 className="text-lg font-semibold text-cyan-300">Timeframe</h2>
            </div>
            <div className="flex bg-gray-700 rounded-lg p-1 border border-gray-600">
              {["daily", "weekly", "overall"].map((item) => (
                <button
                  key={item}
                  className={`px-4 py-2 rounded-lg text-sm font-medium capitalize flex-1 transition-all ${
                    timeFrame === item
                      ? "bg-cyan-600 text-white"
                      : "text-gray-400 hover:text-gray-100"
                  }`}
                  onClick={() => setTimeFrame(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {[
            { title: "Modules Completed", value: currentStats.modules, icon: FiBookOpen, color: "cyan" },
            { title: "Average Score", value: currentStats.score, icon: FiTrendingUp, color: "emerald" },
            { title: "Categories", value: currentStats.categories, icon: FiTarget, color: "blue" },
            { title: "Badges Earned", value: currentStats.badges, icon: FiAward, color: "amber" },
            { title: "Time Spent", value: currentStats.timeSpent, icon: FiClock, color: "rose" },
          ].map((card, i) => {
            const getColorClasses = (color) => {
              switch (color) {
                case "cyan": return "bg-cyan-500 bg-opacity-20 border border-cyan-700 text-cyan-400";
                case "emerald": return "bg-emerald-500 bg-opacity-20 border border-emerald-700 text-emerald-400";
                case "blue": return "bg-blue-500 bg-opacity-20 border border-blue-700 text-blue-400";
                case "amber": return "bg-amber-500 bg-opacity-20 border border-amber-700 text-amber-400";
                case "rose": return "bg-rose-500 bg-opacity-20 border border-rose-700 text-rose-400";
                default: return "bg-cyan-500 bg-opacity-20 border border-cyan-700 text-cyan-400";
              }
            };

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-800 bg-opacity-50 p-6 rounded-xl border border-gray-700 hover:border-cyan-500 transition-all"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-medium text-gray-300">{card.title}</h3>
                    <p className="text-2xl font-bold mt-2 text-cyan-300">{card.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg ${getColorClasses(card.color)}`}>
                    <card.icon className="text-xl" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Main Content - Stacked Layout */}
        <div className="space-y-6">
          {/* Module Distribution */}
          <div className="bg-gray-800 bg-opacity-50 p-6 rounded-xl border border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <FiTarget className="text-cyan-400 text-xl" />
                <div>
                  <h2 className="text-xl font-semibold text-cyan-300">Module Distribution</h2>
                  <p className="text-sm text-gray-400">Your learning focus areas</p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={moduleDistributionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {moduleDistributionData.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={entry.color}
                          stroke="rgba(255,255,255,0.1)"
                          strokeWidth={2}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              <div className="space-y-4">
                {moduleDistributionData.map((module, index) => (
                  <div
                    key={module.name}
                    className="flex items-center p-4 bg-gray-700 bg-opacity-50 rounded-lg border border-gray-600"
                  >
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-lg mr-4"
                      style={{ backgroundColor: `${module.color}20` }}
                    >
                      {module.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-white">{module.name}</h3>
                      <p className="text-sm text-gray-400">{module.value}% of total</p>
                    </div>
                    <div className="w-12 h-2 bg-gray-600 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full"
                        style={{ 
                          width: `${module.value}%`,
                          backgroundColor: module.color
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Performance Analytics */}
          <div className="bg-gray-800 bg-opacity-50 p-6 rounded-xl border border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <FiActivity className="text-cyan-400 text-xl" />
                <div>
                  <h2 className="text-xl font-semibold text-cyan-300">Performance Analytics</h2>
                  <p className="text-sm text-gray-400">Detailed module performance</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              {modulePerformanceData.map((module, index) => (
                <div
                  key={index}
                  className="bg-gray-700 bg-opacity-50 p-4 rounded-lg border border-gray-600"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-white text-lg">{module.name}</h3>
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <p className="text-lg font-bold text-cyan-300">{module.score}%</p>
                        <p className="text-xs text-gray-400">Score</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-bold text-white">{module.time}</p>
                        <p className="text-xs text-gray-400">Time</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-gray-400">
                      <span>Progress</span>
                      <span>{module.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-600 rounded-full h-3">
                      <div 
                        className="h-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
                        style={{ width: `${module.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activities & Leaderboard */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Activities */}
            <div className="bg-gray-800 bg-opacity-50 p-6 rounded-xl border border-gray-700">
              <div className="flex items-center gap-3 mb-6">
                <FiCalendar className="text-cyan-400 text-xl" />
                <div>
                  <h2 className="text-xl font-semibold text-cyan-300">Recent Activities</h2>
                  <p className="text-sm text-gray-400">Your latest learning sessions</p>
                </div>
              </div>
              
              <div className="space-y-4">
                {recentActivities.map((activity, index) => {
                  const getActivityIcon = () => {
                    switch (activity.type) {
                      case 'quiz': return <FiBookOpen className="text-emerald-400" />;
                      case 'video': return <FiActivity className="text-blue-400" />;
                      case 'practice': return <FiZap className="text-amber-400" />;
                      default: return <FiBookOpen className="text-emerald-400" />;
                    }
                  };

                  const getActivityBg = () => {
                    return activity.status === 'completed' 
                      ? 'bg-emerald-500 bg-opacity-20 border border-emerald-700' 
                      : 'bg-blue-500 bg-opacity-20 border border-blue-700';
                  };

                  return (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gray-700 bg-opacity-50 rounded-lg border border-gray-600"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${getActivityBg()}`}>
                          {getActivityIcon()}
                        </div>
                        <div>
                          <h3 className="font-medium text-white">{activity.module}</h3>
                          <p className="text-sm text-gray-400">{activity.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${
                          activity.score !== '-' ? 'text-cyan-300' : 'text-gray-400'
                        }`}>
                          {activity.score}
                        </p>
                        <p className="text-xs text-gray-400 capitalize">{activity.status}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Leaderboard */}
            <div className="bg-gray-800 bg-opacity-50 p-6 rounded-xl border border-gray-700">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <FiAward className="text-cyan-400 text-xl" />
                  <div>
                    <h2 className="text-xl font-semibold text-cyan-300">Top Performers</h2>
                    <p className="text-sm text-gray-400">Weekly leaderboard</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                {leaderboardData.map((user, index) => {
                  const getRankStyle = () => {
                    switch (user.rank) {
                      case 1: return 'bg-amber-500 bg-opacity-20 text-amber-400 border border-amber-700';
                      case 2: return 'bg-gray-600 text-gray-300 border border-gray-500';
                      case 3: return 'bg-amber-700 bg-opacity-20 text-amber-400 border border-amber-700';
                      default: return 'bg-gray-800 text-gray-400 border border-gray-700';
                    }
                  };

                  return (
                    <div
                      key={user.rank}
                      className={`flex items-center p-4 rounded-lg border ${
                        user.isCurrentUser 
                          ? 'bg-cyan-600 bg-opacity-20 border-cyan-500' 
                          : 'bg-gray-700 bg-opacity-50 border-gray-600'
                      }`}
                    >
                      <div className={`w-8 h-8 flex items-center justify-center rounded-lg mr-4 ${getRankStyle()}`}>
                        <span className="font-bold text-sm">{user.rank}</span>
                      </div>
                      <div className="flex-1">
                        <p className={`font-semibold ${user.isCurrentUser ? 'text-cyan-300' : 'text-white'}`}>
                          {user.name}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-gray-400 mt-1">
                          <span>Score: {user.score}%</span>
                          <span>Badges: {user.badges}</span>
                        </div>
                      </div>
                      {user.rank <= 3 && (
                        <FiStar className="text-amber-400" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

         
        </div>
      </div>
    </div>
  );
};

export default StudentPerformanceDashboard;