import React, { useState, useEffect } from "react";
import { 
  FiMapPin, 
  FiRefreshCw, 
  FiPhone, 
  FiHome, 
  FiTruck, 
  FiInfo,
  FiAlertTriangle,
  FiNavigation,
  FiUsers,
  FiPackage,
  FiDroplet
} from "react-icons/fi";
import { 
  MdLocalHospital, 
  MdSecurity, 
  MdOutlineWarning,
  MdLocationOn
} from "react-icons/md";

// ======== DATA ========
const DATA = [
  {
    id: "chennai",
    name: "Chennai",
    region: "Tamil Nadu",
    disaster: { 
      type: "Flood", 
      severity: "High",
      description: "Heavy rainfall causing widespread flooding in low-lying areas. Evacuations underway in coastal regions.",
      updateTime: "2 hours ago",
      instructions: [
        "Avoid low-lying areas and waterlogged streets",
        "Do not attempt to drive through flooded roads",
        "Follow evacuation orders immediately",
        "Keep emergency kit and documents ready",
        "Stay tuned to official updates"
      ]
    },
    contacts: [
      { name: "Police Control", phone: "100", type: "emergency" },
      { name: "Fire & Rescue", phone: "101", type: "emergency" },
      { name: "Ambulance", phone: "102", type: "emergency" },
      { name: "Disaster Management", phone: "1070", type: "support" },
      { name: "NDRF Helpline", phone: "1080", type: "rescue" },
      { name: "Women Helpline", phone: "1091", type: "support" },
      { name: "Child Emergency", phone: "1098", type: "support" },
      { name: "Electricity Emergency", phone: "1912", type: "utility" },
    ],
    shelters: [
      { 
        name: "Anna Nagar Community Hall", 
        type: "Community Center", 
        capacity: 150, 
        distanceKm: 1.2, 
        occupancy: 120,
        facilities: ["Food", "Water", "Medical", "Sanitation"],
        contact: "044-26234567"
      },
      { 
        name: "St. Mary's School Campus", 
        type: "Educational", 
        capacity: 200, 
        distanceKm: 2.5, 
        occupancy: 80,
        facilities: ["Food", "Water", "Sleeping Area", "First Aid"],
        contact: "044-26789012"
      },
      { 
        name: "Chennai Trade Center", 
        type: "Exhibition Hall", 
        capacity: 500, 
        distanceKm: 4.3, 
        occupancy: 320,
        facilities: ["Food", "Water", "Medical", "Sanitation", "Sleeping"],
        contact: "044-26543210"
      },
    ],
    hospitals: [
      { 
        name: "Apollo Emergency", 
        distanceKm: 2, 
        specializations: ["Emergency", "Trauma", "ICU"], 
        bedsAvailable: 12, 
        waitTime: "15 mins",
        emergencyServices: true,
        contact: "044-28293333"
      },
      { 
        name: "MIOT International", 
        distanceKm: 5, 
        specializations: ["Cardiology", "Orthopedics"], 
        bedsAvailable: 5, 
        waitTime: "45 mins",
        emergencyServices: true,
        contact: "044-42002288"
      },
      { 
        name: "Govt General Hospital", 
        distanceKm: 3.2, 
        specializations: ["Emergency", "General Medicine"], 
        bedsAvailable: 8, 
        waitTime: "30 mins",
        emergencyServices: true,
        contact: "044-25305000"
      },
    ],
    transport: [
      { type: "Metro Station", distanceKm: 1.8, status: "Limited", lastUpdate: "1 hour ago", routes: ["Green Line", "Blue Line"] },
      { type: "Central Railway", distanceKm: 3.2, status: "Suspended", lastUpdate: "2 hours ago", routes: ["All Services"] },
      { type: "Bus Terminal", distanceKm: 2.1, status: "Operational", lastUpdate: "30 mins ago", routes: ["Select Routes"] },
    ],
    resources: {
      foodCenters: 15,
      waterStations: 22,
      rescueTeams: 8,
      medicalCamps: 12
    }
  },
  {
    id: "mumbai",
    name: "Mumbai",
    region: "Maharashtra",
    disaster: { 
      type: "Cyclone", 
      severity: "High",
      description: "Severe cyclone expected to make landfall within 24 hours. Coastal areas being evacuated.",
      updateTime: "1 hour ago",
      instructions: [
        "Move to higher ground immediately",
        "Secure your homes and properties",
        "Avoid coastal areas and beaches",
        "Keep emergency supplies ready",
        "Follow weather updates regularly"
      ]
    },
    contacts: [
      { name: "Police Control", phone: "100", type: "emergency" },
      { name: "Fire & Rescue", phone: "101", type: "emergency" },
      { name: "Ambulance", phone: "102", type: "emergency" },
      { name: "Disaster Management", phone: "1070", type: "support" },
      { name: "Coastal Security", phone: "1093", type: "rescue" },
      { name: "NDRF Helpline", phone: "1080", type: "rescue" },
    ],
    shelters: [
      { 
        name: "Bandra Kurla Complex", 
        type: "Commercial Complex", 
        capacity: 300, 
        distanceKm: 3.2, 
        occupancy: 150,
        facilities: ["Food", "Water", "Medical", "Sanitation", "Sleeping"],
        contact: "022-26543210"
      },
      { 
        name: "Wankhede Stadium", 
        type: "Sports Arena", 
        capacity: 800, 
        distanceKm: 2.8, 
        occupancy: 400,
        facilities: ["Food", "Water", "Medical", "Sleeping Area"],
        contact: "022-26784532"
      },
    ],
    hospitals: [
      { 
        name: "Lilavati Hospital", 
        distanceKm: 1.5, 
        specializations: ["Emergency", "Trauma", "ICU"], 
        bedsAvailable: 8, 
        waitTime: "20 mins",
        emergencyServices: true,
        contact: "022-26756565"
      },
      { 
        name: "KEM Hospital", 
        distanceKm: 4.2, 
        specializations: ["General Medicine", "Surgery"], 
        bedsAvailable: 15, 
        waitTime: "30 mins",
        emergencyServices: true,
        contact: "022-24136000"
      },
    ],
    transport: [
      { type: "Local Trains", distanceKm: 1.2, status: "Suspended", lastUpdate: "2 hours ago", routes: ["All Lines"] },
      { type: "Bus Services", distanceKm: 0.8, status: "Limited", lastUpdate: "1 hour ago", routes: ["Main Routes Only"] },
      { type: "Airport", distanceKm: 8.5, status: "Operational", lastUpdate: "30 mins ago", routes: ["Domestic Flights"] },
    ],
    resources: {
      foodCenters: 25,
      waterStations: 30,
      rescueTeams: 12,
      medicalCamps: 18
    }
  },
  {
    id: "delhi",
    name: "Delhi",
    region: "Delhi",
    disaster: { 
      type: "Earthquake", 
      severity: "Medium",
      description: "Earthquake measuring 5.2 on Richter scale. Aftershocks expected. Structural damage reported.",
      updateTime: "3 hours ago",
      instructions: [
        "Stay away from damaged buildings",
        "Check for gas leaks and electrical hazards",
        "Use stairs instead of elevators",
        "Assemble in open spaces",
        "Help injured people if safe to do so"
      ]
    },
    contacts: [
      { name: "Police Control", phone: "100", type: "emergency" },
      { name: "Fire & Rescue", phone: "101", type: "emergency" },
      { name: "Ambulance", phone: "102", type: "emergency" },
      { name: "Earthquake Helpline", phone: "1092", type: "support" },
      { name: "NDRF Helpline", phone: "1080", type: "rescue" },
    ],
    shelters: [
      { 
        name: "Jawaharlal Nehru Stadium", 
        type: "Sports Complex", 
        capacity: 1000, 
        distanceKm: 4.5, 
        occupancy: 600,
        facilities: ["Food", "Water", "Medical", "Sanitation", "Sleeping"],
        contact: "011-23379132"
      },
      { 
        name: "Delhi University Campus", 
        type: "Educational", 
        capacity: 400, 
        distanceKm: 3.2, 
        occupancy: 200,
        facilities: ["Food", "Water", "First Aid", "Sleeping Area"],
        contact: "011-27667894"
      },
    ],
    hospitals: [
      { 
        name: "AIIMS Trauma Center", 
        distanceKm: 2.8, 
        specializations: ["Trauma", "Emergency", "Orthopedics"], 
        bedsAvailable: 20, 
        waitTime: "25 mins",
        emergencyServices: true,
        contact: "011-26588500"
      },
      { 
        name: "Safdarjung Hospital", 
        distanceKm: 3.5, 
        specializations: ["Emergency", "General Surgery"], 
        bedsAvailable: 12, 
        waitTime: "35 mins",
        emergencyServices: true,
        contact: "011-26165060"
      },
    ],
    transport: [
      { type: "Metro", distanceKm: 1.5, status: "Limited", lastUpdate: "2 hours ago", routes: ["Yellow Line", "Blue Line"] },
      { type: "Bus Stand", distanceKm: 2.1, status: "Operational", lastUpdate: "1 hour ago", routes: ["All Major Routes"] },
      { type: "Railway Station", distanceKm: 4.8, status: "Suspended", lastUpdate: "3 hours ago", routes: ["All Trains"] },
    ],
    resources: {
      foodCenters: 20,
      waterStations: 25,
      rescueTeams: 15,
      medicalCamps: 22
    }
  }
];

