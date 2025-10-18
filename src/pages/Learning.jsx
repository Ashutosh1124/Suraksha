import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Flame,
  Waves,
  ChevronLeft,
  Users,
  Award,
  Map,
  BookOpen,
  AlertTriangle,
  Home,
  Play,
  Brain,
  Trophy
} from "lucide-react";

// Import the ZigzagLearning component
import ZigzagLearning from "./ZigzagLearning";

// Fancy disaster cards
const DisasterCard = ({ type, title, description, onClick, learners, progress }) => {
  const iconMap = {
    flood: <Waves className="w-10 h-10 text-cyan-400" />,
    earthquake: <Shield className="w-10 h-10 text-yellow-400" />,
    fire: <Flame className="w-10 h-10 text-red-500" />,
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="bg-gradient-to-br from-gray-800/60 to-gray-900/80 backdrop-blur-md border border-gray-700 p-6 rounded-2xl shadow-lg cursor-pointer hover:shadow-cyan-700/40 flex flex-col justify-between h-full"
      onClick={onClick}
    >
      <div className="flex items-center gap-4">
        {iconMap[type]}
        <div>
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <p className="text-sm text-gray-400 mt-1">{description}</p>
        </div>
      </div>

      {/* Progress & learners */}
      <div className="mt-6">
        <div className="h-2 bg-gray-700 rounded-full overflow-hidden mb-2">
          <div
            className={`h-full ${
              type === "fire"
                ? "bg-red-500"
                : type === "flood"
                ? "bg-cyan-400"
                : "bg-yellow-400"
            }`}
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>{progress}% Complete</span>
          <span className="flex items-center gap-1">
            <Users size={14} /> {learners} learning now
          </span>
        </div>
      </div>

      {/* Start Button */}
      <button className="mt-5 w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-semibold py-2 rounded-lg hover:opacity-90 transition-all">
        Start Learning →
      </button>
    </motion.div>
  );
};

// Navigation component
const Navigation = ({ onBack, currentView }) => {
  return (
    <div className="flex justify-between items-center mb-8">
      <div className="flex items-center gap-2">
        <div className="p-2 bg-blue-600 rounded-lg">
          <Shield className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-white">DisasterWatch</h1>
      </div>
      
      {currentView !== "main" && (
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors bg-gray-800/50 px-4 py-2 rounded-lg"
        >
          <ChevronLeft size={18} /> Back to Modules
        </button>
      )}
    </div>
  );
};

export default function Learning() {
  const [activeModule, setActiveModule] = useState(null);
  const [showZigzag, setShowZigzag] = useState(false);

  const modules = [
    {
      title: "Flood Preparedness",
      description: "Learn how to stay safe and protect your property during floods.",
      type: "flood",
      learners: 124,
      progress: 45,
    },
    {
      title: "Earthquake Preparedness",
      description: "Essential earthquake safety tips including emergency kit preparation.",
      type: "earthquake",
      learners: 98,
      progress: 60,
    },
    {
      title: "Fire Safety",
      description: "Prevent fires and learn how to respond safely in emergencies.",
      type: "fire",
      learners: 142,
      progress: 20,
    },
  ];

  const handleStartLearning = (moduleType) => {
    setShowZigzag(true);
    setActiveModule(moduleType);
  };

  if (showZigzag) {
    return <ZigzagLearning onBack={() => setShowZigzag(false)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white p-6">
      <Navigation onBack={() => {}} currentView="main" />
      
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl font-extrabold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Disaster Preparedness Learning Hub
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Build your resilience against disasters with our comprehensive learning modules. 
            Gain life-saving knowledge and skills to protect yourself and your community.
          </p>
        </motion.div>

        {/* Your progress */}
        <div className="flex items-center gap-4 mb-8 bg-gray-800/40 p-5 rounded-2xl border border-gray-700">
          <div className="p-3 bg-yellow-500/20 rounded-xl">
            <Award className="w-8 h-8 text-yellow-400" />
          </div>
          <div>
            <p className="text-lg font-semibold">Your Current Badge: Resilience Rookie</p>
            <p className="text-gray-400 text-sm mt-1">Complete modules to unlock more badges and advance your preparedness skills!</p>
          </div>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {modules.map((mod, idx) => (
            <DisasterCard
              key={idx}
              type={mod.type}
              title={mod.title}
              description={mod.description}
              learners={mod.learners}
              progress={mod.progress}
              onClick={() => handleStartLearning(mod.type)}
            />
          ))}
        </div>

       

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          <div className="bg-gray-800/40 p-5 rounded-2xl border border-gray-700 text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-2">364</div>
            <div className="text-gray-400">Active Learners</div>
          </div>
          <div className="bg-gray-800/40 p-5 rounded-2xl border border-gray-700 text-center">
            <div className="text-3xl font-bold text-yellow-400 mb-2">77%</div>
            <div className="text-gray-400">Average Completion</div>
          </div>
          <div className="bg-gray-800/40 p-5 rounded-2xl border border-gray-700 text-center">
            <div className="text-3xl font-bold text-red-400 mb-2">7</div>
            <div className="text-gray-400">Completed Levels</div>
          </div>
        </div>
      </div>
    </div>
  );
}