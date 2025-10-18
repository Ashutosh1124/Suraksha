import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FiHome,
  FiBook,
  FiActivity,
  FiMapPin,
  FiGrid,
  FiSettings,
  FiChevronLeft,
  FiChevronRight,
  FiLogOut,
  FiHelpCircle,
  FiShield,
  FiX,
  FiMail,
  FiPhone,
  FiMessageSquare,
  FiFileText,
  FiVideo,
  FiExternalLink,
  FiAlertTriangle
} from "react-icons/fi";

const menuItems = [
  { name: "Home", path: "/", icon: <FiHome /> },
  { name: "Learning", path: "/learning", icon: <FiBook /> },
  { name: "Drills", path: "/drills", icon: <FiActivity /> },
  { name: "Dashboard", path: "/dashboard", icon: <FiGrid /> },
  { name: "Region", path: "/region", icon: <FiMapPin /> },
  { name: "Settings", path: "/settings", icon: <FiSettings /> },
];

export default function Sidebar({ onLogout }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showHelpSupport, setShowHelpSupport] = useState(false);

  const helpContent = {
    quickLinks: [
      { 
        name: "User Guide", 
        icon: <FiFileText />, 
        description: "Complete user manual and instructions",
        action: () => window.open("/user-guide", "_blank")
      },
      { 
        name: "Video Tutorials", 
        icon: <FiVideo />, 
        description: "Learn how to use the platform",
        action: () => window.open("/tutorials", "_blank")
      },
      { 
        name: "FAQ", 
        icon: <FiHelpCircle />, 
        description: "Frequently asked questions",
        action: () => window.open("/faq", "_blank")
      },
      { 
        name: "Report Bug", 
        icon: <FiMessageSquare />, 
        description: "Report issues or problems",
        action: () => window.open("/report-bug", "_blank")
      }
    ],
    contactSupport: [
      { 
        type: "Email Support", 
        value: "support@disasterwatch.com", 
        icon: <FiMail />,
        action: () => window.location.href = "mailto:support@disasterwatch.com"
      },
      { 
        type: "24/7 Helpline", 
        value: "1800-123-4567", 
        icon: <FiPhone />,
        action: () => window.location.href = "tel:18001234567"
      },
      { 
        type: "Emergency Hotline", 
        value: "112", 
        icon: <FiAlertTriangle />,
        action: () => window.location.href = "tel:112"
      }
    ],
    resources: [
      "Disaster Preparedness Guide",
      "Emergency Protocols Handbook",
      "Evacuation Routes Map",
      "Safety Checklists",
      "Weather Alerts Setup Guide",
      "First Aid Instructions",
      "Emergency Contact Templates"
    ]
  };

  return (
    <>
      <div
        className={`${
          isCollapsed ? "w-20" : "w-64"
        } h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white transition-all duration-300 flex flex-col relative`}
      >
        {/* Header / Collapse Toggle */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-600 rounded-lg">
                <FiShield className="text-white" />
              </div>
              <h1 className="text-lg font-bold">DisasterWatch</h1>
            </div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors"
          >
            {isCollapsed ? <FiChevronRight size={18} /> : <FiChevronLeft size={18} />}
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 flex flex-col mt-4 p-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-lg mb-1 transition-all group ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-300 hover:bg-gray-700 hover:text-white"
                }`
              }
            >
              <span className="text-xl transition-transform group-hover:scale-110">
                {item.icon}
              </span>
              {!isCollapsed && (
                <span className="text-sm font-medium">{item.name}</span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Additional Options */}
        <div className="p-2 border-t border-gray-700">
          <button 
            onClick={() => setShowHelpSupport(true)}
            className="flex items-center gap-3 w-full px-3 py-3 rounded-lg text-gray-300 hover:bg-blue-600 hover:text-white transition-colors mb-1"
          >
            <FiHelpCircle className="text-xl" />
            {!isCollapsed && (
              <span className="text-sm font-medium">Help & Support</span>
            )}
          </button>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-700 mt-auto">
          <button
            onClick={onLogout}
            className="flex items-center gap-3 w-full px-3 py-3 rounded-lg text-gray-300 hover:bg-red-600 hover:text-white transition-colors"
          >
            <FiLogOut className="text-xl" />
            {!isCollapsed && (
              <span className="text-sm font-medium">Logout</span>
            )}
          </button>

          {!isCollapsed && (
            <div className="mt-4 text-xs text-gray-500 text-center">
              <p>DisasterWatch v1.2.0</p>
              <p className="mt-1">© 2023 All rights reserved</p>
            </div>
          )}
        </div>

        {/* Collapsed indicator */}
        {isCollapsed && (
          <div className="absolute top-1/2 -right-2 bg-blue-600 text-white p-1 rounded-full">
            <FiChevronRight size={14} />
          </div>
        )}
      </div>

      {/* Help & Support Modal */}
      {showHelpSupport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 rounded-t-xl">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <FiHelpCircle className="text-2xl" />
                  <h2 className="text-2xl font-bold">Help & Support</h2>
                </div>
                <button
                  onClick={() => setShowHelpSupport(false)}
                  className="p-2 hover:bg-blue-700 rounded-lg transition-colors"
                >
                  <FiX size={24} />
                </button>
              </div>
              <p className="mt-2 text-blue-100">
                24/7 support for all your DisasterWatch needs
              </p>
            </div>

            <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Quick Links Section */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <FiFileText className="text-blue-600" />
                  Quick Links
                </h3>
                <div className="space-y-3">
                  {helpContent.quickLinks.map((link, index) => (
                    <button
                      key={index}
                      onClick={link.action}
                      className="w-full text-left p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-blue-600 text-lg">
                          {link.icon}
                        </div>
                        <div>
                          <div className="font-medium text-gray-800">
                            {link.name}
                          </div>
                          <div className="text-sm text-gray-600">
                            {link.description}
                          </div>
                        </div>
                      </div>
                      <FiExternalLink className="text-gray-400 group-hover:text-blue-600" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact Support Section */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <FiPhone className="text-green-600" />
                  Contact Support
                </h3>
                <div className="space-y-4">
                  {helpContent.contactSupport.map((contact, index) => (
                    <button
                      key={index}
                      onClick={contact.action}
                      className="w-full text-left p-4 bg-white rounded-lg border border-gray-200 hover:border-green-500 hover:shadow-md transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-green-600 text-lg">
                          {contact.icon}
                        </div>
                        <div>
                          <div className="font-medium text-gray-800">
                            {contact.type}
                          </div>
                          <div className="text-lg font-semibold text-gray-900">
                            {contact.value}
                          </div>
                        </div>
                      </div>
                      <FiExternalLink className="text-gray-400 group-hover:text-green-600" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Resources Section */}
              <div className="lg:col-span-2 bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <FiBook className="text-purple-600" />
                  Resources & Documentation
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {helpContent.resources.map((resource, index) => (
                    <div
                      key={index}
                      className="p-3 bg-white rounded-lg border border-gray-200 hover:border-purple-500 hover:shadow-sm transition-all flex items-center gap-3"
                    >
                      <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                      <span className="text-gray-700">{resource}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Emergency Notice */}
              <div className="lg:col-span-2 bg-red-50 border border-red-200 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-3">
                  <FiAlertTriangle className="text-red-600 text-xl" />
                  <h3 className="text-lg font-semibold text-red-800">
                    Emergency Notice
                  </h3>
                </div>
                <p className="text-red-700">
                  In case of actual disaster emergency, please contact local authorities immediately. 
                  This platform is for preparedness and training purposes.
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-gray-100 px-6 py-4 rounded-b-xl border-t border-gray-200">
              <div className="flex justify-between items-center text-sm text-gray-600">
                <span>DisasterWatch Support Team</span>
                <span>Average response time: 2 hours</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}