import React, { useState, useEffect, useRef } from "react";
import {
  Award,
  Clock,
  CheckCircle,
  XCircle,
  Zap,
  TrendingUp,
  Target,
  Filter,
  Download,
  Play,
  X,
  Volume2,
  VolumeX,
  Maximize2,
  RotateCcw,
  Calendar
} from "lucide-react";

// Import videos from assets
import earthquakeVideo from "../assets/video6.mp4";
import cyberVideo from "../assets/video1.mp4";
import floodVideo from "../assets/video2.mp4";

// Helper functions
const getTypeColor = (type) => {
  if (!type) return "bg-gray-500/20 text-gray-400 border-gray-500/30";
  switch (type.toLowerCase()) {
    case "earthquake":
      return "bg-amber-500/20 text-amber-400 border-amber-500/30";
    case "fire":
      return "bg-red-500/20 text-red-400 border-red-500/30";
    case "flood":
      return "bg-blue-500/20 text-blue-400 border-blue-500/30";
    case "medical":
      return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
    case "cyber":
      return "bg-purple-500/20 text-purple-400 border-purple-500/30";
    case "infrastructure":
      return "bg-cyan-500/20 text-cyan-400 border-cyan-500/30";
    case "multi-hazard":
      return "bg-indigo-500/20 text-indigo-400 border-indigo-500/30";
    default:
      return "bg-gray-500/20 text-gray-400 border-gray-500/30";
  }
};

const getPriorityColor = (priority) => {
  switch (priority) {
    case "high":
      return "bg-red-500/20 text-red-400 border-red-500/30";
    case "medium":
      return "bg-amber-500/20 text-amber-400 border-amber-500/30";
    case "low":
      return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
    default:
      return "bg-gray-500/20 text-gray-400 border-gray-500/30";
  }
};