// ======== REUSABLE COMPONENTS ========
const Card = ({ children, className = "" }) => (
  <div className={`bg-gray-800 bg-opacity-50 border border-gray-700 rounded-xl shadow-lg ${className}`}>
    {children}
  </div>
);

const SectionHeader = ({ title, icon: Icon, badge }) => (
  <div className="flex items-center justify-between p-6 pb-4">
    <div className="flex items-center gap-3">
      {Icon && <Icon className="text-cyan-400" size={20} />}
      <h2 className="text-lg font-semibold text-cyan-300">{title}</h2>
    </div>
    {badge}
  </div>
);

const StatusBadge = ({ status }) => {
  const statusConfig = {
    Operational: { color: "bg-green-900 text-green-300 border border-green-700", label: "Operational" },
    Limited: { color: "bg-yellow-900 text-yellow-300 border border-yellow-700", label: "Limited" },
    Suspended: { color: "bg-red-900 text-red-300 border border-red-700", label: "Suspended" },
    Available: { color: "bg-green-900 text-green-300 border border-green-700", label: "Available" },
    "Nearly Full": { color: "bg-orange-900 text-orange-300 border border-orange-700", label: "Nearly Full" },
    High: { color: "bg-red-900 text-red-300 border border-red-700", label: "High Alert" },
    Medium: { color: "bg-orange-900 text-orange-300 border border-orange-700", label: "Medium" },
    Low: { color: "bg-blue-900 text-blue-300 border border-blue-700", label: "Low" }
  };

  const config = statusConfig[status] || { color: "bg-gray-700 text-gray-300 border border-gray-600", label: status };

  return (
    <span className={`px-3 py-1 text-sm ${config.color} rounded-full font-medium`}>
      {config.label}
    </span>
  );
};

