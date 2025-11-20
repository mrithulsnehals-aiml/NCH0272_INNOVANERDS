import { useState, useEffect } from "react";
import { 
  Send, MessageSquare, Calendar, TrendingUp, Heart, Brain, Sparkles, 
  Menu, X, User, Smartphone, Keyboard, Clock, MousePointer 
} from "lucide-react";

export default function App() {
  const [currentView, setCurrentView] = useState("dashboard");
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello 👋 I'm your wellness assistant. How are you feeling today?" }
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Schedule Call States
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [scheduledMessage, setScheduledMessage] = useState("");

  // Dummy mood data
  const weeklyMood = [
    { day: "Mon", score: 7, emoji: "😊" },
    { day: "Tue", score: 5, emoji: "😐" },
    { day: "Wed", score: 8, emoji: "😄" },
    { day: "Thu", score: 6, emoji: "🙂" },
    { day: "Fri", score: 9, emoji: "🤗" },
    { day: "Sat", score: 7, emoji: "😊" },
    { day: "Sun", score: 8, emoji: "😄" }
  ];

  const moodStats = {
    average: 7.1,
    trend: "+12%",
    streak: 5,
    sessions: 12
  };

  const recentActivities = [
    { type: "Meditation", duration: "15 min", time: "2 hours ago", color: "bg-purple-500" },
    { type: "Journal Entry", duration: "10 min", time: "5 hours ago", color: "bg-blue-500" },
    { type: "Breathing Exercise", duration: "8 min", time: "Yesterday", color: "bg-green-500" }
  ];

  const passiveData = [
    { label: "App Usage", value: "4.2 hrs", status: "Normal", statusColor: "text-green-600", icon: Smartphone, bgColor: "bg-blue-500" },
    { label: "Typing Speed", value: "52 WPM", status: "Steady", statusColor: "text-blue-600", icon: Keyboard, bgColor: "bg-purple-500" },
    { label: "Active Hours", value: "8:00 AM", status: "Morning Person", statusColor: "text-purple-600", icon: Clock, bgColor: "bg-pink-500" },
    { label: "Scroll Pattern", value: "Moderate", status: "Relaxed", statusColor: "text-green-600", icon: MousePointer, bgColor: "bg-green-500" }
  ];

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { sender: "user", text: input };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setIsThinking(true);
    
    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });
      const data = await res.json();
      const botMsg = { sender: "bot", text: data.reply };

      setTimeout(() => {
        setMessages((m) => [...m, botMsg]);
        setIsThinking(false);
      }, 900);
    } catch (error) {
      setMessages((m) => [...m, { sender: "bot", text: "❗ Unable to connect to server." }]);
      setIsThinking(false);
    }
  };

  return (
    <>
      <div className="flex h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 overflow-hidden">
        
        {/* SIDEBAR */}
        <div className={`${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:static w-72 h-full bg-white/80 backdrop-blur-xl border-r border-purple-100 shadow-2xl p-6 flex flex-col z-50 transition-transform duration-300`}>
          
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
                <Brain className="text-white" size={24} />
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Lumos Mind
              </h1>
            </div>
            <button onClick={() => setMobileMenuOpen(false)} className="md:hidden">
              <X size={24} />
            </button>
          </div>

          <nav className="space-y-2 flex-1">
            <button
              onClick={() => { setCurrentView("dashboard"); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                currentView === "dashboard"
                  ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                  : "hover:bg-purple-50 text-gray-700"
              }`}
            >
              <TrendingUp size={20} />
              <span className="font-medium">Dashboard</span>
            </button>

            <button
              onClick={() => { setCurrentView("chat"); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                currentView === "chat"
                  ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                  : "hover:bg-purple-50 text-gray-700"
              }`}
            >
              <MessageSquare size={20} />
              <span className="font-medium">Chat Support</span>
            </button>
          </nav>

          <div className="mt-auto pt-6 border-t border-purple-100">
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-4">
              <Sparkles className="text-purple-600 mb-2" size={24} />
              <h3 className="font-semibold text-gray-800 mb-1">Premium Features</h3>
              <p className="text-sm text-gray-600 mb-3">Unlock advanced analytics and personalized guidance</p>
              <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all">
                Upgrade Now
              </button>
            </div>
          </div>
        </div>

        {/* ================= HEADER ================= */}
        <div className="flex-1 flex flex-col overflow-hidden">
          
          <div className="bg-white/80 backdrop-blur-xl border-b border-purple-100 px-6 py-4 flex items-center justify-between shadow-sm">
            
            <div className="flex items-center gap-4">
              <button onClick={() => setMobileMenuOpen(true)} className="md:hidden">
                <Menu size={24} />
              </button>
              <h2 className="text-2xl font-bold text-gray-800">
                {currentView === "dashboard" ? "Your Wellness Journey" : "Chat Support"}
              </h2>
            </div>

            <div className="flex items-center gap-4">
              {/* Schedule Call Button */}
              <button 
                onClick={() => setShowScheduleModal(true)}
                className="hidden md:flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-5 py-2.5 rounded-xl hover:shadow-lg transition-all font-medium"
              >
                <Calendar size={18} />
                Schedule Call
              </button>

              <div className="flex items-center gap-3 bg-white border-2 border-purple-200 px-4 py-2 rounded-xl hover:border-purple-400 transition-all">
                <div className="w-xs h-xs bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center p-2">
                  <User className="text-white" size={18} />
                </div>
                <span className="font-semibold text-gray-800 hidden sm:block">
                  InnovaNerds
                </span>
              </div>
            </div>
          </div>

          {/* DASHBOARD */}
          {currentView === "dashboard" && (
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {scheduledMessage && (
                <div className="bg-green-100 border border-green-300 text-green-800 px-4 py-3 rounded-xl shadow">
                  {scheduledMessage}
                </div>
              )}

              {/* Welcome Card */}
              <div className="bg-gradient-to-br from-purple-600 via-purple-500 to-pink-600 rounded-3xl p-8 text-white shadow-2xl">
                <h2 className="text-3xl font-bold mb-2">Welcome back! 👋</h2>
                <p className="text-purple-100 text-lg">You're doing great. Let's check your progress today.</p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                
                <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-purple-100 shadow-lg hover:shadow-xl transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                      <Heart className="text-white" size={24} />
                    </div>
                    <span className="text-green-600 text-sm font-semibold">{moodStats.trend}</span>
                  </div>
                  <h3 className="text-gray-600 text-sm font-medium mb-1">Average Mood</h3>
                  <p className="text-3xl font-bold text-gray-800">{moodStats.average}/10</p>
                </div>

                <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-purple-100 shadow-lg hover:shadow-xl transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                      <TrendingUp className="text-white" size={24} />
                    </div>
                  </div>
                  <h3 className="text-gray-600 text-sm font-medium mb-1">Current Streak</h3>
                  <p className="text-3xl font-bold text-gray-800">{moodStats.streek}</p>
                </div>
                
                <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-purple-100 shadow-lg hover:shadow-xl transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                      <Brain className="text-white" size={24} />
                    </div>
                  </div>
                  <h3 className="text-gray-600 text-sm font-medium mb-1">Total Sessions</h3>
                  <p className="text-3xl font-bold text-gray-800">{moodStats.sessions}</p>
                </div>
                
                <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-purple-100 shadow-lg hover:shadow-xl transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center">
                      <Sparkles className="text-white" size={24} />
                    </div>
                  </div>
                  <h3 className="text-gray-600 text-sm font-medium mb-1">Wellness Score</h3>
                  <p className="text-3xl font-bold text-gray-800">85%</p>
                </div>

              </div>

              {/* Weekly Chart */}
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-purple-100 shadow-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Weekly Mood Tracker</h3>
                <div className="flex items-end justify-between gap-3 h-64">
                  {weeklyMood.map((day, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                      <div className="text-2xl animate-bounce" style={{ animationDelay: `${idx * 0.1}s` }}>
                        {day.emoji}
                      </div>
                      <div
                        className="w-full bg-gradient-to-t from-purple-600 to-pink-500 rounded-t-xl transition-all hover:from-purple-500 hover:to-pink-400"
                        style={{ height: `${(day.score / 10) * 100}%` }}
                      />
                      <span className="text-sm font-medium text-gray-600">{day.day}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Passive Data */}
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-purple-100 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                    <Brain className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">Passive Data Analysis</h3>
                    <p className="text-sm text-gray-600">AI-powered insights from your digital behavior</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {passiveData.map((data, idx) => {
                    const IconComponent = data.icon;
                    return (
                      <div key={idx} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100 hover:shadow-md transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`w-10 h-10 ${data.bgColor} rounded-lg flex items-center justify-center`}>
                            <IconComponent className="text-white" size={20} />
                          </div>
                          <span className="text-xs font-semibold text-gray-500 uppercase">{data.label}</span>
                        </div>
                        <p className="text-2xl font-bold text-gray-800 mb-1">{data.value}</p>
                        <p className={`text-sm font-medium ${data.statusColor}`}>{data.status}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* RECENT ACTIVITIES */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                <div className="lg:col-span-2 bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-purple-100 shadow-lg">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Activities</h3>

                  <div className="space-y-3">
                    {recentActivities.map((activity, idx) => (
                      <div key={idx} className="flex items-center gap-4 p-4 bg-purple-50 rounded-xl hover:bg-purple-100 transition-all">
                        <div className={`w-12 h-12 ${activity.color} rounded-xl`}></div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-800">{activity.type}</h4>
                          <p className="text-sm text-gray-600">{activity.duration} • {activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick CTA */}
                <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-6 text-white shadow-lg flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-2">Need Support?</h3>
                    <p className="text-purple-100 mb-6">Chat with our AI assistant for personalized guidance and support</p>
                  </div>
                  <button
                    onClick={() => setCurrentView("chat")}
                    className="w-full bg-white text-purple-600 py-3 rounded-xl font-semibold hover:shadow-xl transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare size={20} />
                    Start Chatting
                  </button>
                </div>

              </div>

            </div>
          )}

          {/* ================= CHAT VIEW ================= */}
          {currentView === "chat" && (
            <div className="flex-1 flex flex-col">
              <div className="flex-1 p-6 overflow-y-auto space-y-4">
                
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`max-w-xl px-5 py-4 rounded-2xl shadow-lg ${
                      msg.sender === "user"
                        ? "ml-auto bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                        : "mr-auto bg-white/80 backdrop-blur-xl border border-purple-100 text-gray-800"
                    }`}
                  >
                    {msg.text}
                  </div>
                ))}

                {isThinking && (
                  <div className="mr-auto bg-white/80 backdrop-blur-xl border border-purple-100 px-5 py-4 rounded-2xl shadow-lg text-gray-500 italic">
                    Assistant is typing…
                  </div>
                )}
              </div>

              {/* Input */}
              <div className="p-6 bg-white/80 backdrop-blur-xl border-t border-purple-100 flex items-center gap-3">
                <input
                  className="flex-1 px-5 py-4 border-2 border-purple-200 rounded-2xl bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none transition-all text-gray-800 placeholder-gray-400"
                  placeholder="Type your message..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                />
                <button
                  onClick={sendMessage}
                  className="p-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl hover:shadow-xl transition-all"
                >
                  <Send size={22} />
                </button>
              </div>

            </div>
          )}

        </div>
      </div>

      {/* ================= SCHEDULE CALL MODAL ================= */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-96 border border-purple-100">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Schedule a Call</h2>

            <label className="text-gray-700 text-sm font-medium">Start Time</label>
            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full mt-1 mb-4 px-4 py-2 border rounded-xl bg-gray-50 focus:ring-2 focus:ring-purple-300 focus:outline-none"
            />

            <label className="text-gray-700 text-sm font-medium">End Time</label>
            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="w-full mt-1 mb-6 px-4 py-2 border rounded-xl bg-gray-50 focus:ring-2 focus:ring-purple-300 focus:outline-none"
            />

            <div className="flex gap-3">
              <button
                onClick={() => {
                  if (!startTime || !endTime) return;
                  setScheduledMessage(`📞 Call scheduled from ${startTime} to ${endTime}`);
                  setShowScheduleModal(false);
                }}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2.5 rounded-xl font-medium hover:shadow-lg transition-all"
              >
                Confirm
              </button>

              <button
                onClick={() => setShowScheduleModal(false)}
                className="flex-1 border border-purple-300 text-purple-600 py-2.5 rounded-xl font-medium hover:bg-purple-50 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
