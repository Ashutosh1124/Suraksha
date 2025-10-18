import React, { useState } from "react";
import { 
  User, Mail, Phone, Lock, Bell, Eye, EyeOff, Globe, 
  Moon, Sun, Download, Trash2, Shield, Key, MessageSquare,
  Save, Edit3, Camera, X, Check, Settings as SettingsIcon
} from "lucide-react";

export default function Settings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [showPassword, setShowPassword] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [language, setLanguage] = useState("english");
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    alerts: true
  });
  const [profileData, setProfileData] = useState({
    name: "Arshad Pandey",
    email: "arshad@example.com",
    phone: "+91 9876543210",
    role: "Emergency Responder",
    organization: "Disaster Management Authority",
    bio: "Experienced in disaster response and emergency management"
  });
  const [isEditing, setIsEditing] = useState(false);
  const [tempProfileData, setTempProfileData] = useState({...profileData});

  const tabs = [
    { id: "profile", label: "Profile", icon: <User size={18} /> },
    { id: "account", label: "Account", icon: <Key size={18} /> },
    { id: "notifications", label: "Notifications", icon: <Bell size={18} /> },
    { id: "preferences", label: "Preferences", icon: <Globe size={18} /> },
    { id: "privacy", label: "Privacy & Security", icon: <Shield size={18} /> },
  ];

  const handleSaveProfile = () => {
    setProfileData({...tempProfileData});
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setTempProfileData({...profileData});
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setTempProfileData({
      ...tempProfileData,
      [field]: value
    });
  };

  const toggleNotification = (type) => {
    setNotifications({
      ...notifications,
      [type]: !notifications[type]
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <div className="p-2 bg-blue-500/20 rounded-lg border border-blue-500/30">
            <SettingsIcon className="w-6 h-6 text-blue-400" />
          </div>
          Settings
        </h1>
        <p className="text-slate-400 mb-8">Manage your account settings and preferences</p>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:w-1/4">
            <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 p-4 backdrop-blur-sm">
              <div className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-all ${
                      activeTab === tab.id
                        ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                        : "text-slate-400 hover:bg-slate-700/50 hover:text-slate-300 border border-transparent"
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 p-6 backdrop-blur-sm">
              {/* Profile Settings */}
              {activeTab === "profile" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold text-white">Profile Information</h2>
                    {isEditing ? (
                      <div className="flex gap-2">
                        <button 
                          onClick={handleCancelEdit}
                          className="px-4 py-2 text-slate-400 border border-slate-600 rounded-lg hover:bg-slate-700 flex items-center gap-2 transition-all duration-200"
                        >
                          <X size={16} />
                          Cancel
                        </button>
                        <button 
                          onClick={handleSaveProfile}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 flex items-center gap-2 transition-all duration-200 shadow-lg shadow-blue-500/25"
                        >
                          <Check size={16} />
                          Save Changes
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => setIsEditing(true)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 flex items-center gap-2 transition-all duration-200 shadow-lg shadow-blue-500/25"
                      >
                        <Edit3 size={16} />
                        Edit Profile
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                        {isEditing ? (
                          <input
                            type="text"
                            value={tempProfileData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-slate-400 transition-all duration-200"
                          />
                        ) : (
                          <p className="px-4 py-2 bg-slate-700/50 rounded-lg border border-slate-600 text-slate-300">{profileData.name}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                        {isEditing ? (
                          <input
                            type="email"
                            value={tempProfileData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-slate-400 transition-all duration-200"
                          />
                        ) : (
                          <p className="px-4 py-2 bg-slate-700/50 rounded-lg border border-slate-600 text-slate-300">{profileData.email}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Phone Number</label>
                        {isEditing ? (
                          <input
                            type="tel"
                            value={tempProfileData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                            className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-slate-400 transition-all duration-200"
                          />
                        ) : (
                          <p className="px-4 py-2 bg-slate-700/50 rounded-lg border border-slate-600 text-slate-300">{profileData.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Role</label>
                        {isEditing ? (
                          <input
                            type="text"
                            value={tempProfileData.role}
                            onChange={(e) => handleInputChange('role', e.target.value)}
                            className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-slate-400 transition-all duration-200"
                          />
                        ) : (
                          <p className="px-4 py-2 bg-slate-700/50 rounded-lg border border-slate-600 text-slate-300">{profileData.role}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Organization</label>
                        {isEditing ? (
                          <input
                            type="text"
                            value={tempProfileData.organization}
                            onChange={(e) => handleInputChange('organization', e.target.value)}
                            className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-slate-400 transition-all duration-200"
                          />
                        ) : (
                          <p className="px-4 py-2 bg-slate-700/50 rounded-lg border border-slate-600 text-slate-300">{profileData.organization}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Bio</label>
                        {isEditing ? (
                          <textarea
                            value={tempProfileData.bio}
                            onChange={(e) => handleInputChange('bio', e.target.value)}
                            rows={3}
                            className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-slate-400 transition-all duration-200"
                          />
                        ) : (
                          <p className="px-4 py-2 bg-slate-700/50 rounded-lg border border-slate-600 text-slate-300">{profileData.bio}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Account Settings */}
              {activeTab === "account" && (
                <div>
                  <h2 className="text-xl font-semibold text-white mb-6">Account Settings</h2>
                  
                  <div className="space-y-6">
                    <div className="border border-slate-700 rounded-xl p-5 bg-slate-800/30">
                      <h3 className="font-medium text-white mb-4 flex items-center gap-2">
                        <Lock size={18} className="text-blue-400" />
                        Change Password
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-300 mb-2">Current Password</label>
                          <div className="relative">
                            <input
                              type={showPassword ? "text" : "password"}
                              className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-slate-400"
                              placeholder="Enter current password"
                            />
                            <button 
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-300"
                              onClick={() => setShowPassword(!showPassword)}
                            >
                              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-slate-300 mb-2">New Password</label>
                          <input
                            type="password"
                            className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-slate-400"
                            placeholder="Enter new password"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-slate-300 mb-2">Confirm New Password</label>
                          <input
                            type="password"
                            className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-slate-400"
                            placeholder="Confirm new password"
                          />
                        </div>
                        
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-all duration-200 shadow-lg shadow-blue-500/25">
                          Update Password
                        </button>
                      </div>
                    </div>

                    <div className="border border-slate-700 rounded-xl p-5 bg-slate-800/30">
                      <h3 className="font-medium text-white mb-4 flex items-center gap-2">
                        <Download size={18} className="text-blue-400" />
                        Data Export
                      </h3>
                      <p className="text-slate-400 mb-4">Download a copy of your personal data</p>
                      <button className="px-4 py-2 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 border border-slate-600 transition-all duration-200">
                        Export Data
                      </button>
                    </div>

                    <div className="border border-red-500/30 rounded-xl p-5 bg-red-500/10">
                      <h3 className="font-medium text-red-400 mb-4 flex items-center gap-2">
                        <Trash2 size={18} className="text-red-400" />
                        Delete Account
                      </h3>
                      <p className="text-red-400 mb-4">Permanently delete your account and all associated data</p>
                      <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-500 transition-all duration-200">
                        Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Notification Settings */}
              {activeTab === "notifications" && (
                <div>
                  <h2 className="text-xl font-semibold text-white mb-6">Notification Preferences</h2>
                  
                  <div className="space-y-6">
                    <div className="border border-slate-700 rounded-xl p-5 bg-slate-800/30">
                      <h3 className="font-medium text-white mb-4">Alert Notifications</h3>
                      
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-white">Email Notifications</p>
                            <p className="text-sm text-slate-400">Receive important alerts via email</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              className="sr-only peer" 
                              checked={notifications.email}
                              onChange={() => toggleNotification('email')}
                            />
                            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-white">Push Notifications</p>
                            <p className="text-sm text-slate-400">Receive alerts on your device</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              className="sr-only peer" 
                              checked={notifications.push}
                              onChange={() => toggleNotification('push')}
                            />
                            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-white">SMS Notifications</p>
                            <p className="text-sm text-slate-400">Receive critical alerts via text message</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              className="sr-only peer" 
                              checked={notifications.sms}
                              onChange={() => toggleNotification('sms')}
                            />
                            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-white">Emergency Alerts</p>
                            <p className="text-sm text-slate-400">Critical alerts that cannot be disabled</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              className="sr-only peer" 
                              checked={notifications.alerts}
                              onChange={() => toggleNotification('alerts')}
                              disabled
                            />
                            <div className="w-11 h-6 bg-blue-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                          </label>
                        </div>
                      </div>
                    </div>
                    
                    <div className="border border-slate-700 rounded-xl p-5 bg-slate-800/30">
                      <h3 className="font-medium text-white mb-4">Notification Schedule</h3>
                      <p className="text-slate-400 mb-4">Set quiet hours when you don't want to be disturbed</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-300 mb-2">From</label>
                          <input
                            type="time"
                            className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-slate-300 mb-2">To</label>
                          <input
                            type="time"
                            className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Preferences Settings */}
              {activeTab === "preferences" && (
                <div>
                  <h2 className="text-xl font-semibold text-white mb-6">Application Preferences</h2>
                  
                  <div className="space-y-6">
                    <div className="border border-slate-700 rounded-xl p-5 bg-slate-800/30">
                      <h3 className="font-medium text-white mb-4">Appearance</h3>
                      
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="font-medium text-white">Theme</p>
                          <p className="text-sm text-slate-400">Choose how the app looks</p>
                        </div>
                        
                        <div className="flex gap-2">
                          <button
                            onClick={() => setTheme('light')}
                            className={`p-3 rounded-lg border transition-all duration-200 ${
                              theme === 'light' 
                                ? 'bg-blue-500/20 border-blue-500 text-blue-400' 
                                : 'bg-slate-700 border-slate-600 text-slate-400 hover:border-slate-500'
                            }`}
                          >
                            <Sun size={20} />
                          </button>
                          
                          <button
                            onClick={() => setTheme('dark')}
                            className={`p-3 rounded-lg border transition-all duration-200 ${
                              theme === 'dark' 
                                ? 'bg-blue-500/20 border-blue-500 text-blue-400' 
                                : 'bg-slate-700 border-slate-600 text-slate-400 hover:border-slate-500'
                            }`}
                          >
                            <Moon size={20} />
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="border border-slate-700 rounded-xl p-5 bg-slate-800/30">
                      <h3 className="font-medium text-white mb-4">Language & Region</h3>
                      
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-slate-300 mb-2">Language</label>
                        <select
                          value={language}
                          onChange={(e) => setLanguage(e.target.value)}
                          className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white"
                        >
                          <option value="english">English</option>
                          <option value="hindi">Hindi</option>
                          <option value="spanish">Spanish</option>
                          <option value="french">French</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Time Zone</label>
                        <select
                          className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white"
                        >
                          <option value="ist">India Standard Time (IST)</option>
                          <option value="pst">Pacific Standard Time (PST)</option>
                          <option value="est">Eastern Standard Time (EST)</option>
                          <option value="gmt">Greenwich Mean Time (GMT)</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="border border-slate-700 rounded-xl p-5 bg-slate-800/30">
                      <h3 className="font-medium text-white mb-4">Accessibility</h3>
                      
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-white">High Contrast Mode</p>
                            <p className="text-sm text-slate-400">Increase color contrast for better visibility</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" />
                            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-white">Larger Text</p>
                            <p className="text-sm text-slate-400">Increase font size throughout the app</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" />
                            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-white">Screen Reader Support</p>
                            <p className="text-sm text-slate-400">Optimize for screen readers</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" />
                            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Privacy & Security Settings */}
              {activeTab === "privacy" && (
                <div>
                  <h2 className="text-xl font-semibold text-white mb-6">Privacy & Security</h2>
                  
                  <div className="space-y-6">
                    <div className="border border-slate-700 rounded-xl p-5 bg-slate-800/30">
                      <h3 className="font-medium text-white mb-4 flex items-center gap-2">
                        <Shield size={18} className="text-blue-400" />
                        Data Privacy
                      </h3>
                      
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-white">Data Collection</p>
                            <p className="text-sm text-slate-400">Allow us to collect anonymous usage data to improve the app</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked />
                            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-white">Personalized Ads</p>
                            <p className="text-sm text-slate-400">Allow personalized advertising based on your activity</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" />
                            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                      </div>
                    </div>
                    
                    <div className="border border-slate-700 rounded-xl p-5 bg-slate-800/30">
                      <h3 className="font-medium text-white mb-4">Security</h3>
                      
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-white">Two-Factor Authentication</p>
                            <p className="text-sm text-slate-400">Add an extra layer of security to your account</p>
                          </div>
                          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 text-sm transition-all duration-200 shadow-lg shadow-blue-500/25">
                            Enable 2FA
                          </button>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-white">Login History</p>
                            <p className="text-sm text-slate-400">View your recent account activity</p>
                          </div>
                          <button className="px-4 py-2 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 border border-slate-600 text-sm transition-all duration-200">
                            View History
                          </button>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-white">Active Sessions</p>
                            <p className="text-sm text-slate-400">Manage devices where you're logged in</p>
                          </div>
                          <button className="px-4 py-2 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 border border-slate-600 text-sm transition-all duration-200">
                            Manage Sessions
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="border border-slate-700 rounded-xl p-5 bg-slate-800/30">
                      <h3 className="font-medium text-white mb-4">Permissions</h3>
                      
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-white">Location Access</p>
                            <p className="text-sm text-slate-400">Allow access to your location for emergency services</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked />
                            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-white">Camera Access</p>
                            <p className="text-sm text-slate-400">Allow access to your camera for emergency documentation</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked />
                            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-white">Microphone Access</p>
                            <p className="text-sm text-slate-400">Allow access to your microphone for emergency communications</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" />
                            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}