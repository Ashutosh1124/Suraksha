import React, { useState } from "react";
import { Bell, Globe, User, X, Shield, Search, Phone, MessageSquare, LogOut, Settings, Mail, Phone as PhoneIcon } from "lucide-react";

const Navbar = () => {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [showSOS, setShowSOS] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Emergency Contacts Data
  const contacts = [
    { name: "Police", number: "100" },
    { name: "Fire Department", number: "101" },
    { name: "Ambulance", number: "102" },
    { name: "Local Guardian", number: "+91 9876543210" },
  ];

  // User Profile Data
  const userProfile = {
    name: "Arshad Khan",
    username: "arshad_khan",
    email: "arshad.khan@example.com",
    phone: "+91 98765 43210",
    role: "Responder",
    studentId: "STU2024001",
    college: "Delhi University",
    course: "B.Tech Computer Science",
    year: "3rd Year"
  };

  // Trending Indian News Data
  const trendingNews = [
    {
      id: 1,
      title: "India's GDP grows at 7.8% in Q1, beats estimates",
      category: "Economy",
      time: "2h ago",
      trending: true
    },
    {
      id: 2,
      title: "New education policy focuses on digital learning",
      category: "Education",
      time: "4h ago",
      trending: true
    },
    {
      id: 3,
      title: "Tech startups raise record funding in 2024",
      category: "Technology",
      time: "1h ago",
      trending: false
    },
    {
      id: 4,
      title: "Monsoon arrives early in northern states",
      category: "Weather",
      time: "5h ago",
      trending: true
    },
    {
      id: 5,
      title: "Stock markets hit all-time high today",
      category: "Finance",
      time: "30m ago",
      trending: true
    },
    {
      id: 6,
      title: "New metro lines to connect Delhi-NCR",
      category: "Infrastructure",
      time: "3h ago",
      trending: false
    },
    {
      id: 7,
      title: "AI research center inaugurated in Bangalore",
      category: "Technology",
      time: "6h ago",
      trending: true
    },
    {
      id: 8,
      title: "Healthcare scheme expanded to cover more citizens",
      category: "Health",
      time: "2h ago",
      trending: false
    },
    {
      id: 9,
      title: "Renewable energy targets achieved ahead of schedule",
      category: "Environment",
      time: "4h ago",
      trending: true
    },
    {
      id: 10,
      title: "Digital payment transactions see 40% growth",
      category: "Finance",
      time: "1h ago",
      trending: true
    }
  ];

  return (
    <nav className="w-full bg-gradient-to-r from-gray-900 to-gray-800 px-6 py-3 flex items-center justify-between shadow-lg border-b border-gray-700">
      {/* Left Section - Logo + App Name */}
      <div className="flex items-center space-x-3">
        <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
          👨‍🎓 Student
        </span>
      </div>

      {/* Middle Section - Search Bar */}
      <div className="flex-1 px-8 max-w-2xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search alerts, resources, emergency contacts..."
            className="w-full bg-gray-800 text-sm text-gray-300 rounded-lg pl-10 pr-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:bg-gray-700 border border-gray-700 transition-all"
          />
        </div>
      </div>

      {/* Right Section - Icons and Controls */}
      <div className="flex items-center space-x-4 relative">
        {/* SOS Button */}
        <button
          onClick={() => setShowSOS(true)}
          className="px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg font-semibold flex items-center gap-2 hover:from-red-700 hover:to-red-800 transition-all shadow-lg hover:shadow-red-500/20"
        >
          <span className="text-lg">🚨</span>
          SOS Emergency
        </button>

        {/* Language Selector */}
        <div className="relative">
          <button
            onClick={() => setIsLangOpen(!isLangOpen)}
            className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors border border-gray-700 flex items-center gap-2 text-gray-300 hover:text-white"
          >
            <Globe className="w-5 h-5" />
            <span className="text-sm">EN</span>
          </button>

          {/* Language Dropdown */}
          {isLangOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-gray-800 rounded-lg shadow-lg border border-gray-700 overflow-hidden animate-fadeIn z-30">
              {["English", "हिन्दी", "मराठी", "தமிழ்", "ગુજરાતી", "ਪੰਜਾਬੀ"].map((lang) => (
                <button
                  key={lang}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
                  onClick={() => {
                    setIsLangOpen(false);
                  }}
                >
                  {lang}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button 
            onClick={() => setIsNotificationOpen(!isNotificationOpen)}
            className="relative p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors border border-gray-700"
          >
            <Bell className="w-5 h-5 text-gray-300 hover:text-white" />
            <span className="absolute -top-1 -right-1 bg-red-600 text-xs text-white rounded-full w-4 h-4 flex items-center justify-center">
              10
            </span>
          </button>

          {/* Notification Dropdown */}
          {isNotificationOpen && (
            <>
              {/* Overlay */}
              <div 
                className="fixed inset-0 z-40"
                onClick={() => setIsNotificationOpen(false)}
              ></div>
              
              {/* Dropdown Content */}
              <div className="absolute right-0 mt-2 w-96 bg-gray-800 rounded-xl shadow-2xl border border-gray-700 z-50 animate-fadeIn">
                {/* Header */}
                <div className="p-4 border-b border-gray-700 bg-gradient-to-r from-purple-600 to-blue-600 rounded-t-xl">
                  <div className="flex justify-between items-center">
                    <h3 className="text-white font-semibold flex items-center gap-2">
                      <span className="text-lg">🔥</span>
                      Trending in India
                    </h3>
                    <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full">
                      Top 10
                    </span>
                  </div>
                </div>

                {/* News List */}
                <div className="max-h-96 overflow-y-auto">
                  {trendingNews.map((news, index) => (
                    <div
                      key={news.id}
                      className={`p-3 border-b border-gray-700 hover:bg-gray-750 transition-colors ${
                        news.trending ? 'border-l-4 border-l-red-500 bg-gray-750/50' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          news.trending 
                            ? 'bg-red-500 text-white' 
                            : 'bg-gray-700 text-gray-300'
                        }`}>
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-white font-medium leading-tight mb-1">
                            {news.title}
                          </p>
                          <div className="flex items-center gap-2 text-xs">
                            <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded">
                              {news.category}
                            </span>
                            <span className="text-gray-400">{news.time}</span>
                            {news.trending && (
                              <span className="bg-red-500/20 text-red-400 px-2 py-1 rounded flex items-center gap-1">
                                <span className="text-xs">🔥</span>
                                Trending
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="p-3 border-t border-gray-700">
                  <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105">
                    View All News
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* User Profile */}
        <div className="relative">
          <button 
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2 pl-2 hover:bg-gray-750 rounded-lg p-1 transition-colors"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold cursor-pointer shadow-md">
              A
            </div>
            <div className="text-sm text-left">
              <div className="font-medium text-white">{userProfile.name.split(' ')[0]}</div>
              <div className="text-xs text-gray-400">{userProfile.role}</div>
            </div>
          </button>

          {/* Profile Dropdown */}
          {isProfileOpen && (
            <>
              {/* Overlay */}
              <div 
                className="fixed inset-0 z-40"
                onClick={() => setIsProfileOpen(false)}
              ></div>
              
              {/* Dropdown Content */}
              <div className="absolute right-0 mt-2 w-80 bg-gray-800 rounded-xl shadow-2xl border border-gray-700 z-50 animate-fadeIn">
                {/* Header */}
                <div className="p-4 border-b border-gray-700 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-t-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-blue-600 font-bold text-lg shadow-lg">
                      {userProfile.name.charAt(0)}
                    </div>
                    <div className="text-white">
                      <h3 className="font-semibold text-lg">{userProfile.name}</h3>
                      <p className="text-sm opacity-90">@{userProfile.username}</p>
                    </div>
                  </div>
                </div>

                {/* User Details */}
                <div className="p-4 space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="text-gray-400 text-xs">Email</p>
                      <p className="text-white">{userProfile.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <PhoneIcon className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="text-gray-400 text-xs">Phone</p>
                      <p className="text-white">{userProfile.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <User className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="text-gray-400 text-xs">Student ID</p>
                      <p className="text-white">{userProfile.studentId}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-gray-700">
                    <div>
                      <p className="text-gray-400 text-xs">College</p>
                      <p className="text-white text-sm">{userProfile.college}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs">Course</p>
                      <p className="text-white text-sm">{userProfile.course}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs">Year</p>
                      <p className="text-white text-sm">{userProfile.year}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs">Role</p>
                      <p className="text-blue-400 text-sm font-medium">{userProfile.role}</p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="p-3 border-t border-gray-700 space-y-2">
                  <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg transition-colors">
                    <Settings className="w-4 h-4" />
                    Account Settings
                  </button>
                  <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-lg transition-colors">
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ===== SOS POPUP MODAL ===== */}
      {showSOS && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 text-gray-300 rounded-xl shadow-2xl w-full max-w-md p-6 relative border border-gray-700">
            {/* Close Button */}
            <button
              onClick={() => setShowSOS(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white p-1 rounded-full hover:bg-gray-700 transition-colors"
            >
              <X size={20} />
            </button>

            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-3 animate-pulse">
                <span className="text-2xl">🚨</span>
              </div>
              <h2 className="text-xl font-bold text-white">Emergency Alert</h2>
              <p className="text-sm text-gray-400 mt-1">
                The following contacts will be notified immediately
              </p>
            </div>

            <div className="space-y-3 mb-6">
              {contacts.map((contact, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center bg-gray-700/50 px-4 py-3 rounded-lg border border-gray-600"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center">
                      <Phone className="w-4 h-4 text-red-400" />
                    </div>
                    <span className="font-medium">{contact.name}</span>
                  </div>
                  <span className="text-blue-400 font-mono">{contact.number}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowSOS(false)}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-medium py-3 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert("Emergency alert sent to all contacts!");
                  setShowSOS(false);
                }}
                className="flex-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-medium py-3 rounded-lg transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                Send Alert
              </button>
            </div>

            <p className="text-xs text-gray-500 text-center mt-4">
              Your location will be shared with emergency contacts
            </p>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;