const ProgressBar = ({ value, max }) => {
  const percentage = Math.min((value / max) * 100, 100);
  
  return (
    <div className="w-full bg-gray-700 rounded-full h-2">
      <div 
        className={`h-2 rounded-full transition-all duration-500 ${
          percentage < 60 ? 'bg-green-500' : 
          percentage < 85 ? 'bg-yellow-500' : 'bg-red-500'
        }`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};

// ======== MAIN COMPONENTS ========
const AlertBanner = ({ city }) => (
  <div className="bg-gradient-to-r from-red-600 to-red-700 text-white">
    <div className="max-w-7xl mx-auto px-4 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <MdOutlineWarning size={20} />
          <div>
            <h3 className="font-semibold">Emergency Alert - {city.name}</h3>
            <p className="text-red-100 text-sm">{city.disaster.type} • {city.disaster.description}</p>
          </div>
        </div>
        <StatusBadge status={city.disaster.severity} />
      </div>
    </div>
  </div>
);

const Header = ({ cityId, setCityId, onRefresh }) => (
  <header className="bg-gray-800 border-b border-gray-700 sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-cyan-600 p-2 rounded-lg">
            <MdSecurity className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-cyan-400">Emergency Response</h1>
            <p className="text-gray-400 text-sm">Disaster Management System</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-gray-700 px-3 py-2 rounded-lg border border-gray-600">
            <MdLocationOn className="text-cyan-400" size={18} />
            <select
              value={cityId}
              onChange={(e) => setCityId(e.target.value)}
              className="bg-gray-800 text-white border-none focus:outline-none font-medium text-sm px-2 py-1 rounded"
            >
              {DATA.map((city) => (
                <option key={city.id} value={city.id} className="bg-gray-800 text-white">
                  {city.name}, {city.region}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={onRefresh}
            className="p-2 text-gray-400 hover:text-cyan-400 hover:bg-gray-700 rounded-lg transition-colors border border-gray-600"
            title="Refresh data"
          >
            <FiRefreshCw size={18} />
          </button>
        </div>
      </div>
    </div>
  </header>
);

const LocationSection = ({ onLocationRequest, location }) => (
  <Card>
    <div className="p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-cyan-900 bg-opacity-50 p-2 rounded-lg border border-cyan-700">
            <FiMapPin className="text-cyan-400" size={18} />
          </div>
          <div>
            <h3 className="font-semibold text-cyan-300">Your Location</h3>
            <p className="text-gray-400 text-sm">Share for better assistance</p>
          </div>
        </div>
        
        <button
          onClick={onLocationRequest}
          className="bg-cyan-600 hover:bg-cyan-700 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center gap-2 border border-cyan-500"
        >
          <FiNavigation size={16} />
          {location ? 'Update' : 'Share'}
        </button>
      </div>

      {location && (
        <div className="mt-3 p-3 bg-gray-700 rounded-lg border border-gray-600">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <p className="text-gray-400">Coordinates</p>
              <p className="font-mono text-cyan-300">
                {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
              </p>
            </div>
            <div>
              <p className="text-gray-400">Accuracy</p>
              <p className="text-cyan-300">±{Math.round(location.accuracy)}m</p>
            </div>
          </div>
          <p className="text-gray-500 text-xs mt-2">
            Updated: {location.timestamp.toLocaleTimeString()}
          </p>
        </div>
      )}
    </div>
  </Card>
);

const EmergencyInstructions = ({ instructions }) => (
  <Card className="mt-6">
    <SectionHeader 
      title="Emergency Instructions" 
      icon={FiAlertTriangle}
      badge={<StatusBadge status="High" />}
    />
    <div className="p-4 pt-2 space-y-3">
      {instructions.map((instruction, index) => (
        <div key={index} className="flex items-start gap-3 p-3 bg-red-900 bg-opacity-30 rounded-lg border border-red-700">
          <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold text-white mt-0.5 flex-shrink-0">
            {index + 1}
          </div>
          <p className="text-gray-300 text-sm leading-relaxed">{instruction}</p>
        </div>
      ))}
    </div>
  </Card>
);

const ResourceOverview = ({ resources }) => {
  const getIconColor = (color) => {
    const colors = {
      blue: "text-blue-400",
      green: "text-green-400", 
      cyan: "text-cyan-400",
      red: "text-red-400"
    };
    return colors[color] || "text-cyan-400";
  };

  const getBgColor = (color) => {
    const colors = {
      blue: "bg-blue-900 bg-opacity-50 border-blue-700",
      green: "bg-green-900 bg-opacity-50 border-green-700",
      cyan: "bg-cyan-900 bg-opacity-50 border-cyan-700", 
      red: "bg-red-900 bg-opacity-50 border-red-700"
    };
    return colors[color] || "bg-cyan-900 bg-opacity-50 border-cyan-700";
  };

  const resourceItems = [
    { icon: FiUsers, label: "Rescue Teams", value: resources.rescueTeams, color: "blue" },
    { icon: FiPackage, label: "Food Centers", value: resources.foodCenters, color: "green" },
    { icon: FiDroplet, label: "Water Stations", value: resources.waterStations, color: "cyan" },
    { icon: MdLocalHospital, label: "Medical Camps", value: resources.medicalCamps, color: "red" },
  ];

  return (
    <Card className="mt-6">
      <SectionHeader title="Available Resources" icon={FiInfo} />
      <div className="p-4 pt-2">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {resourceItems.map((item, index) => (
            <div key={index} className="text-center p-4 bg-gray-700 rounded-lg border border-gray-600">
              <div className={`w-12 h-12 ${getBgColor(item.color)} rounded-2xl flex items-center justify-center mx-auto mb-3`}>
                <item.icon className={getIconColor(item.color)} size={20} />
              </div>
              <div className="text-2xl font-bold text-cyan-300 mb-1">{item.value}</div>
              <div className="text-gray-400 text-sm font-medium">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

const EmergencyContacts = ({ contacts }) => (
  <Card className="mt-6">
    <SectionHeader title="Emergency Contacts" icon={FiPhone} />
    <div className="p-4 pt-2">
      <div className="grid gap-3">
        {contacts.map((contact, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg border border-gray-600 hover:border-red-500 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-900 bg-opacity-50 rounded-lg flex items-center justify-center border border-red-700">
                <FiPhone className="text-red-400" size={16} />
              </div>
              <div>
                <div className="font-semibold text-cyan-300">{contact.name}</div>
                <div className="text-gray-400 text-sm capitalize">{contact.type}</div>
              </div>
            </div>
            <a
              href={`tel:${contact.phone}`}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors border border-red-500"
            >
              {contact.phone}
            </a>
          </div>
        ))}
      </div>
    </div>
  </Card>
);

const SheltersList = ({ shelters }) => (
  <Card className="mt-6">
    <SectionHeader title="Relief Shelters" icon={FiHome} />
    <div className="p-4 pt-2 space-y-4">
      {shelters.map((shelter, index) => (
        <div key={index} className="border border-gray-600 rounded-lg p-4 hover:border-cyan-500 transition-colors">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-cyan-300">{shelter.name}</h3>
                <StatusBadge 
                  status={shelter.occupancy < shelter.capacity * 0.8 ? "Available" : "Nearly Full"} 
                />
              </div>
              
              <p className="text-gray-400 text-sm mb-3">{shelter.type} • {shelter.distanceKm} km away</p>
              
              <div className="flex flex-wrap gap-1 mb-3">
                {shelter.facilities.map((facility, i) => (
                  <span key={i} className="bg-blue-900 bg-opacity-50 text-blue-300 px-2 py-1 rounded text-xs font-medium border border-blue-700">
                    {facility}
                  </span>
                ))}
              </div>

              {shelter.contact && (
                <p className="text-gray-300 text-sm">Contact: {shelter.contact}</p>
              )}
            </div>
            
            <div className="lg:w-32 space-y-2">
              <div className="text-center">
                <div className="text-xl font-bold text-cyan-300">{shelter.capacity - shelter.occupancy}</div>
                <div className="text-gray-400 text-sm">Spots Available</div>
              </div>
              
              <div>
                <ProgressBar value={shelter.occupancy} max={shelter.capacity} />
                <div className="text-center text-gray-400 text-xs mt-1">
                  {shelter.occupancy}/{shelter.capacity}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </Card>
);

const HealthcareFacilities = ({ hospitals }) => (
  <Card className="mt-6">
    <SectionHeader title="Healthcare Facilities" icon={MdLocalHospital} />
    <div className="p-4 pt-2 space-y-4">
      {hospitals.map((hospital, index) => (
        <div key={index} className="border border-gray-600 rounded-lg p-4 hover:border-green-500 transition-colors">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-cyan-300">{hospital.name}</h3>
                <StatusBadge status={hospital.bedsAvailable > 5 ? "Available" : "Limited"} />
              </div>
              
              <p className="text-gray-400 text-sm mb-3">{hospital.distanceKm} km away</p>
              
              <div className="flex flex-wrap gap-1 mb-3">
                {hospital.specializations.map((spec, i) => (
                  <span key={i} className="bg-green-900 bg-opacity-50 text-green-300 px-2 py-1 rounded text-xs font-medium border border-green-700">
                    {spec}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="lg:w-32 space-y-2 text-center">
              <div>
                <div className="text-xl font-bold text-cyan-300">{hospital.bedsAvailable}</div>
                <div className="text-gray-400 text-sm">Beds Available</div>
              </div>
              
              <div className="text-sm font-semibold text-gray-300">Wait: {hospital.waitTime}</div>
              
              {hospital.contact && (
                <a 
                  href={`tel:${hospital.contact}`}
                  className="inline-block bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg font-medium text-sm transition-colors border border-green-500"
                >
                  Call Now
                </a>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  </Card>
);

const TransportStatus = ({ transport }) => (
  <Card className="mt-6">
    <SectionHeader title="Transport Status" icon={FiTruck} />
    <div className="p-4 pt-2 space-y-3">
      {transport.map((item, index) => (
        <div key={index} className="flex items-center justify-between p-3 border border-gray-600 rounded-lg hover:border-orange-500 transition-colors">
          <div>
            <h3 className="font-semibold text-cyan-300">{item.type}</h3>
            <p className="text-gray-400 text-sm">{item.distanceKm} km away</p>
            {item.routes && (
              <p className="text-gray-500 text-xs">{item.routes.join(", ")}</p>
            )}
          </div>
          <div className="text-right">
            <StatusBadge status={item.status} />
            <div className="text-gray-500 text-xs mt-1">Updated: {item.lastUpdate}</div>
          </div>
        </div>
      ))}
    </div>
  </Card>
);

// ======== MAIN APP ========
export default function EmergencyResponseDashboard() {
  const [cityId, setCityId] = useState("chennai");
  const [location, setLocation] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const city = DATA.find((c) => c.id === cityId);

  // Location Request
  const requestLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }
    
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({ 
          lat: pos.coords.latitude, 
          lng: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
          timestamp: new Date()
        });
      },
      (error) => {
        alert("Location access is required for better emergency assistance");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  // Refresh data
  const refreshData = () => {
    setLastUpdated(new Date());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      <Header 
        cityId={cityId}
        setCityId={setCityId}
        onRefresh={refreshData}
      />

      <AlertBanner city={city} />

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="space-y-6">
          <LocationSection 
            onLocationRequest={requestLocation}
            location={location}
          />

          <EmergencyInstructions instructions={city.disaster.instructions} />

          <ResourceOverview resources={city.resources} />

          <EmergencyContacts contacts={city.contacts} />

          <SheltersList shelters={city.shelters} />

          <HealthcareFacilities hospitals={city.hospitals} />

          <TransportStatus transport={city.transport} />
        </div>
      </main>

      <footer className="bg-gray-800 border-t border-gray-700 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <h3 className="font-semibold text-cyan-400">Emergency Response System</h3>
              <p className="text-gray-400 text-sm">National Disaster Management Authority</p>
            </div>
            
            <div className="text-center">
              <p className="text-gray-300 text-sm">
                24/7 Emergency Helpline: <strong className="text-cyan-400">1070</strong>
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Last updated: {lastUpdated.toLocaleString()}
              </p>
            </div>

            <div className="text-center md:text-right">
              <p className="text-gray-500 text-xs">
                Secure Platform • v2.0
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}