// Interactive Video Component with Quizzes - IMPROVED VERSION
const InteractiveDrillVideo = ({ drill, onClose, onComplete }) => {
  const videoRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [completedQuizzes, setCompletedQuizzes] = useState(new Set());
  const [userAnswers, setUserAnswers] = useState({});
  const [showFeedback, setShowFeedback] = useState(false);
  const [quizTriggered, setQuizTriggered] = useState(false);

  // Get appropriate video source based on drill type
  const getVideoSource = (drillType) => {
    switch (drillType?.toLowerCase()) {
      case "earthquake":
        return earthquakeVideo;
      case "cyber":
        return cyberVideo;
      case "flood":
        return floodVideo;
      default:
        return earthquakeVideo; // fallback
    }
  };

  // Quiz configuration with proper timing - SINGLE QUESTION PER QUIZ
  const getQuizConfig = (drillType) => {
    const baseQuizzes = [
      {
        time: 8, // 8 seconds pe first quiz
        questions: [
          {
            id: "q1",
            question: "What is the first step in emergency response?",
            options: [
              "Panic and run immediately",
              "Assess the situation calmly", 
              "Call everyone you know",
              "Start recording video"
            ],
            correctIndex: 1,
            explanation: "Always assess the situation calmly before taking any action."
          }
        ]
      },
      {
        time: 20, // 20 seconds pe second quiz
        questions: [
          {
            id: "q2",
            question: "Should you help others before ensuring your own safety?",
            options: [
              "Yes, always help others first",
              "No, ensure your safety first",
              "Only if they are family members",
              "Wait for professional help"
            ],
            correctIndex: 1,
            explanation: "Your safety comes first - you can't help others if you're in danger."
          }
        ]
      },
      {
        time: 35, // 35 seconds pe third quiz
        questions: [
          {
            id: "q3",
            question: "Is it important to follow established protocols?",
            options: [
              "No, improvise as needed",
              "Yes, always follow protocols",
              "Only in major emergencies",
              "Protocols are just guidelines"
            ],
            correctIndex: 1,
            explanation: "Protocols are designed based on proven safety procedures."
          }
        ]
      }
    ];

    return {
      videoSrc: getVideoSource(drillType),
      allowNativeControls: false,
      quizzes: baseQuizzes
    };
  };

  const quizConfig = getQuizConfig(drill.type);
  const currentQuestion = activeQuiz?.questions[0]; // Single question per quiz

  // Handle video time updates and quiz triggers
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      const time = video.currentTime;
      setCurrentTime(time);
      
      if (duration > 0) {
        setVideoProgress((time / duration) * 100);
      }

      // Check for quiz triggers - ONLY if no active quiz
      if (!activeQuiz && !quizTriggered) {
        const nextQuiz = quizConfig.quizzes.find(quiz => 
          !completedQuizzes.has(quiz.time) && 
          Math.abs(time - quiz.time) <= 0.8 // Tight window
        );
        
        if (nextQuiz) {
          setQuizTriggered(true);
          video.pause();
          setIsPlaying(false);
          setActiveQuiz(nextQuiz);
          setUserAnswers({});
          setShowFeedback(false);
        }
      }
    };

    const handleLoadedMetadata = () => {
      setDuration(video.duration);
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };
  }, [currentTime, activeQuiz, completedQuizzes, quizConfig.quizzes, duration, quizTriggered]);

  // Handle quiz completion
  useEffect(() => {
    if (activeQuiz && showFeedback) {
      const timer = setTimeout(() => {
        setCompletedQuizzes(prev => new Set([...prev, activeQuiz.time]));
        setActiveQuiz(null);
        setShowFeedback(false);
        setQuizTriggered(false);
        
        if (videoRef.current) {
          videoRef.current.play();
          setIsPlaying(true);
        }

        // Check if all quizzes are completed
        if (completedQuizzes.size + 1 === quizConfig.quizzes.length) {
          onComplete?.();
        }
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [activeQuiz, showFeedback, completedQuizzes.size, quizConfig.quizzes.length, onComplete]);

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleProgressChange = (e) => {
    const newProgress = parseInt(e.target.value);
    setVideoProgress(newProgress);
    if (videoRef.current && duration) {
      const newTime = (newProgress / 100) * duration;
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleAnswerSelect = (questionId, answerIndex) => {
    if (userAnswers[questionId] === undefined) {
      setUserAnswers(prev => ({
        ...prev,
        [questionId]: answerIndex
      }));
      setShowFeedback(true);
    }
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const isQuestionCorrect = (question) => {
    return userAnswers[question.id] === question.correctIndex;
  };

  const handleMarkCompleted = () => {
    onComplete?.();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-slate-800 rounded-xl max-w-4xl w-full overflow-hidden shadow-2xl border border-slate-700">
        <div className="flex justify-between items-center p-4 border-b border-slate-700">
          <div>
            <h3 className="text-lg font-semibold text-white">{drill.name}</h3>
            <p className="text-sm text-slate-400">{drill.description}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-700 transition-colors text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player with Quiz Overlay */}
        <div className="relative bg-black">
          <div className="aspect-video">
            <video
              ref={videoRef}
              src={quizConfig.videoSrc}
              className="w-full h-full"
              autoPlay={isPlaying}
              muted={isMuted}
              controls={false}
            />
          </div>

          {/* IMPROVED Quiz Overlay - SMALL AND BEAUTIFUL */}
          {activeQuiz && (
            <div className="absolute inset-0 bg-black/90 flex items-center justify-center p-4">
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 max-w-md w-full border-2 border-blue-500/30 shadow-2xl">
                {/* Quiz Header */}
                <div className="text-center mb-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-xl font-bold text-white">?</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">
                    Quick Check
                  </h3>
                  <div className="text-xs text-blue-300">
                    Question {completedQuizzes.size + 1}/{quizConfig.quizzes.length}
                  </div>
                </div>
                
                {/* Current Question */}
                <div className="bg-slate-700/50 rounded-lg p-4 mb-4 border border-slate-600">
                  <h4 className="text-sm font-semibold text-white mb-3 text-center leading-relaxed">
                    {currentQuestion?.question}
                  </h4>
                  
                  <div className="space-y-2">
                    {currentQuestion?.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleAnswerSelect(currentQuestion.id, index)}
                        disabled={userAnswers[currentQuestion.id] !== undefined}
                        className={`w-full text-left p-3 rounded-lg border text-sm transition-all ${
                          userAnswers[currentQuestion.id] === index
                            ? index === currentQuestion.correctIndex
                              ? 'bg-green-500/20 border-green-500 text-green-100'
                              : 'bg-red-500/20 border-red-500 text-red-100'
                            : 'bg-slate-600/50 border-slate-500 text-white hover:bg-slate-600 hover:border-slate-400'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{option}</span>
                          {userAnswers[currentQuestion.id] === index && (
                            <span className="text-sm">
                              {index === currentQuestion.correctIndex ? '✅' : '❌'}
                            </span>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Feedback */}
                {showFeedback && (
                  <div className={`p-3 rounded-lg text-center text-sm border-2 ${
                    isQuestionCorrect(currentQuestion) 
                      ? 'bg-green-500/10 border-green-500/50 text-green-300' 
                      : 'bg-red-500/10 border-red-500/50 text-red-300'
                  }`}>
                    <div className="flex items-center justify-center gap-2 mb-1">
                      {isQuestionCorrect(currentQuestion) ? '🎉 Correct!' : '💡 Good try!'}
                    </div>
                    <p className="text-xs opacity-90 mb-1">{currentQuestion?.explanation}</p>
                    <div className="text-xs text-blue-300 animate-pulse">
                      Continuing in 2 seconds...
                    </div>
                  </div>
                )}

                {/* Progress */}
                <div className="flex justify-between items-center text-slate-400 text-xs mt-3">
                  <span>Progress</span>
                  <span>{completedQuizzes.size + 1}/{quizConfig.quizzes.length}</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-1.5 mt-1">
                  <div 
                    className="bg-blue-500 h-1.5 rounded-full transition-all duration-500"
                    style={{ width: `${((completedQuizzes.size + 1) / quizConfig.quizzes.length) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          )}

          {/* Custom Video Controls */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <div className="flex items-center mb-3">
              <span className="text-xs text-white mr-2 min-w-12">{formatTime(currentTime)}</span>
              <input
                type="range"
                min="0"
                max="100"
                value={videoProgress}
                onChange={handleProgressChange}
                className="flex-1 h-1 bg-slate-600 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
              />
              <span className="text-xs text-white ml-2 min-w-12">{formatTime(duration)}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button 
                  onClick={togglePlayPause} 
                  className="p-2 rounded-full hover:bg-white/20 transition-colors"
                >
                  {isPlaying ? (
                    <div className="w-5 h-5 flex items-center justify-center">
                      <div className="w-1 h-3 bg-white mx-0.5"></div>
                      <div className="w-1 h-3 bg-white mx-0.5"></div>
                    </div>
                  ) : (
                    <Play className="w-5 h-5 text-white" fill="white" />
                  )}
                </button>

                <button 
                  onClick={toggleMute} 
                  className="p-2 rounded-full hover:bg-white/20 transition-colors"
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-white" /> : <Volume2 className="w-4 h-4 text-white" />}
                </button>

                <div className="text-sm text-white flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-xs">{completedQuizzes.size}/{quizConfig.quizzes.length} quizzes</span>
                  </div>
                  <span>•</span>
                  <span className="text-xs">{Math.round(videoProgress)}% Complete</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button 
                  onClick={() => {
                    if (videoRef.current) {
                      videoRef.current.currentTime = 0;
                      setCurrentTime(0);
                      setVideoProgress(0);
                    }
                  }}
                  className="p-2 rounded-full hover:bg-white/20 transition-colors"
                >
                  <RotateCcw className="w-4 h-4 text-white" />
                </button>
                <button className="p-2 rounded-full hover:bg-white/20 transition-colors">
                  <Maximize2 className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Video Info and Actions */}
        <div className="p-4 border-t border-slate-700">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <Clock className="w-4 h-4 text-blue-400" />
                <span>{drill.estimatedTime}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <Target className="w-4 h-4 text-amber-400" />
                <span>{drill.difficulty}</span>
              </div>
              <div className={`text-xs px-2 py-1 rounded-full border ${getTypeColor(drill.type)}`}>
                {drill.type}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 border border-slate-600 text-slate-300 hover:bg-slate-700 rounded-lg transition-colors"
              >
                Close
              </button>
              <button
                onClick={handleMarkCompleted}
                className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                Mark as Completed
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Dashboard Component - EXACTLY AS BEFORE
export default function Dashboard() {
  const [drillFilter, setDrillFilter] = useState("all");
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [currentDrill, setCurrentDrill] = useState(null);

  // Dummy student data
  const student = {
    name: "Arshad Pandey",
    level: "Intermediate",
    photo:
      "https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D",
    badges: ["Fast Evacuator", "Best Decision Maker", "Quick Responder"],
    report: {
      drills: 12,
      passed: 10,
      failed: 2,
      avgTime: "2m 15s",
      rank: "Top 15%",
    },
    progress: 75,
  };

  // Drill data with video URLs - UPDATED WITH IMPORTED VIDEOS
  const drillData = {
    assigned: [
      {
        id: 1,
        name: "Earthquake Response Simulation",
        type: "Earthquake",
        difficulty: "Intermediate",
        estimatedTime: "15m",
        dueDate: "2023-06-28",
        status: "pending",
        priority: "high",
        description: "Simulate response to a 7.0 magnitude earthquake with multiple aftershocks",
        videoUrl: earthquakeVideo, // USING IMPORTED VIDEO
        thumbnail:
          "https://images.unsplash.com/photo-1506252374453-ef5237291d5a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZWFydGhxdWFrZXxlbnwwfHwwfHx8MA%3D%3D",
      },
      {
        id: 2,
        name: "Cyber Attack Response",
        type: "Cyber",
        difficulty: "Advanced",
        estimatedTime: "25m",
        dueDate: "2023-07-05",
        status: "pending",
        priority: "medium",
        description: "Respond to a simulated ransomware attack on critical infrastructure",
        videoUrl: cyberVideo, // USING IMPORTED VIDEO
        thumbnail:
          "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y3liZXIlMjBzZWN1cml0eXxlbnwwfHwwfHx8MA%3D%3D",
      },
      {
        id: 3,
        name: "Flood Evacuation Procedure",
        type: "Flood",
        difficulty: "Beginner",
        estimatedTime: "10m",
        dueDate: "2023-06-30",
        status: "pending",
        priority: "low",
        description: "Practice evacuation procedures during a flash flood scenario",
        videoUrl: floodVideo, // USING IMPORTED VIDEO
        thumbnail:
          "https://images.unsplash.com/photo-1591862749863-110d5a24b2cb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Zmxvb2R8ZW58MHx8MHx8fDA%3D",
      },
    ],
    upcoming: [
      {
        id: 4,
        name: "Fire Safety Training",
        type: "Fire",
        date: "2023-07-02",
        time: "14:00",
        participants: 24,
        location: "Training Center - Sector 7",
      },
      {
        id: 5,
        name: "First Aid Certification",
        type: "Medical",
        date: "2023-07-10",
        time: "10:30",
        participants: 16,
        location: "MedCenter - Sector 12",
      },
      {
        id: 6,
        name: "Advanced Emergency Response",
        type: "Multi-Hazard",
        date: "2023-07-15",
        time: "09:00",
        participants: 12,
        location: "Command Center - Sector 1",
      },
    ],
    past: [
      {
        id: 7,
        name: "Flood Evacuation",
        type: "Flood",
        date: "2023-06-15",
        result: "passed",
        time: "2m 15s",
        score: 92,
        details: "Executed proper evacuation procedures with 95% accuracy in designated time.",
      },
      {
        id: 8,
        name: "Fire Safety",
        type: "Fire",
        date: "2023-06-10",
        result: "failed",
        time: "—",
        score: 65,
        details: "Failed to identify all emergency exits in the simulation. Needs improvement in situational awareness.",
      },
      {
        id: 9,
        name: "First Aid Training",
        type: "Medical",
        date: "2023-06-05",
        result: "passed",
        time: "3m 10s",
        score: 88,
        details: "Properly administered CPR and first aid procedures with minor timing issues.",
      },
    ],
  };

  // Mock function to get location
  const fetchLocation = () => {
    setLoading(true);
    setTimeout(() => {
      setLocation({
        lat: 28.61,
        lng: 77.23,
      });
      setLoading(false);
    }, 1500);
  };

  useEffect(() => {
    fetchLocation();
  }, []);

  const handleStartDrill = (drill) => {
    setCurrentDrill(drill);
    setShowVideo(true);
  };

  const handleCloseVideo = () => {
    setShowVideo(false);
    setCurrentDrill(null);
  };

  const handleDrillComplete = () => {
    alert(`Congratulations! You completed "${currentDrill?.name}"`);
    // Here you would typically update the backend
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-gray-100">
      {/* Interactive Video Player */}
      {showVideo && currentDrill && (
        <InteractiveDrillVideo
          drill={currentDrill}
          onClose={handleCloseVideo}
          onComplete={handleDrillComplete}
        />
      )}

      <main className="max-w-7xl mx-auto p-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {student.name.split(" ")[0]}!</h1>
          <p className="text-slate-400">Here's your training overview and upcoming drills</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 hover:border-blue-500/50 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <Zap className="w-5 h-5 text-blue-400" />
              </div>
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold text-white">{student.report.drills}</div>
            <div className="text-sm text-slate-400">Total Drills</div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 hover:border-emerald-500/50 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-emerald-500/20 rounded-lg">
                <CheckCircle className="w-5 h-5 text-emerald-400" />
              </div>
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold text-white">{student.report.passed}</div>
            <div className="text-sm text-slate-400">Passed Drills</div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 hover:border-red-500/50 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-red-500/20 rounded-lg">
                <XCircle className="w-5 h-5 text-red-400" />
              </div>
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold text-white">{student.report.failed}</div>
            <div className="text-sm text-slate-400">Failed Drills</div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 hover:border-cyan-500/50 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-cyan-500/20 rounded-lg">
                <Award className="w-5 h-5 text-cyan-400" />
              </div>
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold text-white">{student.report.rank}</div>
            <div className="text-sm text-slate-400">Global Rank</div>
          </div>
        </div>

        {/* Progress Section */}
        <div className="bg-gradient-to-r from-blue-900/30 to-indigo-900/30 border border-blue-500/30 rounded-xl p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Training Progress</h2>
            <span className="text-blue-400 font-medium">{student.progress}% Complete</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-3 mb-3">
            <div
              className="bg-gradient-to-r from-blue-500 to-cyan-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${student.progress}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-slate-400">
            <span>Beginner</span>
            <span>Intermediate</span>
            <span>Advanced</span>
            <span>Expert</span>
          </div>
        </div>

        {/* Drills Header */}
        <div className="flex items-center gap-2 mb-6">
          <Zap className="w-5 h-5 text-blue-400" />
          <h2 className="text-lg font-semibold">Drills</h2>
        </div>

        {/* Drills Section */}
        <div className="space-y-8">
          {/* Filter Bar */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-800/30 border border-slate-700 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <Filter className="w-5 h-5 text-blue-400" />
              <span className="text-sm font-medium">Filter by:</span>
              <div className="flex flex-wrap gap-2">
                {["all", "assigned", "upcoming", "past"].map((filter) => (
                  <button
                    key={filter}
                    className={`px-3 py-1 rounded-full text-xs transition-all ${drillFilter === filter ? "bg-blue-500 text-white" : "bg-slate-700 text-slate-400 hover:bg-slate-600"}`}
                    onClick={() => setDrillFilter(filter)}
                  >
                    {filter.charAt(0).toUpperCase() + filter.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div className="text-xs text-slate-500 bg-slate-800/50 px-3 py-1 rounded-full">
              {drillData.assigned.length} ASSIGNED • {drillData.upcoming.length} UPCOMING • {drillData.past.length} COMPLETED
            </div>
          </div>

          {/* Assigned Drills */}
          {(drillFilter === "all" || drillFilter === "assigned") && (
            <div className="bg-slate-800/30 border border-slate-700 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 text-blue-300">
                  <Target className="w-5 h-5" />
                  ASSIGNED DRILLS
                  <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full">{drillData.assigned.length}</span>
                </h3>
                <button className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
                  <Download className="w-3 h-3" />
                  Export
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {drillData.assigned.map((drill) => (
                  <div key={drill.id} className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 hover:border-blue-500/50 transition-all duration-300 group">
                    <div className="flex justify-between items-start mb-3">
                      <span className={`text-xs px-2 py-1 rounded-full border ${getTypeColor(drill.type)}`}>{drill.type}</span>
                      <span className={`text-xs px-2 py-1 rounded-full border ${getPriorityColor(drill.priority)}`}>{drill.priority.toUpperCase()}</span>
                    </div>
                    <h4 className="font-semibold text-slate-100 mb-2 group-hover:text-blue-300 transition-colors">{drill.name}</h4>
                    <p className="text-xs text-slate-400 mb-4 line-clamp-2">{drill.description}</p>
                    <div className="flex justify-between text-xs text-slate-400 mb-4">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {drill.estimatedTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(drill.dueDate).toLocaleDateString()}
                      </span>
                    </div>
                    <button
                      onClick={() => handleStartDrill(drill)}
                      className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-2 rounded-lg text-sm transition-all duration-300 group-hover:shadow-lg group-hover:shadow-blue-500/20"
                    >
                      <Play size={16} />
                      Start Drill
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Upcoming Drills */}
          {(drillFilter === "all" || drillFilter === "upcoming") && (
            <div className="bg-slate-800/30 border border-slate-700 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 text-amber-300">
                  <Calendar className="w-5 h-5" />
                  SCHEDULED DRILLS
                  <span className="text-xs bg-amber-500/20 text-amber-300 px-2 py-1 rounded-full">{drillData.upcoming.length}</span>
                </h3>
                <button className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
                  <Download className="w-3 h-3" />
                  Export
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-slate-400 border-b border-slate-700">
                      <th className="pb-3 font-medium">DRILL</th>
                      <th className="pb-3 font-medium">TYPE</th>
                      <th className="pb-3 font-medium">DATE & TIME</th>
                      <th className="pb-3 font-medium">LOCATION</th>
                      <th className="pb-3 font-medium">PARTICIPANTS</th>
                      <th className="pb-3 font-medium">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {drillData.upcoming.map((drill) => (
                      <tr key={drill.id} className="border-b border-slate-700 hover:bg-slate-800/50 last:border-0 group">
                        <td className="py-4 font-medium">{drill.name}</td>
                        <td className="py-4">
                          <span className={`text-xs px-2 py-1 rounded-full border ${getTypeColor(drill.type)}`}>{drill.type}</span>
                        </td>
                        <td className="py-4">
                          <div className="font-medium">{new Date(drill.date).toLocaleDateString()}</div>
                          <div className="text-xs text-slate-400">{drill.time}</div>
                        </td>
                        <td className="py-4 text-sm text-slate-300">{drill.location}</td>
                        <td className="py-4">
                          <div className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full inline-block">
                            {drill.participants} Operators
                          </div>
                        </td>
                        <td className="py-4">
                          <button className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-200 px-3 py-1 rounded transition-all duration-300 group-hover:bg-blue-500/20 group-hover:text-blue-300">
                            Add to Calendar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Past Drills */}
          {(drillFilter === "all" || drillFilter === "past") && (
            <div className="bg-slate-800/30 border border-slate-700 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 text-emerald-300">
                  <TrendingUp className="w-5 h-5" />
                  DRILL HISTORY
                  <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-1 rounded-full">{drillData.past.length}</span>
                </h3>
                <button className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
                  <Download className="w-3 h-3" />
                  Export
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {drillData.past.map((drill) => (
                  <div key={drill.id} className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 group hover:border-emerald-500/50 transition-all duration-300">
                    <div className="flex justify-between items-start mb-3">
                      <span className={`text-xs px-2 py-1 rounded-full border ${getTypeColor(drill.type)}`}>{drill.type}</span>
                      <span className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full border ${drill.result === "passed" ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" : "bg-red-500/20 text-red-300 border-red-500/30"}`}>
                        {drill.result === "passed" ? <CheckCircle size={12} /> : <XCircle size={12} />}
                        {drill.result.toUpperCase()}
                      </span>
                    </div>
                    <h4 className="font-semibold text-slate-100 mb-2 group-hover:text-emerald-300 transition-colors">{drill.name}</h4>
                    <div className="flex justify-between text-sm text-slate-400 mb-4">
                      <span>DATE: {new Date(drill.date).toLocaleDateString()}</span>
                      <span>TIME: {drill.time}</span>
                    </div>
                    <div className="bg-slate-800 rounded-lg p-3 mb-3">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-slate-400">PERFORMANCE SCORE</span>
                        <span className={`text-sm font-bold ${drill.score >= 80 ? "text-emerald-400" : drill.score >= 60 ? "text-amber-400" : "text-red-400"}`}>
                          {drill.score}%
                        </span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${drill.score >= 80 ? "bg-gradient-to-r from-emerald-500 to-green-500" : drill.score >= 60 ? "bg-gradient-to-r from-amber-500 to-orange-500" : "bg-gradient-to-r from-red-500 to-pink-500"}`}
                          style={{ width: `${drill.score}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="text-xs text-slate-400 mb-3 line-clamp-2">{drill.details}</div>
                    <button className="w-full text-xs bg-slate-700 hover:bg-slate-600 text-slate-200 py-2 rounded transition-all duration-300 group-hover:bg-emerald-500/20 group-hover:text-emerald-300">
                      View Detailed Report
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}