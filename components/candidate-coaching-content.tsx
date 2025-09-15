"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Brain, Users, Target, Zap, TrendingUp, CheckCircle, BarChart3, Award, Play, X } from "lucide-react"

interface CandidateCoachingContentProps {
  title: string
  onClose: () => void
}

export function CandidateCoachingContent({ title, onClose }: CandidateCoachingContentProps) {
  const [demoScore, setDemoScore] = useState(67)
  const [aiSpeaking, setAiSpeaking] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setAiSpeaking((prev) => !prev)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const onGetStarted = () => {
    console.log("Starting practice session...")
  }

  const openModalWithPrevious = (type: string, phase: string) => {
    console.log(`Opening modal: ${type} for ${phase}`)
  }

  return (
    <div className="w-full max-w-7xl mx-auto bg-white">
      <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-2xl flex-shrink-0">
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        <button
          onClick={onClose}
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="p-6 max-h-[80vh] overflow-y-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6 lg:gap-8">
          {/* Left Column - AI Coach & Score (Narrower) */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {/* AI Coach Card - Enhanced with Video */}
            <Card className="p-4 sm:p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 to-pink-400 animate-pulse"></div>

              <div className="space-y-4 sm:space-y-6">
                {/* Video Interview Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-white rounded-full animate-pulse"></div>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 text-base sm:text-lg">AI Video Interview</h3>
                      <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                        <Badge className="bg-red-500 text-white text-xs px-2 py-1 animate-pulse">🔴 LIVE</Badge>
                        <span>Session 12:34</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs sm:text-sm text-gray-600">Quality: HD</div>
                    <div className="text-xs text-green-600 font-medium">Connection: Stable</div>
                  </div>
                </div>

                {/* Enhanced Video Interface */}
                <div className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 relative overflow-hidden shadow-lg border-2 border-gray-200">
                  <div className="space-y-3 sm:space-y-4">
                    {/* Interview Question Display */}
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-blue-200">
                      <div className="flex items-center gap-2 sm:gap-3 mb-2">
                        <div className="w-5 h-5 sm:w-6 sm:h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          1
                        </div>
                        <span className="text-xs sm:text-sm font-medium text-gray-600">Question 1 of 10</span>
                        <div
                          className={`w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center ${aiSpeaking ? "animate-pulse" : ""}`}
                        >
                          <Brain className="w-2 h-2 sm:w-3 sm:h-3 text-white" />
                        </div>
                        <span className="text-xs text-gray-600">
                          {aiSpeaking ? "AI Speaking..." : "AI Listening..."}
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-800 font-medium">
                        "Tell me about a challenging project you worked on and how you overcame obstacles."
                      </p>
                    </div>

                    {/* Video Layout - Full Width Candidate */}
                    <div className="w-full">
                      <div className="relative">
                        <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg sm:rounded-xl overflow-hidden border-2 border-blue-300 shadow-sm">
                          <div className="relative w-full h-full flex items-center justify-center">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                              <span className="text-white text-2xl sm:text-3xl">👤</span>
                            </div>

                            <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 flex items-center gap-2 bg-white/90 rounded-full px-3 sm:px-4 py-1 sm:py-2">
                              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full animate-pulse"></div>
                              <span className="text-xs sm:text-sm font-medium text-gray-700">Speaking</span>
                            </div>

                            <div className="absolute bottom-2 sm:bottom-4 right-2 sm:right-4 flex items-end gap-1">
                              {[...Array(6)].map((_, i) => (
                                <div
                                  key={i}
                                  className="w-1 sm:w-2 bg-blue-500 rounded-full animate-pulse"
                                  style={{
                                    height: `${Math.random() * 12 + 6}px`,
                                    animationDelay: `${i * 0.1}s`,
                                  }}
                                ></div>
                              ))}
                            </div>

                            <div className="absolute top-2 sm:top-4 right-2 sm:right-4 bg-black/20 text-white text-xs px-2 py-1 rounded">
                              HD 1080p
                            </div>
                          </div>
                        </div>
                        <div className="text-center mt-2 sm:mt-3">
                          <span className="text-xs sm:text-sm font-medium text-gray-600 bg-blue-100 px-3 sm:px-4 py-1 sm:py-2 rounded-full">
                            You - Interview Candidate
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Live Response Analysis */}
                    <div className="bg-gray-50 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-gray-200">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-xs sm:text-sm font-medium text-gray-700">Live Analysis</span>
                      </div>
                      <div className="grid grid-cols-3 gap-3 sm:gap-4 text-center">
                        <div>
                          <div className="text-sm sm:text-lg font-bold text-green-600">Good</div>
                          <div className="text-xs text-gray-600">Confidence</div>
                        </div>
                        <div>
                          <div className="text-sm sm:text-lg font-bold text-blue-600">Clear</div>
                          <div className="text-xs text-gray-600">Speech</div>
                        </div>
                        <div>
                          <div className="text-sm sm:text-lg font-bold text-yellow-600">Improving</div>
                          <div className="text-xs text-gray-600">Eye Contact</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Enhanced AI Feedback Panel */}
                <div className="bg-white/90 rounded-lg sm:rounded-xl p-4 sm:p-5 shadow-lg border-2 border-purple-200/50 backdrop-blur-sm">
                  <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                      <Brain className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                        <span className="font-bold text-gray-800 text-sm sm:text-base">Real-Time AI Analysis</span>
                        <Badge
                          className={`text-xs px-2 py-1 animate-pulse ${aiSpeaking ? "bg-green-500 text-white" : "bg-blue-500 text-white"}`}
                        >
                          {aiSpeaking ? "🎤 Analyzing Speech" : "💭 Processing Response"}
                        </Badge>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">Advanced behavioral & technical assessment</div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-3 sm:p-4 mb-3 sm:mb-4 border-l-4 border-purple-400">
                    <p className="text-gray-700 leading-relaxed font-medium text-xs sm:text-sm">
                      {aiSpeaking
                        ? "Excellent technical depth in your explanation! I'm detecting strong confidence levels and clear articulation. Consider adding specific metrics to strengthen your impact story..."
                        : "Great improvement in your STAR method structure. Your body language shows increased confidence. Let's work on maintaining eye contact and reducing filler words for maximum impact."}
                    </p>
                  </div>

                  {/* Real-time Metrics Grid */}
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    <div className="space-y-1 sm:space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-600 flex items-center gap-1">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          Confidence
                        </span>
                        <span className="font-bold text-green-600">85% ↗️</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-600 flex items-center gap-1">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          Clarity
                        </span>
                        <span className="font-bold text-blue-600">92%</span>
                      </div>
                    </div>
                    <div className="space-y-1 sm:space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-600 flex items-center gap-1">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                          Eye Contact
                        </span>
                        <span className="font-bold text-yellow-600">Improving</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-600 flex items-center gap-1">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          Technical Depth
                        </span>
                        <span className="font-bold text-purple-600">Strong</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Overall Score Card - Enhanced */}
            <Card className="p-4 sm:p-6 lg:p-8 text-center bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 sm:w-20 sm:h-20 bg-blue-200/30 rounded-full blur-xl animate-pulse"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 sm:w-16 sm:h-16 bg-purple-200/30 rounded-full blur-xl animate-pulse delay-1000"></div>

              <div className="relative z-10">
                <div className="mb-4 sm:mb-6">
                  <div className="relative inline-block mb-3 sm:mb-4">
                    <svg className="w-24 h-24 sm:w-32 sm:h-32 transform -rotate-90" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                      <circle
                        cx="60"
                        cy="60"
                        r="50"
                        fill="none"
                        stroke="url(#gradient2)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={`${demoScore * 3.14} 314`}
                        className="transition-all duration-1000 ease-out"
                      />
                      <defs>
                        <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#3b82f6" />
                          <stop offset="100%" stopColor="#8b5cf6" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-3xl sm:text-4xl font-bold text-blue-600">{demoScore}%</div>
                        <div className="text-xs text-gray-500 font-medium">OVERALL</div>
                      </div>
                    </div>
                  </div>

                  <div className="text-base sm:text-lg font-semibold text-gray-700 mb-2">Current Session Score</div>
                  <div className="flex items-center justify-center gap-2 text-gray-600 mb-3 sm:mb-4">
                    <Target className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="font-medium text-sm sm:text-base">
                      Goal: 80%+ ({Math.max(0, 80 - demoScore)} points to go)
                    </span>
                  </div>
                </div>

                <div className="mb-4 sm:mb-6">
                  <Badge
                    className={`text-sm sm:text-lg px-4 sm:px-6 py-2 sm:py-3 font-bold ${
                      demoScore >= 80
                        ? "bg-green-500 text-white shadow-green-200"
                        : demoScore >= 60
                          ? "bg-yellow-500 text-white shadow-yellow-200"
                          : "bg-red-500 text-white shadow-red-200"
                    } shadow-lg`}
                  >
                    {demoScore >= 80
                      ? "🎉 Ready for Job Applications!"
                      : demoScore >= 60
                        ? "📈 Good Progress - Keep Practicing"
                        : "🎯 Needs Improvement - Focus Areas Below"}
                  </Badge>
                </div>

                {/* Action Items for Next Round */}
                <div className="bg-white/80 rounded-lg sm:rounded-xl p-4 sm:p-6 mb-4 sm:mb-6 border border-blue-200 shadow-sm">
                  <h4 className="text-base sm:text-lg font-bold text-gray-800 mb-3 sm:mb-4 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                    Next Round Action Items
                  </h4>
                  <div className="grid grid-cols-1 gap-2 sm:gap-3 text-left">
                    <div className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-red-50 rounded-lg border border-red-200">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                      <div>
                        <div className="font-semibold text-red-700 text-xs sm:text-sm">Priority: Technical Depth</div>
                        <div className="text-gray-700 text-xs sm:text-sm">
                          Practice explaining system design with specific examples
                        </div>
                        <button
                          onClick={() => openModalWithPrevious("examples-technical", "phase1")}
                          className="text-blue-600 hover:text-blue-800 text-xs font-medium mt-1 underline"
                        >
                          View Examples →
                        </button>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                      <div>
                        <div className="font-semibold text-yellow-700 text-xs sm:text-sm">Improve: Eye Contact</div>
                        <div className="text-gray-700 text-xs sm:text-sm">
                          Maintain 70%+ eye contact during responses
                        </div>
                        <button
                          onClick={() => openModalWithPrevious("examples-eyecontact", "phase1")}
                          className="text-blue-600 hover:text-blue-800 text-xs font-medium mt-1 underline"
                        >
                          View Tips →
                        </button>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                      <div>
                        <div className="font-semibold text-green-700 text-xs sm:text-sm">Strength: Communication</div>
                        <div className="text-gray-700 text-xs sm:text-sm">
                          Continue using STAR method for behavioral questions
                        </div>
                        <button
                          onClick={() => openModalWithPrevious("examples-star", "phase1")}
                          className="text-blue-600 hover:text-blue-800 text-xs font-medium mt-1 underline"
                        >
                          See STAR Examples →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Session Stats */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4 text-xs sm:text-sm">
                  <div className="bg-white/70 p-2 sm:p-3 rounded-lg sm:rounded-xl">
                    <div className="font-bold text-blue-600">Sessions</div>
                    <div className="text-gray-700">3 completed</div>
                  </div>
                  <div className="bg-white/70 p-2 sm:p-3 rounded-lg sm:rounded-xl">
                    <div className="font-bold text-green-600">Improvement</div>
                    <div className="text-gray-700">+15 points</div>
                  </div>
                  <div className="bg-white/70 p-2 sm:p-3 rounded-lg sm:rounded-xl">
                    <div className="font-bold text-purple-600">Time Spent</div>
                    <div className="text-gray-700">1.2 hours</div>
                  </div>
                </div>

                {/* Quick Practice Button */}
                <div className="mt-4 sm:mt-6">
                  <Button
                    onClick={onGetStarted}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-sm sm:text-lg py-2 sm:py-3 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Play className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                    Practice Next Round Now
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Column - Detailed Breakdown - Enhanced (Wider) */}
          <div className="lg:col-span-3 space-y-4 sm:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center gap-2 sm:gap-3">
                  <BarChart3 className="w-5 h-5 sm:w-7 sm:h-7 text-blue-600" />
                  Your AI Coaching Report Preview
                </h2>
                <p className="text-gray-600 mt-1 sm:mt-2 text-sm sm:text-base">
                  This is what you'll receive after every coaching session
                </p>
              </div>
              <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 sm:px-4 py-1 sm:py-2 shadow-lg mt-2 sm:mt-0">
                <Award className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                Sample Report
              </Badge>
            </div>

            {/* Category Scores - Enhanced - All 6 Categories */}
            <Card className="p-4 sm:p-6 lg:p-8 shadow-xl border-2 border-gray-200 bg-gradient-to-br from-white to-gray-50">
              <div className="space-y-4 sm:space-y-6">
                {[
                  {
                    id: "communication",
                    name: "Communication & Presentation",
                    score: 78,
                    trend: "+12",
                    feedback:
                      "Strong verbal communication with clear articulation. Your storytelling has improved significantly.",
                    strengths: ["Clear articulation", "Good storytelling", "Professional tone"],
                    improvements: ["Use more specific metrics", "Reduce filler words"],
                    icon: Brain,
                    color: "green",
                    lastSession: 66,
                  },
                  {
                    id: "technical",
                    name: "Technical Knowledge & Problem Solving",
                    score: 58,
                    trend: "+8",
                    feedback: "Solid foundation but needs deeper explanations and more technical depth in responses.",
                    strengths: ["Good problem-solving approach", "Understands fundamentals"],
                    improvements: ["Provide more technical depth", "Explain trade-offs better"],
                    icon: Brain,
                    color: "red",
                    highlight: true,
                    lastSession: 50,
                  },
                  {
                    id: "leadership",
                    name: "Leadership & Teamwork",
                    score: 72,
                    trend: "+5",
                    feedback: "Good examples of collaboration. Show more initiative and decision-making scenarios.",
                    strengths: ["Team collaboration", "Conflict resolution"],
                    improvements: ["Demonstrate leadership initiative", "Quantify team impact"],
                    icon: Users,
                    color: "yellow",
                    lastSession: 67,
                  },
                  {
                    id: "problem-solving",
                    name: "Critical Thinking & Analysis",
                    score: 81,
                    trend: "+9",
                    feedback: "Excellent analytical approach. Your structured thinking process is very clear.",
                    strengths: ["Logical reasoning", "Structured approach", "Clear analysis"],
                    improvements: ["Consider edge cases", "Discuss alternative solutions"],
                    icon: Target,
                    color: "green",
                    lastSession: 72,
                  },
                  {
                    id: "emotional",
                    name: "Emotional Intelligence",
                    score: 69,
                    trend: "+7",
                    feedback: "Good self-awareness and empathy. Work on reading interviewer cues and adapting.",
                    strengths: ["Self-awareness", "Empathy", "Active listening"],
                    improvements: ["Read non-verbal cues better", "Adapt communication style"],
                    icon: Brain,
                    color: "yellow",
                    lastSession: 62,
                  },
                  {
                    id: "creativity",
                    name: "Creativity & Innovation",
                    score: 64,
                    trend: "+11",
                    feedback: "Showing improvement in creative problem-solving. Provide more innovative examples.",
                    strengths: ["Creative thinking", "Adaptability"],
                    improvements: ["Share more innovative projects", "Think outside the box"],
                    icon: Zap,
                    color: "yellow",
                    lastSession: 53,
                  },
                ].map((category) => {
                  const IconComponent = category.icon
                  const getScoreColor = (score: number) => {
                    if (score >= 80) return "text-green-600"
                    if (score >= 60) return "text-yellow-600"
                    return "text-red-600"
                  }

                  const getBorderColor = (color: string, highlight: boolean) => {
                    if (highlight) return "border-red-400 bg-red-50 shadow-lg ring-2 ring-red-200"
                    if (color === "green") return "border-green-300 bg-green-50"
                    if (color === "yellow") return "border-yellow-300 bg-yellow-50"
                    return "border-gray-200 bg-white"
                  }

                  return (
                    <div
                      key={category.id}
                      className={`p-3 sm:p-4 rounded-lg sm:rounded-xl border-2 transition-all duration-300 hover:shadow-lg ${getBorderColor(category.color, category.highlight || false)}`}
                    >
                      <div className="flex items-center justify-between mb-2 sm:mb-3">
                        <div className="flex items-center gap-2 sm:gap-3">
                          <div
                            className={`p-1.5 sm:p-2 rounded-lg ${category.color === "green" ? "bg-green-100" : category.color === "yellow" ? "bg-yellow-100" : category.color === "red" ? "bg-red-100" : ""}`}
                          >
                            <IconComponent
                              className={`w-4 h-4 sm:w-5 sm:h-5 ${category.color === "green" ? "text-green-600" : category.color === "yellow" ? "text-yellow-600" : "text-red-600"}`}
                            />
                          </div>
                          <div>
                            <h3 className="text-base sm:text-lg font-bold text-gray-800">{category.name}</h3>
                            {category.highlight && (
                              <Badge className="bg-red-500 text-white animate-pulse text-xs">🎯 Priority Focus</Badge>
                            )}
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="flex items-center gap-1 sm:gap-2 mb-1">
                            <div className={`text-xl sm:text-2xl font-bold ${getScoreColor(category.score)}`}>
                              {category.score}%
                            </div>
                            <Badge className="bg-green-100 text-green-800 text-xs px-1 sm:px-2 py-1">
                              {category.trend}
                            </Badge>
                          </div>
                          <div className="text-xs text-gray-500">
                            {category.score >= 80 ? "Excellent ⭐" : category.score >= 60 ? "Good 👍" : "Needs Work 📚"}
                          </div>
                        </div>
                      </div>

                      <div className="mb-2 sm:mb-3">
                        <div className="flex justify-between text-xs text-gray-600 mb-1">
                          <span>Last: {category.lastSession}%</span>
                          <span>Current: {category.score}%</span>
                        </div>
                        <div className="relative">
                          <Progress value={category.score} className="h-2" />
                          <div
                            className="absolute top-0 h-2 bg-gray-300 rounded-full opacity-30"
                            style={{ width: `${category.lastSession}%` }}
                          ></div>
                        </div>
                      </div>

                      <p className="text-gray-700 mb-2 sm:mb-3 text-xs sm:text-sm leading-relaxed bg-white/50 p-2 sm:p-3 rounded-lg border-l-4 border-blue-400">
                        <strong>AI Analysis:</strong> {category.feedback}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3">
                        <div className="bg-green-50 p-2 sm:p-3 rounded-lg border border-green-200">
                          <h4 className="font-bold text-green-700 mb-1 sm:mb-2 flex items-center gap-1 text-xs sm:text-sm">
                            <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                            Strengths
                          </h4>
                          <ul className="space-y-1">
                            {category.strengths.map((strength, index) => (
                              <li key={index} className="text-gray-700 flex items-center gap-1 sm:gap-2 text-xs">
                                <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-green-500 rounded-full"></div>
                                <span>{strength}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-amber-50 p-2 sm:p-3 rounded-lg border border-amber-200">
                          <h4 className="font-bold text-amber-700 mb-1 sm:mb-2 flex items-center gap-1 text-xs sm:text-sm">
                            <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4" />
                            Action Items
                          </h4>
                          <ul className="space-y-1">
                            {category.improvements.map((improvement, index) => (
                              <li key={index} className="text-gray-700 flex items-center gap-1 sm:gap-2 text-xs">
                                <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-amber-500 rounded-full"></div>
                                <span>{improvement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
