"use client"

import { useState } from "react"
import {
  X,
  Users,
  Brain,
  Video,
  Briefcase,
  Target,
  Award,
  Shield,
  Star,
  CheckCircle,
  MessageSquare,
  Heart,
  TrendingUp,
  Lightbulb,
  RefreshCw,
  Code,
  Crown,
  FileText,
  MessageCircle,
  CalendarIcon,
  MapPinIcon,
  PhoneIcon,
  MailIcon,
  ClockIcon,
  Globe,
  ExternalLink,
  Eye,
  UserCheck,
  Settings,
  Building2,
  ChevronRight,
  Headphones,
  Send,
  Plus,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function CandidateProfile() {
  const [activeTab, setActiveTab] = useState("overview")
  const [candidateStatus, setCandidateStatus] = useState("Application Received")
  const [interviewStage, setInterviewStage] = useState("invited") // invited, scheduled, ready
  const [inPersonStage, setInPersonStage] = useState("invited") // invited, confirmed, ready

  // Sample candidate data
  const candidate = {
    name: "Sarah Chen",
    position: "Senior Full Stack Developer",
    location: "San Francisco, CA",
    bio: "Experienced full-stack developer with 8+ years of expertise in React, Node.js, and cloud architecture. Passionate about building scalable applications and mentoring junior developers. Led multiple high-impact projects resulting in 40% performance improvements and $2M+ cost savings.",
    education: [
      {
        degree: "Master of Science in Computer Science",
        school: "Stanford University",
        year: "2017",
        gpa: "3.8/4.0",
        focus: "Distributed Systems & Machine Learning",
      },
      {
        degree: "Bachelor of Science in Computer Science",
        school: "Stanford University",
        year: "2015",
        gpa: "3.7/4.0",
        focus: "Software Engineering & Algorithms",
      },
      {
        degree: "Certificate in Cloud Architecture",
        school: "AWS Training Center",
        year: "2020",
        focus: "Advanced AWS Solutions & DevOps",
      },
      {
        degree: "Certificate in Data Science",
        school: "UC Berkeley Extension",
        year: "2019",
        focus: "Python, Machine Learning & Analytics",
      },
    ],
    interviewedOn: "March 15, 2024",
    score: 85,
    rating: 4.8,
    availability: "2 weeks",
    phone: "+1 (555) 123-4567",
    email: "sarah.chen@email.com",
    profileImage: "/placeholder.svg?height=120&width=120&text=SC",
    skills: ["React", "Node.js", "TypeScript", "AWS", "Python", "PostgreSQL", "Docker", "Kubernetes"],
    certifications: ["AWS Solutions Architect", "Google Cloud Professional", "Certified Kubernetes Administrator"],
    workExperience: [
      {
        position: "Senior Full Stack Developer",
        company: "TechCorp Inc.",
        duration: "2021 - Present",
        responsibilities: [
          "Led development of microservices architecture serving 1M+ users",
          "Mentored team of 5 junior developers and improved code quality by 60%",
          "Implemented CI/CD pipeline reducing deployment time from 2 hours to 15 minutes",
        ],
        description:
          "Led development of microservices architecture serving 1M+ users. Mentored team of 5 junior developers and improved code quality by 60%. Implemented CI/CD pipeline reducing deployment time from 2 hours to 15 minutes.",
      },
      {
        position: "Full Stack Developer",
        company: "StartupXYZ",
        duration: "2018 - 2021",
        responsibilities: [
          "Built scalable e-commerce platform handling 10K+ daily transactions",
          "Optimized database queries improving API response time by 40%",
          "Collaborated with cross-functional teams to deliver features on time",
        ],
        description:
          "Built scalable e-commerce platform handling 10K+ daily transactions. Optimized database queries improving API response time by 40%. Collaborated with cross-functional teams to deliver features on time.",
      },
    ],
    aiInsights: [
      "Demonstrates exceptional problem-solving skills with systematic approach to complex technical challenges",
      "Shows strong leadership qualities through mentoring examples and team collaboration stories",
      "Exhibits deep understanding of scalable architecture patterns and best practices",
      "Communicates technical concepts clearly with appropriate level of detail for different audiences",
    ],
    role: "Senior Full Stack Developer",
    experience: "5+ years",
  }

  const [isProfileModalOpen, setIsProfileModalOpen] = useState(true)

  if (!isProfileModalOpen) {
    return (
      // <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-3 sm:p-4">
      //   <Card className="group relative overflow-hidden bg-white hover:shadow-2xl transition-all duration-500 border border-gray-200 hover:border-blue-300 shadow-md hover:scale-[1.02] sm:hover:scale-[1.03] cursor-pointer rounded-2xl flex flex-col w-full max-w-xs sm:max-w-sm">
      //     <div className="relative h-20 sm:h-24 bg-gradient-to-r from-slate-50 via-blue-50 to-indigo-50 border-b border-gray-100">
      //       <div className="absolute top-3 sm:top-4 right-3 sm:right-4">
      //         <Badge className="bg-gradient-to-r from-emerald-500 to-green-500 text-white px-2 sm:px-3 py-1 text-xs font-semibold shadow-sm">
      //           NEW
      //         </Badge>
      //       </div>
      //       <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-white/90 backdrop-blur-sm rounded-lg px-2 sm:px-3 py-1.5 shadow-sm">
      //         <div className="flex items-center gap-1.5">
      //           <Brain className="w-3.5 h-3.5 text-blue-600" />
      //           <span className="text-xs font-bold text-slate-700">{candidate.score}%</span>
      //         </div>
      //       </div>
      //     </div>

      //     <div className="relative -mt-12 sm:-mt-14 flex justify-center">
      //       <div className="w-24 sm:w-28 h-24 sm:h-28 rounded-full overflow-hidden border-4 border-white shadow-lg group-hover:scale-110 transition-transform duration-300">
      //         <img
      //           src={candidate.profileImage || "/placeholder.svg"}
      //           alt={candidate.name}
      //           className="w-full h-full object-cover"
      //         />
      //       </div>
      //     </div>

      //     <CardContent className="px-3 sm:px-4 py-3 sm:py-4 text-center flex-1 flex flex-col">
      //       {/* Name and Role */}
      //       <div className="mb-2 sm:mb-3">
      //         <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors leading-tight">
      //           {candidate.name}
      //         </h3>
      //         <p className="text-xs sm:text-sm text-slate-600 font-medium leading-tight">{candidate.role}</p>
      //       </div>

      //       {/* Rating */}
      //       <div className="flex items-center justify-center gap-1 mb-2 sm:mb-3">
      //         <Star className="w-3 sm:w-4 h-3 sm:h-4 text-amber-400 fill-current" />
      //         <span className="text-xs sm:text-sm font-bold text-slate-700">{candidate.rating}</span>
      //         <span className="text-xs text-slate-500">rating</span>
      //       </div>

      //       {/* Key Stats */}
      //       <div className="space-y-1.5 sm:space-y-2 mb-3 sm:mb-4 text-xs">
      //         <div className="flex items-center justify-center gap-1 text-slate-600">
      //           <Briefcase className="w-3 h-3 text-blue-500" />
      //           <span>{candidate.experience}</span>
      //         </div>
      //         <div className="flex items-center justify-center gap-1 text-slate-600">
      //           <Users className="w-3 h-3 text-green-500" />
      //           <span className="truncate">{candidate.location}</span>
      //         </div>
      //       </div>

      //       {/* Top Skills */}
      //       <div className="mb-3 sm:mb-4 flex-1">
      //         <div className="flex flex-wrap justify-center gap-1">
      //           {candidate.skills.slice(0, 2).map((skill, skillIndex) => (
      //             <Badge
      //               key={skillIndex}
      //               variant="secondary"
      //               className="text-xs bg-blue-50 text-blue-700 px-1.5 sm:px-2 py-0.5 font-medium"
      //             >
      //               {skill}
      //             </Badge>
      //           ))}
      //         </div>
      //       </div>

      //       <Button
      //         className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-2.5 sm:py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 text-sm min-h-[44px] touch-manipulation"
      //         onClick={(e) => {
      //           e.stopPropagation()
      //           setIsProfileModalOpen(true)
      //         }}
      //       >
      //         <Eye className="w-4 h-4 mr-2" />
      //         View Profile
      //       </Button>

      //       {/* Interview Info */}
      //       <div className="text-xs text-slate-500 mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-gray-100">
      //         <div className="flex items-center justify-center gap-1">
      //           <Video className="w-3 h-3" />
      //           <span>Interviewed {candidate.interviewedOn}</span>
      //         </div>
      //       </div>
      //     </CardContent>
      //   </Card>
      // </div>
    
    <></>)
  }

  return (
    <div className="fixed inset-0 bg-blue-50 bg-opacity-80 flex items-center justify-center z-50 p-2 sm:p-4">
      <div className="relative w-full max-w-7xl h-[98vh] sm:h-[95vh] bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-4 duration-700 flex flex-col">
        <div className="relative h-28 sm:h-36 md:h-48 bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-800 overflow-hidden flex-shrink-0">
          {/* Animated Background Elements */}
          <div className="absolute inset-0">
            <div className="absolute top-6 sm:top-10 left-6 sm:left-10 w-20 sm:w-32 h-20 sm:h-32 bg-blue-400/30 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute top-12 sm:top-20 right-12 sm:right-20 w-16 sm:w-24 h-16 sm:h-24 bg-blue-300/25 rounded-full blur-lg animate-pulse delay-1000"></div>
            <div className="absolute bottom-6 sm:bottom-10 left-1/3 w-24 sm:w-40 h-24 sm:h-40 bg-indigo-400/20 rounded-full blur-2xl animate-pulse delay-500"></div>
          </div>

          {/* Close Button */}
          <button
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setIsProfileModalOpen(false)
            }}
            className="absolute top-4 sm:top-6 right-4 sm:right-6 w-11 sm:w-12 h-11 sm:h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 z-50 touch-manipulation"
          >
            <X className="w-5 sm:w-6 h-5 sm:h-6" />
          </button>

          {/* Hero Content */}
          <div className="relative z-10 h-full flex flex-col md:flex-row items-center justify-start px-4 md:px-6 py-4">
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
              {/* Profile Image with Glow Effect */}
              <div className="relative">
                <div className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 p-1 shadow-2xl">
                  <div className="w-full h-full rounded-full overflow-hidden border-4 border-white">
                    <img
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Aug%2014%2C%202025%2C%2008_04_59%20AM-3KppDshqRwK1Ks2fP9DZ4TNO9DmcZg.png"
                      alt={candidate.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                {/* Status Indicator */}
                <div className="absolute -bottom-1 -right-1 w-6 h-6 md:w-8 md:h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                  <div className="w-2 h-2 md:w-3 md:h-3 bg-white rounded-full animate-pulse"></div>
                </div>
              </div>

              {/* Candidate Info */}
              <div className="text-white text-center md:text-left">
                <h1 className="text-xl md:text-3xl font-bold mb-2">{candidate.name}</h1>
                <p className="text-lg text-blue-200 mb-3">{candidate.position}</p>

                <div className="flex flex-col md:flex-row items-center gap-3 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-blue-200 font-medium">Status:</span>
                    <select
                      value={candidateStatus}
                      onChange={(e) => setCandidateStatus(e.target.value)}
                      className="bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm rounded-lg px-3 py-1.5 focus:outline-none ring-2 ring-blue-400 focus:border-transparent"
                    >
                      <option value="application-received" className="text-gray-900">
                        Application Received
                      </option>
                      <option value="under-review" className="text-gray-900">
                        Under Review
                      </option>
                      <option value="ready-for-interview" className="text-gray-900">
                        Ready for Interview
                      </option>
                      <option value="interview-requested" className="text-gray-900">
                        Interview Requested
                      </option>
                      <option value="interview-scheduled" className="text-gray-900">
                        Interview Scheduled
                      </option>
                      <option value="interview-completed" className="text-gray-900">
                        Interview Completed
                      </option>
                      <option value="reference-check" className="text-gray-900">
                        Reference Check
                      </option>
                      <option value="offer-preparation" className="text-gray-900">
                        Offer Preparation
                      </option>
                      <option value="offer-sent" className="text-gray-900">
                        Offer Sent
                      </option>
                      <option value="offer-accepted" className="text-gray-900">
                        Offer Accepted
                      </option>
                      <option value="rejected" className="text-gray-900">
                        Rejected
                      </option>
                    </select>
                  </div>

                  <button className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm rounded-lg px-3 py-1.5 hover:bg-white/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                      />
                    </svg>
                    Share Profile
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                  <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-3 py-1 text-sm rounded-full flex items-center gap-1">
                    <Shield className="w-4 h-4" />
                    Verified
                  </span>
                  <span className="bg-blue-500/20 text-blue-300 border border-blue-400/30 px-3 py-1 text-sm rounded-full flex items-center gap-1">
                    <Award className="w-4 h-4" />
                    Top Performer
                  </span>
                  <span className="bg-purple-500/20 text-purple-300 border border-purple-400/30 px-3 py-1 text-sm rounded-full flex items-center gap-1">
                    <Video className="w-4 h-4" />
                    Video Ready
                  </span>
                </div>
              </div>

              <div className="flex md:hidden items-center justify-center gap-4 sm:gap-6 mt-2">
                <div className="text-center">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mb-1">
                    <Brain className="w-4 h-4 sm:w-5 sm:h-5 text-blue-300" />
                  </div>
                  <div className="text-sm sm:text-base font-bold text-white">{candidate.score}%</div>
                  <div className="text-xs text-blue-200">AI Match</div>
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mb-1">
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-300 fill-current" />
                  </div>
                  <div className="text-sm sm:text-base font-bold text-white">{candidate.rating}</div>
                  <div className="text-xs text-blue-200">Rating</div>
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mb-1">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-300" />
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-white">{candidate.availability}</div>
                  <div className="text-xs text-blue-200">Available</div>
                </div>
              </div>
            </div>

            <div className="flex md:hidden items-center justify-center gap-3 mt-3 w-full max-w-sm">
              <button
                onClick={() => setActiveTab("messages")}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-xs font-medium transition-colors duration-200 flex items-center justify-center gap-1.5 min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" />
                Send Message
              </button>
              <button className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 rounded-lg text-xs font-medium transition-colors duration-200 flex items-center justify-center gap-1.5">
                <CalendarIcon className="w-4 h-4" />
                Interview
              </button>
            </div>

            {/* Key Metrics - Desktop only */}
            <div className="hidden md:flex items-center gap-4 lg:gap-8 ml-20">
              <div className="text-center">
                <div className="w-12 h-12 lg:w-16 lg:h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mb-2">
                  <Brain className="w-6 h-6 lg:w-8 lg:h-8 text-blue-300" />
                </div>
                <div className="text-xl lg:text-2xl font-bold text-white">{candidate.score}%</div>
                <div className="text-xs lg:text-sm text-blue-200">AI Match</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 lg:w-16 lg:h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mb-2">
                  <Star className="w-6 h-6 lg:w-8 lg:h-8 text-yellow-300 fill-current" />
                </div>
                <div className="text-xl lg:text-2xl font-bold text-white">{candidate.rating}</div>
                <div className="text-xs lg:text-sm text-blue-200">Rating</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 lg:w-16 lg:h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mb-2">
                  <CheckCircle className="w-6 h-6 lg:w-8 lg:h-8 text-green-300" />
                </div>
                <div className="text-base lg:text-lg font-bold text-white">{candidate.availability}</div>
                <div className="text-xs lg:text-sm text-blue-200">Availability</div>
              </div>
            </div>

            {/*  Added action buttons between metrics and close button */}
            <div className="hidden md:flex flex-col gap-6 ml-24">
              {activeTab === "interview" ? (
                <>
                  <button
                    onClick={() => setActiveTab("messages")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center gap-2 min-w-[140px] ${
                      interviewStage === "invited"
                        ? "border-2 border-green-600 hover:border-green-700 text-green-600 hover:text-green-700 bg-white hover:bg-green-50"
                        : "border-2 border-green-600 hover:border-green-700 text-green-600 hover:text-green-700 bg-white hover:bg-green-50"
                    }`}
                  >
                    <MessageSquare className="w-4 h-4" />
                    {interviewStage === "invited" ? "Resend Interview Request" : "Reschedule Interview"}
                  </button>
                  <button
                    onClick={() => setActiveTab("offer")}
                    className="border-2 border-red-600 hover:border-red-700 text-red-600 hover:text-red-700 bg-white hover:bg-red-50 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center gap-2 min-w-[140px]"
                  >
                    <X className="w-4 h-4" />
                    {interviewStage === "invited" ? "Cancel Interview Request" : "Cancel Interview"}
                  </button>
                  <button
                    onClick={() => setActiveTab("reject")}
                    className="border-2 border-blue-600 hover:border-blue-700 text-blue-600 hover:text-blue-700 bg-white hover:bg-blue-50 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center gap-2 min-w-[140px]"
                  >
                    <Users className="w-4 h-4" />
                    Invite Participants
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setActiveTab("messages")}
                    className="border-2 border-blue-600 hover:border-blue-700 text-blue-600 hover:text-blue-700 bg-white hover:bg-blue-50 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center gap-2 min-w-[140px]"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Invite for Interview
                  </button>
                  <button
                    onClick={() => setActiveTab("offer")}
                    className="border-2 border-green-600 hover:border-green-700 text-green-600 hover:text-green-700 bg-white hover:bg-green-50 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center gap-2 min-w-[140px]"
                  >
                    <FileText className="w-4 h-4" />
                    Send Offer
                  </button>
                  <button
                    onClick={() => setActiveTab("reject")}
                    className="border-2 border-red-600 hover:border-red-700 text-red-600 hover:text-red-700 bg-white hover:bg-red-50 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center gap-2 min-w-[140px]"
                  >
                    <X className="w-4 h-4" />
                    Reject Candidate
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Hiring Pipeline Progress */}
        <div className="bg-gray-50 border-b border-gray-200 px-4 md:px-12 py-3 flex-shrink-0">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
              {/* Review Stage */}
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-medium text-xs">
                  1
                </div>
                <div className="ml-2">
                  <div className="text-xs font-medium text-blue-600">Review</div>
                </div>
              </div>

              {/* Connection Line */}
              <div className="flex-1 mx-3 h-0.5 bg-gray-300 relative">
                <div className="absolute left-0 top-0 h-full bg-blue-600 w-1/3"></div>
              </div>

              {/* Interview Stage */}
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-medium text-xs">
                  2
                </div>
                <div className="ml-2">
                  <div className="text-xs font-medium text-gray-600">Interview</div>
                </div>
              </div>

              {/* Connection Line */}
              <div className="flex-1 mx-3 h-0.5 bg-gray-300"></div>

              {/* Offer Stage */}
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-medium text-xs">
                  3
                </div>
                <div className="ml-2">
                  <div className="text-xs font-medium text-gray-600">Offer</div>
                </div>
              </div>

              {/* Connection Line */}
              <div className="flex-1 mx-3 h-0.5 bg-gray-300"></div>

              {/* Hire Stage */}
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-medium text-xs">
                  4
                </div>
                <div className="ml-2">
                  <div className="text-xs font-medium text-gray-600">Hire</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border-b border-gray-200 px-2 sm:px-4 md:px-12 flex-shrink-0 overflow-x-auto scrollbar-hide">
          <div className="flex space-x-2 sm:space-x-4 md:space-x-8 min-w-max py-1">
            {[
              { id: "overview", label: "Overview", shortLabel: "Overview", icon: Users },
              { id: "ai-assessment", label: "AI Assessment", shortLabel: "AI", icon: Brain },
              { id: "video-interview", label: "Video Interview", shortLabel: "Video", icon: Video },
              { id: "interview", label: "Interview", shortLabel: "Interview", icon: CalendarIcon },
              { id: "resume", label: "Resume & CV", shortLabel: "Resume", icon: FileText },
              { id: "skills", label: "Skills Matrix", shortLabel: "Skills", icon: Target },
              { id: "references", label: "References", shortLabel: "Refs", icon: UserCheck },
              { id: "messages", label: "Messages", shortLabel: "Messages", icon: MessageCircle },
              { id: "notes", label: "Notes", shortLabel: "Notes", icon: FileText },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-3 sm:py-4 text-xs sm:text-sm font-medium border-b-2 transition-all duration-300 whitespace-nowrap min-h-[48px] touch-manipulation ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600 bg-blue-50"
                    : "border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300"
                }`}
              >
                <tab.icon className="w-3 sm:w-4 h-3 sm:h-4" />
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-gray-50">
          <div className="p-3 sm:p-6 md:p-8">
            {/* Tab content remains the same but with enhanced mobile spacing */}
            {activeTab === "overview" && (
              <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                  {/* Left Column - 2/3 width */}
                  <div className="lg:col-span-2 space-y-4 sm:space-y-6">
                    {/* About Section */}
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 sm:p-6 border border-blue-100">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3 flex items-center gap-2">
                        <div className="w-5 sm:w-6 h-5 sm:h-6 bg-blue-500 rounded-lg flex items-center justify-center">
                          <Users className="w-3 sm:w-4 h-3 sm:h-4 text-white" />
                        </div>
                        About {candidate.name}
                      </h3>
                      <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{candidate.bio}</p>
                    </div>

                    {/* AI Deep Insights */}
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 sm:p-6 border border-purple-100">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
                        <div className="w-5 sm:w-6 h-5 sm:h-6 bg-purple-500 rounded-lg flex items-center justify-center">
                          <Brain className="w-3 sm:w-4 h-3 sm:h-4 text-white" />
                        </div>
                        AI Deep Insights
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {candidate.aiInsights.map((insight, index) => (
                          <div
                            key={index}
                            className="flex items-start gap-3 p-3 sm:p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
                          >
                            <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-purple-500 rounded-full mt-1.5 sm:mt-2 flex-shrink-0"></div>
                            <p className="text-sm text-gray-700 leading-relaxed">{insight}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Interview Highlights */}
                    <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-4 sm:p-6 border border-yellow-100">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
                        <div className="w-5 sm:w-6 h-5 sm:h-6 bg-yellow-500 rounded-lg flex items-center justify-center">
                          <Star className="w-3 sm:w-4 h-3 sm:h-4 text-white" />
                        </div>
                        Interview Highlights
                      </h3>
                      <div className="space-y-2 sm:space-y-3">
                        {[
                          "Provided detailed explanation of microservices architecture implementation",
                          "Demonstrated strong problem-solving with real performance optimization example",
                          "Showed excellent leadership qualities when discussing team conflict resolution",
                        ].map((highlight, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 bg-white rounded-lg shadow-sm">
                            <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-yellow-500 rounded-full mt-1.5 sm:mt-2 flex-shrink-0"></div>
                            <p className="text-sm text-gray-700">{highlight}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Cultural Fit Indicators */}
                    <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-4 sm:p-6 border border-teal-100">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
                        <div className="w-5 sm:w-6 h-5 sm:h-6 bg-teal-500 rounded-lg flex items-center justify-center">
                          <Heart className="w-3 sm:w-4 h-3 sm:h-4 text-white" />
                        </div>
                        Cultural Fit Indicators
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {[
                          {
                            indicator: "Collaborative Mindset",
                            evidence: "Emphasized team success over individual achievements",
                          },
                          {
                            indicator: "Growth Oriented",
                            evidence: "Actively seeks learning opportunities and challenges",
                          },
                          {
                            indicator: "Quality Focused",
                            evidence: "Discussed importance of code reviews and best practices",
                          },
                          {
                            indicator: "Mentorship Values",
                            evidence: "Passionate about developing junior team members",
                          },
                        ].map((item, index) => (
                          <div key={index} className="p-3 bg-white rounded-lg shadow-sm border border-teal-200">
                            <div className="font-medium text-teal-800 text-sm mb-1">{item.indicator}</div>
                            <div className="text-xs text-gray-600">{item.evidence}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column - 1/3 width */}
                  <div className="lg:col-span-1 space-y-4 sm:space-y-6">
                    {/* Contact Information */}
                    <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-4 sm:p-6 border border-yellow-100">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3 flex items-center gap-2">
                        <div className="w-5 sm:w-6 h-5 sm:h-6 bg-yellow-500 rounded-lg flex items-center justify-center">
                          <MessageSquare className="w-3 sm:w-4 h-3 sm:h-4 text-white" />
                        </div>
                        Contact
                      </h3>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <PhoneIcon className="w-3 sm:w-4 h-3 sm:h-4 text-gray-500" />
                          <span className="text-sm text-gray-700">{candidate.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MailIcon className="w-3 sm:w-4 h-3 sm:h-4 text-gray-500" />
                          <span className="text-sm text-gray-700">{candidate.email}</span>
                        </div>
                        <button
                          onClick={() => setActiveTab("messages")}
                          className="w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-2"
                        >
                          <MessageCircle className="w-4 h-4" />
                          Send Message
                        </button>
                      </div>
                    </div>

                    {/* Skills Overview */}
                    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-4 sm:p-6 border border-indigo-100">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3 flex items-center gap-2">
                        <div className="w-5 sm:w-6 h-5 sm:h-6 bg-indigo-500 rounded-lg flex items-center justify-center">
                          <Target className="w-3 sm:w-4 h-3 sm:h-4 text-white" />
                        </div>
                        Top Skills
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {candidate.skills.slice(0, 5).map((skill, index) => (
                          <span key={index} className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded-full">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Education */}
                    <div className="bg-gradient-to-br from-pink-50 to-red-50 rounded-xl p-4 sm:p-6 border border-pink-100">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3 flex items-center gap-2">
                        <div className="w-5 sm:w-6 h-5 sm:h-6 bg-pink-500 rounded-lg flex items-center justify-center">
                          <Briefcase className="w-3 sm:w-4 h-3 sm:h-4 text-white" />
                        </div>
                        Education
                      </h3>
                      <div className="space-y-3">
                        {candidate.education.map((edu, index) => (
                          <div key={index} className="text-sm">
                            <div className="font-semibold text-gray-900">{edu.degree}</div>
                            <div className="text-gray-700">
                              {edu.school} • {edu.year}
                            </div>
                            {edu.gpa && <div className="text-gray-600">GPA: {edu.gpa}</div>}
                            {edu.focus && <div className="text-gray-600 italic">{edu.focus}</div>}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* AI ASSESSMENT TAB */}
            {activeTab === "ai-assessment" && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">AI Assessment Results</h2>
                  <p className="text-gray-600">Comprehensive analysis across key competencies</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    {
                      key: "communication",
                      title: "Communication",
                      level: "Excellent",
                      icon: MessageSquare,
                      bgGradient: "from-blue-50 to-indigo-50",
                      iconBg: "bg-blue-500",
                      analysis: "Demonstrates clear articulation and professional communication style.",
                      poweredBy: "speech analysis",
                      metrics: [
                        { label: "Speech Pace", value: "145 WPM", status: "optimal" },
                        { label: "Filler Words", value: "2.1%", status: "excellent" },
                        { label: "Voice Clarity", value: "High", status: "excellent" },
                        { label: "Response Time", value: "1.2s avg", status: "good" },
                      ],
                    },
                    {
                      key: "technical",
                      title: "Job-Relevant Skills",
                      level: "Exceptional",
                      icon: Code,
                      bgGradient: "from-green-50 to-emerald-50",
                      iconBg: "bg-green-500",
                      analysis: "Demonstrates strong knowledge and competency in role-specific requirements.",
                      poweredBy: "skill demonstrations",
                      metrics: [
                        { label: "Domain Knowledge", value: "Advanced", status: "excellent" },
                        { label: "Explanation Clarity", value: "High", status: "excellent" },
                        { label: "Practical Examples", value: "Comprehensive", status: "excellent" },
                        { label: "Question Comprehension", value: "0.8s avg", status: "excellent" },
                      ],
                    },
                    {
                      key: "confidence",
                      title: "Confidence",
                      level: "Strong",
                      icon: TrendingUp,
                      bgGradient: "from-purple-50 to-violet-50",
                      iconBg: "bg-purple-500",
                      analysis: "Displays strong self-assurance with appropriate professional demeanor.",
                      poweredBy: "behavioral analysis",
                      metrics: [
                        { label: "Voice Steadiness", value: "92%", status: "excellent" },
                        { label: "Eye Contact", value: "85%", status: "good" },
                        { label: "Self-Corrections", value: "3 instances", status: "good" },
                        { label: "Response Consistency", value: "High", status: "excellent" },
                      ],
                    },
                    {
                      key: "cultural-fit",
                      title: "Cultural Fit",
                      level: "Excellent",
                      icon: Users,
                      bgGradient: "from-orange-50 to-red-50",
                      iconBg: "bg-orange-500",
                      analysis: "Values align well with collaborative and innovative work environments.",
                      poweredBy: "sentiment analysis",
                      metrics: [
                        { label: "Company Research", value: "Evident", status: "excellent" },
                        { label: "Value Alignment", value: "Strong", status: "excellent" },
                        { label: "Communication Style", value: "Professional", status: "excellent" },
                        { label: "Team Orientation", value: "High", status: "excellent" },
                      ],
                    },
                    {
                      key: "problem-solving",
                      title: "Problem-Solving",
                      level: "Strong",
                      icon: Lightbulb,
                      bgGradient: "from-yellow-50 to-amber-50",
                      iconBg: "bg-yellow-500",
                      analysis: "Demonstrates structured approach to complex challenges.",
                      poweredBy: "scenario analysis",
                      metrics: [
                        { label: "Structured Thinking", value: "High", status: "excellent" },
                        { label: "Response Organization", value: "Clear", status: "excellent" },
                        { label: "Solution Approach", value: "Methodical", status: "good" },
                        { label: "Alternative Thinking", value: "Moderate", status: "good" },
                      ],
                    },
                    {
                      key: "leadership",
                      title: "Reliability & Professionalism",
                      level: "Strong",
                      icon: Crown,
                      bgGradient: "from-pink-50 to-rose-50",
                      iconBg: "bg-pink-500",
                      analysis: "Shows consistent professional behavior and dependable work approach.",
                      poweredBy: "behavioral assessment",
                      metrics: [
                        { label: "Professional Demeanor", value: "Strong", status: "excellent" },
                        { label: "Consistency", value: "High", status: "excellent" },
                        { label: "Work Examples", value: "Multiple", status: "good" },
                        { label: "Accountability", value: "Present", status: "good" },
                      ],
                    },
                    {
                      key: "emotional-intelligence",
                      title: "Emotional Intelligence",
                      level: "Excellent",
                      icon: Heart,
                      bgGradient: "from-teal-50 to-cyan-50",
                      analysis: "Demonstrates high emotional awareness and interpersonal sensitivity.",
                      poweredBy: "interpersonal analysis",
                      metrics: [
                        { label: "Interpersonal Style", value: "Empathetic", status: "excellent" },
                        { label: "Emotional Expression", value: "Appropriate", status: "excellent" },
                        { label: "Social Awareness", value: "High", status: "excellent" },
                        { label: "Relationship Focus", value: "Strong", status: "good" },
                      ],
                    },
                    {
                      key: "adaptability",
                      title: "Adaptability",
                      level: "Strong",
                      icon: RefreshCw,
                      bgGradient: "from-indigo-50 to-blue-50",
                      analysis: "Shows flexibility and openness to change and new challenges.",
                      poweredBy: "flexibility assessment",
                      metrics: [
                        { label: "Response Flexibility", value: "High", status: "excellent" },
                        { label: "Learning Mindset", value: "Growth-oriented", status: "excellent" },
                        { label: "Change Examples", value: "Relevant", status: "good" },
                        { label: "Adaptation Speed", value: "Quick", status: "good" },
                      ],
                    },
                  ].map((assessment) => {
                    const IconComponent = assessment.icon

                    return (
                      <Card
                        key={assessment.key}
                        className={`relative overflow-hidden bg-gradient-to-br ${assessment.bgGradient} border-2 border-white shadow-lg hover:shadow-xl transition-all duration-300 group`}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3 mb-3">
                            <div
                              className={`w-10 h-10 ${assessment.iconBg} rounded-lg flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300`}
                            >
                              <IconComponent className="w-5 h-5 text-white" />
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-gray-900 leading-tight">{assessment.title}</h3>
                              <span
                                className={`inline-block text-xs font-semibold px-2 py-1 rounded-full mt-1 ${
                                  assessment.level === "Exceptional"
                                    ? "bg-green-100 text-green-700"
                                    : assessment.level === "Excellent"
                                      ? "bg-blue-100 text-blue-700"
                                      : "bg-purple-100 text-purple-700"
                                }`}
                              >
                                {assessment.level}
                              </span>
                            </div>
                          </div>

                          <div className="bg-white/60 backdrop-blur-sm rounded-lg p-3 mb-3 border border-white/50">
                            <p className="text-gray-800 text-xs leading-relaxed font-medium">{assessment.analysis}</p>
                          </div>

                          <div className="space-y-2 mb-3">
                            {assessment.metrics.map((metric, index) => (
                              <div
                                key={index}
                                className="flex items-center justify-between bg-white/40 rounded-md p-2 backdrop-blur-sm"
                              >
                                <span className="text-gray-700 font-medium text-xs">{metric.label}</span>
                                <div className="flex items-center gap-2">
                                  <span className="font-bold text-gray-900 text-xs">{metric.value}</span>
                                  <div
                                    className={`w-2.5 h-2.5 rounded-full shadow-sm ${
                                      metric.status === "excellent"
                                        ? "bg-green-500 ring-1 ring-green-200"
                                        : metric.status === "good"
                                          ? "bg-blue-500 ring-1 ring-blue-200"
                                          : "bg-yellow-500 ring-1 ring-yellow-200"
                                    }`}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-white/30">
                            <span className="text-xs font-medium text-gray-600">Powered by</span>
                            <span className="px-2 py-1 rounded-full text-xs font-bold bg-white/80 text-gray-700 shadow-sm backdrop-blur-sm border border-white/50">
                              {assessment.poweredBy}
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </div>
            )}

            {/* VIDEO INTERVIEW TAB */}
            {activeTab === "video-interview" && (
              <div className="p-4 sm:p-6 md:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                  {/* Left Column - 2/3 - Video and Summary */}
                  <div className="lg:col-span-2 space-y-4 sm:space-y-6">
                    <div>
                      {/* Video Player - 16:9 Aspect Ratio */}
                      <div className="bg-black rounded-xl overflow-hidden shadow-xl">
                        <div className="relative" style={{ paddingBottom: "56.25%" }}>
                          <video
                            className="absolute inset-0 w-full h-full object-cover"
                            controls
                            autoPlay
                            muted
                            preload="metadata"
                            poster="/placeholder.svg?height=360&width=640&text=AI+Interview+Video"
                            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/iStock-1370809347-x5epNQgIQbIyoY6WRI4xW6hR6dRJnp.mp4"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Interview Summary Stats - Moved here */}
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 sm:p-6 border border-blue-100">
                      <h3 className="text-lg font-bold text-gray-900 mb-3 sm:mb-4">Interview Summary</h3>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="text-center p-3 bg-white rounded-lg shadow-sm">
                          <div className="text-xl font-bold text-blue-600">22:15</div>
                          <div className="text-xs text-gray-600">Duration</div>
                        </div>
                        <div className="text-center p-3 bg-white rounded-lg shadow-sm">
                          <div className="text-xl font-bold text-green-600">{candidate.score}%</div>
                          <div className="text-xs text-gray-600">Overall Score</div>
                        </div>
                        <div className="text-center p-3 bg-white rounded-lg shadow-sm">
                          <div className="text-xl font-bold text-purple-600">12</div>
                          <div className="text-xs text-gray-600">Questions</div>
                        </div>
                        <div className="text-center p-3 bg-white rounded-lg shadow-sm">
                          <div className="text-xl font-bold text-orange-600">A+</div>
                          <div className="text-xs text-gray-600">Grade</div>
                        </div>
                      </div>
                    </div>

                    {/* Key Technical Discussions */}
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 sm:p-6 border border-purple-100">
                      <h3 className="text-lg font-bold text-gray-900 mb-3 sm:mb-4">Key Technical Discussions</h3>
                      <div className="space-y-3">
                        {[
                          {
                            topic: "Microservices Architecture",
                            timestamp: "3:45 - 7:20",
                            quality: "Excellent",
                            description: "Detailed explanation of service decomposition strategy",
                          },
                          {
                            topic: "Performance Optimization",
                            timestamp: "12:30 - 16:15",
                            quality: "Outstanding",
                            description: "Real-world example with specific metrics and tools",
                          },
                          {
                            topic: "Team Leadership Approach",
                            timestamp: "18:00 - 21:30",
                            quality: "Strong",
                            description: "Concrete examples of mentoring and conflict resolution",
                          },
                        ].map((discussion, index) => (
                          <button
                            key={index}
                            className="w-full text-left p-3 bg-white rounded-lg hover:bg-purple-50 transition-colors border border-purple-200"
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-medium text-purple-900 text-sm">{discussion.topic}</span>
                              <div className="flex items-center gap-2">
                                <span
                                  className={`text-xs px-2 py-1 rounded-full ${
                                    discussion.quality === "Outstanding"
                                      ? "bg-green-100 text-green-700"
                                      : discussion.quality === "Excellent"
                                        ? "bg-blue-100 text-blue-700"
                                        : "bg-purple-100 text-purple-700"
                                  }`}
                                >
                                  {discussion.quality}
                                </span>
                                <span className="text-xs text-purple-600">{discussion.timestamp}</span>
                              </div>
                            </div>
                            <div className="text-xs text-purple-700">{discussion.description}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Standout Moments */}
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 sm:p-6 border border-green-100">
                      <h3 className="text-lg font-bold text-gray-900 mb-3 sm:mb-4">AI-Identified Standout Moments</h3>
                      <div className="space-y-4">
                        {[
                          {
                            moment: "Problem-Solving Excellence",
                            time: "14:22",
                            description:
                              "Candidate provided a systematic approach to debugging a complex performance issue, showing methodical thinking",
                          },
                          {
                            moment: "Leadership Insight",
                            time: "19:45",
                            description:
                              "Shared a compelling example of turning around a struggling team member through targeted mentoring",
                          },
                          {
                            moment: "Technical Innovation",
                            time: "8:15",
                            description:
                              "Described an innovative caching strategy that reduced API response time by 60%",
                          },
                        ].map((moment, index) => (
                          <div key={index} className="bg-white rounded-lg p-4 shadow-sm border border-green-200">
                            <div className="flex items-center gap-3 mb-2">
                              <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                                <Star className="w-4 h-4 text-white" />
                              </div>
                              <div>
                                <div className="font-semibold text-green-900 text-sm">{moment.moment}</div>
                                <div className="text-xs text-green-600">Timestamp: {moment.time}</div>
                              </div>
                            </div>
                            <p className="text-sm text-gray-700 ml-11">{moment.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column - 1/3 - Regular Content (no inner scroll) */}
                  <div className="lg:col-span-1 space-y-4 sm:space-y-6">
                    {/* Interview Highlights */}
                    <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200 shadow-sm">
                      <h3 className="text-lg font-bold text-gray-900 mb-3 sm:mb-4">Interview Highlights</h3>
                      <div className="space-y-3">
                        <button className="w-full text-left p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-blue-900 text-sm">Technical Skills</span>
                            <span className="text-xs text-blue-600">2:15 - 5:30</span>
                          </div>
                          <div className="text-xs text-blue-700">Excellent problem-solving demonstration</div>
                        </button>
                        <button className="w-full text-left p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-green-900 text-sm">Customer Scenario</span>
                            <span className="text-xs text-green-600">8:45 - 12:20</span>
                          </div>
                          <div className="text-xs text-green-700">Outstanding de-escalation skills</div>
                        </button>
                        <button className="w-full text-left p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-purple-900 text-sm">Cultural Fit</span>
                            <span className="text-xs text-purple-600">15:10 - 18:45</span>
                          </div>
                          <div className="text-xs text-purple-700">Strong alignment with values</div>
                        </button>
                        <button className="w-full text-left p-3 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-orange-900 text-sm">Questions & Closing</span>
                            <span className="text-xs text-orange-600">19:00 - 22:15</span>
                          </div>
                          <div className="text-xs text-orange-700">Thoughtful questions asked</div>
                        </button>
                      </div>
                    </div>

                    {/* AI Video Analysis */}
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 sm:p-6 border border-green-100">
                      <h3 className="text-lg font-bold text-gray-900 mb-3 sm:mb-4">AI Video Analysis</h3>
                      <div className="space-y-4">
                        <div className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                          <div>
                            <div className="font-semibold text-sm text-gray-900">Body Language</div>
                            <div className="text-xs text-gray-600">
                              Confident posture, good eye contact, engaged throughout
                            </div>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                          <div>
                            <div className="font-semibold text-sm text-gray-900">Voice Analysis</div>
                            <div className="text-xs text-gray-600">
                              Clear articulation, appropriate pace, professional tone
                            </div>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                          <div>
                            <div className="font-semibold text-sm text-gray-900">Engagement Level</div>
                            <div className="text-xs text-gray-600">
                              High engagement, thoughtful responses, active listening
                            </div>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                          <div>
                            <div className="font-semibold text-sm text-gray-900">Authenticity</div>
                            <div className="text-xs text-gray-600">
                              Genuine responses, consistent personality, trustworthy
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Interview Details */}
                    <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200 shadow-sm">
                      <h3 className="text-lg font-bold text-gray-900 mb-3 sm:mb-4">Interview Details</h3>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Interviewed by:</span>
                          <span className="font-medium text-blue-600">AI Interviewer</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Date:</span>
                          <span className="font-medium">{candidate.interviewedOn}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Time:</span>
                          <span className="font-medium">2:30 PM EST</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Platform:</span>
                          <span className="font-medium">Instaploy AI</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Recording Quality:</span>
                          <span className="font-medium text-green-600">HD 1080p</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* RESUME TAB */}
            {activeTab === "resume" && (
              <div className="p-4 sm:p-6 md:p-8">
                {/* Download Button Header */}
                <div className="flex items-center justify-between mb-4 sm:mb-6 md:mb-8">
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Resume & CV</h2>
                  <Button className="bg-slate-800 hover:bg-slate-900 text-white font-semibold px-4 sm:px-6 py-2 sm:py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-700">
                    <svg className="w-4 sm:w-5 h-4 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    Download Resume
                  </Button>
                </div>

                {/* Resume Container */}
                <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
                  {/* Resume Header */}
                  <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white p-4 sm:p-6 md:p-8 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-800/95 to-slate-900/95"></div>
                    <div className="relative z-10 flex items-center gap-4 sm:gap-6">
                      <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-3 sm:border-4 border-white shadow-2xl">
                        <img
                          src={candidate.profileImage || "/placeholder.svg"}
                          alt={candidate.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2 text-white">
                          {candidate.name}
                        </h1>
                        <p className="text-lg sm:text-xl text-slate-300 mb-2 sm:mb-4 font-medium">
                          {candidate.position}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-4 text-sm">
                          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg px-2 sm:px-3 py-1 sm:py-2">
                            <PhoneIcon className="w-3 sm:w-4 h-3 sm:h-4 text-slate-300" />
                            <span>{candidate.phone}</span>
                          </div>
                          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg px-2 sm:px-3 py-1 sm:py-2">
                            <MailIcon className="w-3 sm:w-4 h-3 sm:h-4 text-slate-300" />
                            <span>{candidate.email}</span>
                          </div>
                          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg px-2 sm:px-3 py-1 sm:py-2">
                            <Users className="w-3 sm:w-4 h-3 sm:h-4 text-slate-300" />
                            <span>{candidate.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 sm:p-6 md:p-8 bg-white">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                      {/* Left Column - 2/3 width on desktop, full width on mobile */}
                      <div className="lg:col-span-2 space-y-4 sm:space-y-6 md:space-y-8">
                        <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                          <div className="bg-slate-50 border-b border-slate-200 p-3 sm:p-4">
                            <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2 sm:gap-3">
                              <div className="w-6 sm:w-8 h-6 sm:h-8 bg-slate-700 rounded-lg flex items-center justify-center">
                                <Star className="w-4 sm:w-5 h-4 sm:h-5 text-white" />
                              </div>
                              Summary of Qualifications
                            </h3>
                          </div>
                          <div className="p-4 sm:p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {[
                                "8+ years full-stack development experience",
                                "Led teams of 5-12 developers across multiple projects",
                                "Increased system performance by 40% through optimization",
                                "Delivered 15+ successful product launches on time",
                                "Reduced deployment time by 60% with CI/CD implementation",
                                "Mentored 20+ junior developers with 95% retention rate",
                              ].map((achievement, index) => (
                                <div
                                  key={index}
                                  className="flex items-start gap-3 bg-slate-50 rounded-lg p-3 border border-slate-200"
                                >
                                  <div className="w-2 h-2 bg-slate-600 rounded-full mt-2 flex-shrink-0"></div>
                                  <span className="text-slate-700 text-sm sm:text-base">{achievement}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </section>

                        {/* Professional Summary */}
                        <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                          <div className="bg-slate-50 border-b border-slate-200 p-3 sm:p-4">
                            <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2 sm:gap-3">
                              <div className="w-6 sm:w-8 h-6 sm:h-8 bg-slate-700 rounded-lg flex items-center justify-center">
                                <Users className="w-4 sm:w-5 h-4 sm:h-5 text-white" />
                              </div>
                              Professional Summary
                            </h3>
                          </div>
                          <div className="p-4 sm:p-6">
                            <p className="text-slate-700 leading-relaxed text-sm sm:text-base lg:text-lg">
                              {candidate.bio}
                            </p>
                          </div>
                        </section>

                        <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                          <div className="bg-slate-50 border-b border-slate-200 p-3 sm:p-4">
                            <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2 sm:gap-3">
                              <div className="w-6 sm:w-8 h-6 sm:h-8 bg-slate-700 rounded-lg flex items-center justify-center">
                                <Code className="w-4 sm:w-5 h-4 sm:h-5 text-white" />
                              </div>
                              Key Projects
                            </h3>
                          </div>
                          <div className="p-4 sm:p-6">
                            <div className="space-y-4 sm:space-y-6">
                              {[
                                {
                                  name: "E-commerce Platform Redesign",
                                  description:
                                    "Led complete architectural overhaul of legacy e-commerce system serving 100K+ users",
                                  technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
                                  outcome: "Improved page load times by 65% and increased conversion rates by 23%",
                                  duration: "6 months",
                                },
                                {
                                  name: "Real-time Analytics Dashboard",
                                  description:
                                    "Built comprehensive analytics platform for business intelligence and reporting",
                                  technologies: ["Vue.js", "Python", "Redis", "Docker"],
                                  outcome: "Reduced report generation time from hours to minutes",
                                  duration: "4 months",
                                },
                                {
                                  name: "Microservices Migration",
                                  description:
                                    "Architected and executed migration from monolith to microservices architecture",
                                  technologies: ["Kubernetes", "Go", "MongoDB", "RabbitMQ"],
                                  outcome: "Achieved 99.9% uptime and 40% reduction in deployment time",
                                  duration: "8 months",
                                },
                              ].map((project, index) => (
                                <div
                                  key={index}
                                  className="bg-slate-50 rounded-xl p-4 sm:p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                                >
                                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3 gap-3">
                                    <h4 className="text-lg sm:text-xl font-bold text-slate-900">{project.name}</h4>
                                    <span className="bg-slate-100 text-slate-700 font-semibold px-3 py-1.5 rounded-full text-xs sm:text-sm whitespace-nowrap self-start">
                                      {project.duration}
                                    </span>
                                  </div>
                                  <p className="text-slate-600 mb-4 text-sm sm:text-base">{project.description}</p>
                                  <div className="flex flex-wrap gap-2 mb-4">
                                    {project.technologies.map((tech, techIndex) => (
                                      <span
                                        key={techIndex}
                                        className="bg-blue-100 text-blue-800 px-2 py-1 rounded-md text-xs font-medium"
                                      >
                                        {tech}
                                      </span>
                                    ))}
                                  </div>
                                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                                    <div className="flex items-center gap-2 mb-1">
                                      <TrendingUp className="w-4 h-4 text-green-600" />
                                      <span className="text-sm font-medium text-green-800">Outcome</span>
                                    </div>
                                    <p className="text-green-700 text-sm">{project.outcome}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </section>

                        {/* Work Experience */}
                        <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                          <div className="bg-slate-50 border-b border-slate-200 p-3 sm:p-4">
                            <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2 sm:gap-3">
                              <div className="w-6 sm:w-8 h-6 sm:h-8 bg-slate-700 rounded-lg flex items-center justify-center">
                                <Briefcase className="w-4 sm:w-5 h-4 sm:h-5 text-white" />
                              </div>
                              Work Experience
                            </h3>
                          </div>
                          <div className="p-4 sm:p-6">
                            <div className="space-y-4 sm:space-y-6">
                              {candidate.workExperience?.map((job, index) => (
                                <div key={index} className="relative pl-6 sm:pl-8 pb-4 sm:pb-6">
                                  {/* Timeline dot */}
                                  <div className="absolute left-0 top-2 w-3 sm:w-4 h-3 sm:h-4 bg-slate-600 rounded-full border-2 sm:border-4 border-white shadow-lg ring-1 sm:ring-2 ring-slate-200"></div>
                                  {/* Timeline line */}
                                  {index < candidate.workExperience.length - 1 && (
                                    <div className="absolute left-1.5 sm:left-2 top-5 sm:top-6 w-0.5 h-full bg-slate-300"></div>
                                  )}

                                  <div className="bg-slate-50 rounded-xl p-4 sm:p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3 gap-3 sm:gap-4">
                                      <div className="flex items-center gap-3 sm:gap-4">
                                        <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-lg overflow-hidden border-2 border-white shadow-md ring-1 sm:ring-2 ring-slate-200 flex-shrink-0">
                                          <img
                                            src="/placeholder.svg?height=48&width=48&text=Logo"
                                            alt={job.company}
                                            className="w-full h-full object-cover"
                                          />
                                        </div>
                                        <div className="min-w-0">
                                          <h4 className="text-lg sm:text-xl font-bold text-slate-900 leading-tight">
                                            {job.position}
                                          </h4>
                                          <p className="text-base sm:text-lg font-semibold text-slate-600">
                                            {job.company}
                                          </p>
                                        </div>
                                      </div>
                                      <span className="bg-slate-100 text-slate-700 font-semibold px-3 sm:px-4 py-1.5 sm:py-2 shadow-sm border border-slate-200 rounded-full text-xs sm:text-sm whitespace-nowrap self-start">
                                        {job.duration}
                                      </span>
                                    </div>
                                    <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                                      {job.description}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </section>

                        {/* Languages Section */}
                        <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                          <div className="bg-slate-50 border-b border-slate-200 p-4">
                            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                              <div className="w-8 h-8 bg-slate-700 rounded-lg flex items-center justify-center">
                                <MessageSquare className="w-5 h-5 text-white" />
                              </div>
                              Languages
                            </h3>
                          </div>
                          <div className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {["English (Native)", "Spanish (Professional)", "French (Conversational)"].map(
                                (language, index) => {
                                  const [lang, level] = language.split(" (")
                                  const cleanLevel = level?.replace(")", "") || "Native"
                                  const proficiency =
                                    cleanLevel === "Native"
                                      ? 100
                                      : cleanLevel === "Professional"
                                        ? 85
                                        : cleanLevel === "Conversational"
                                          ? 65
                                          : 50

                                  return (
                                    <div
                                      key={index}
                                      className="bg-slate-50 rounded-xl p-4 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                                    >
                                      <div className="flex items-center justify-between mb-3">
                                        <span className="font-semibold text-slate-800 flex items-center gap-2">
                                          <div className="w-6 h-6 bg-slate-600 rounded-full flex items-center justify-center">
                                            <MessageSquare className="w-3 h-3 text-white" />
                                          </div>
                                          {lang}
                                        </span>
                                        <span className="text-sm font-medium text-slate-600 bg-slate-100 px-2 py-1 rounded-full border border-slate-200">
                                          {cleanLevel}
                                        </span>
                                      </div>
                                      <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                                        <div
                                          className="bg-slate-600 h-3 rounded-full transition-all duration-1000 shadow-sm"
                                          style={{ width: `${proficiency}%` }}
                                        ></div>
                                      </div>
                                    </div>
                                  )
                                },
                              )}
                            </div>
                          </div>
                        </section>

                        {/* Awards Section */}
                        <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                          <div className="bg-slate-50 border-b border-slate-200 p-4">
                            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                              <div className="w-8 h-8 bg-slate-700 rounded-lg flex items-center justify-center">
                                <Award className="w-5 h-5 text-white" />
                              </div>
                              Awards & Recognition
                            </h3>
                          </div>
                          <div className="p-6">
                            <div className="space-y-4">
                              {[
                                {
                                  title: "Employee of the Year",
                                  organization: "TechCorp Inc.",
                                  year: "2023",
                                  description: "Recognized for outstanding performance and leadership",
                                },
                                {
                                  title: "Innovation Award",
                                  organization: "StartupXYZ",
                                  year: "2020",
                                  description: "For developing breakthrough performance optimization solution",
                                },
                                {
                                  title: "Team Leadership Excellence",
                                  organization: "TechCorp Inc.",
                                  year: "2022",
                                  description: "Outstanding mentorship and team development achievements",
                                },
                              ].map((award, index) => (
                                <div
                                  key={index}
                                  className="bg-slate-50 rounded-xl p-4 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                                >
                                  <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center shadow-md">
                                      <Award className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="flex-1">
                                      <h4 className="font-bold text-slate-900 text-lg">{award.title}</h4>
                                      <p className="text-slate-600 font-medium">
                                        {award.organization} • {award.year}
                                      </p>
                                      <p className="text-slate-700 mt-2">{award.description}</p>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </section>
                      </div>

                      {/* Right Column - 1/3 width */}
                      <div className="lg:col-span-1 space-y-4 sm:space-y-6 md:space-y-8">
                        <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                          <div className="bg-slate-50 border-b border-slate-200 p-4">
                            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                              <div className="w-8 h-8 bg-slate-700 rounded-lg flex items-center justify-center">
                                <ExternalLink className="w-5 h-5 text-white" />
                              </div>
                              Portfolio & Links
                            </h3>
                          </div>
                          <div className="p-6">
                            <div className="space-y-3">
                              {[
                                {
                                  name: "GitHub Profile",
                                  url: "github.com/sarahchen",
                                  icon: <Code className="w-4 h-4" />,
                                  color: "bg-gray-100 text-gray-800 hover:bg-gray-200",
                                },
                                {
                                  name: "LinkedIn",
                                  url: "linkedin.com/in/sarahchen",
                                  icon: <Users className="w-4 h-4" />,
                                  color: "bg-blue-100 text-blue-800 hover:bg-blue-200",
                                },
                                {
                                  name: "Personal Website",
                                  url: "sarahchen.dev",
                                  icon: <Globe className="w-4 h-4" />,
                                  color: "bg-green-100 text-green-800 hover:bg-green-200",
                                },
                                {
                                  name: "Technical Blog",
                                  url: "medium.com/@sarahchen",
                                  icon: <FileText className="w-4 h-4" />,
                                  color: "bg-purple-100 text-purple-800 hover:bg-purple-200",
                                },
                              ].map((link, index) => (
                                <a
                                  key={index}
                                  href={`https://${link.url}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={`flex items-center gap-3 p-3 rounded-lg border border-slate-200 shadow-sm transition-all ${link.color}`}
                                >
                                  {link.icon}
                                  <div className="flex-1">
                                    <div className="font-medium">{link.name}</div>
                                    <div className="text-sm opacity-75">{link.url}</div>
                                  </div>
                                  <ExternalLink className="w-4 h-4 opacity-50" />
                                </a>
                              ))}
                            </div>
                          </div>
                        </section>

                        <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                          <div className="bg-slate-50 border-b border-slate-200 p-4">
                            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                              <div className="w-8 h-8 bg-slate-700 rounded-lg flex items-center justify-center">
                                <Settings className="w-5 h-5 text-white" />
                              </div>
                              Technical Proficiencies
                            </h3>
                          </div>
                          <div className="p-6">
                            <div className="space-y-4">
                              {[
                                {
                                  category: "Languages",
                                  items: ["JavaScript", "TypeScript", "Python", "Go", "Java"],
                                },
                                {
                                  category: "Frontend",
                                  items: ["React", "Vue.js", "Next.js", "Tailwind CSS", "SASS"],
                                },
                                {
                                  category: "Backend",
                                  items: ["Node.js", "Express", "Django", "PostgreSQL", "MongoDB"],
                                },
                                {
                                  category: "DevOps",
                                  items: ["Docker", "Kubernetes", "AWS", "CI/CD", "Terraform"],
                                },
                                {
                                  category: "Tools",
                                  items: ["Git", "Jira", "Figma", "Postman", "VS Code"],
                                },
                              ].map((category, index) => (
                                <div key={index} className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                                  <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                                    <div className="w-2 h-2 bg-slate-600 rounded-full"></div>
                                    {category.category}
                                  </h4>
                                  <div className="flex flex-wrap gap-2">
                                    {category.items.map((item, itemIndex) => (
                                      <span
                                        key={itemIndex}
                                        className="bg-white text-slate-700 px-2 py-1 rounded-md text-sm border border-slate-200 shadow-sm"
                                      >
                                        {item}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </section>

                        {/* Core Skills */}
                        <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                          <div className="bg-slate-50 border-b border-slate-200 p-4">
                            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                              <div className="w-8 h-8 bg-slate-700 rounded-lg flex items-center justify-center">
                                <Target className="w-5 h-5 text-white" />
                              </div>
                              Core Skills
                            </h3>
                          </div>
                          <div className="p-6">
                            <div className="space-y-3">
                              {candidate.skills?.map((skill, index) => (
                                <div
                                  key={index}
                                  className="flex items-center bg-slate-50 rounded-lg p-3 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                                >
                                  <span className="font-medium text-slate-800 flex items-center gap-2">
                                    <div className="w-2 h-2 bg-slate-600 rounded-full"></div>
                                    {skill}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </section>

                        {/* Education */}
                        <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                          <div className="bg-slate-50 border-b border-slate-200 p-4">
                            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                              <div className="w-8 h-8 bg-slate-700 rounded-lg flex items-center justify-center">
                                <Briefcase className="w-5 h-5 text-white" />
                              </div>
                              Education
                            </h3>
                          </div>
                          <div className="p-6">
                            <div className="space-y-4">
                              {candidate.education?.map((edu, index) => (
                                <div
                                  key={index}
                                  className="bg-slate-50 rounded-xl p-4 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                                >
                                  <h4 className="font-bold text-slate-900 text-lg leading-tight">{edu.degree}</h4>
                                  <p className="text-slate-600 font-medium">
                                    {edu.school} • {edu.year}
                                  </p>
                                  {edu.gpa && (
                                    <p className="text-slate-700 mt-1">
                                      <span className="font-medium">GPA:</span> {edu.gpa}
                                    </p>
                                  )}
                                  {edu.focus && <p className="text-slate-700 mt-2 italic text-sm">{edu.focus}</p>}
                                </div>
                              ))}
                            </div>
                          </div>
                        </section>

                        {/* Certifications */}
                        <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                          <div className="bg-slate-50 border-b border-slate-200 p-4">
                            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                              <div className="w-8 h-8 bg-slate-700 rounded-lg flex items-center justify-center">
                                <Shield className="w-5 h-5 text-white" />
                              </div>
                              Certifications
                            </h3>
                          </div>
                          <div className="p-6">
                            <div className="space-y-3">
                              {candidate.certifications?.map((cert, index) => (
                                <div
                                  key={index}
                                  className="flex items-center gap-3 bg-slate-50 rounded-lg p-3 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                                >
                                  <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center shadow-md">
                                    <Shield className="w-4 h-4 text-white" />
                                  </div>
                                  <span className="font-medium text-slate-800">{cert}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </section>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SKILLS MATRIX TAB */}
            {activeTab === "skills" && (
              <div className="p-4 md:p-8">
                <div className="max-w-7xl mx-auto">
                  {/* Header */}
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Skills Matrix</h2>
                    <p className="text-gray-600">Comprehensive evaluation of candidate capabilities</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Resume Analysis */}
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <div className="w-6 h-6 bg-blue-500 rounded-lg flex items-center justify-center">
                          <FileText className="w-4 h-4 text-white" />
                        </div>
                        Resume Analysis
                      </h3>

                      <div className="space-y-4">
                        <div className="bg-white rounded-lg p-4 shadow-sm">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-gray-800">Career Progression</span>
                            <span className="text-sm font-semibold text-green-600 bg-green-100 px-2 py-1 rounded-full">
                              Strong
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">
                            Consistent advancement from developer to senior roles with increasing responsibilities
                          </p>
                        </div>

                        <div className="bg-white rounded-lg p-4 shadow-sm">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-gray-800">Experience Relevance</span>
                            <span className="text-sm font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                              Excellent
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">
                            8+ years directly relevant experience in full-stack development and team leadership
                          </p>
                        </div>

                        <div className="bg-white rounded-lg p-4 shadow-sm">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-gray-800">Employment Stability</span>
                            <span className="text-sm font-semibold text-green-600 bg-green-100 px-2 py-1 rounded-full">
                              Stable
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">
                            Average tenure of 3+ years per role, showing commitment and growth
                          </p>
                        </div>

                        <div className="bg-white rounded-lg p-4 shadow-sm">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-gray-800">Skill Breadth</span>
                            <span className="text-sm font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                              Comprehensive
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">
                            Full-stack capabilities with modern technologies and cloud platforms
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Interview Performance Validation */}
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <div className="w-6 h-6 bg-green-500 rounded-lg flex items-center justify-center">
                          <Video className="w-4 h-4 text-white" />
                        </div>
                        Interview Performance
                      </h3>

                      <div className="space-y-4">
                        <div className="bg-white rounded-lg p-4 shadow-sm">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-gray-800">Knowledge Demonstration</span>
                            <span className="text-sm font-semibold text-green-600 bg-green-100 px-2 py-1 rounded-full">
                              Validated
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">
                            Successfully explained complex technical concepts with practical examples
                          </p>
                        </div>

                        <div className="bg-white rounded-lg p-4 shadow-sm">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-gray-800">Problem-Solving Approach</span>
                            <span className="text-sm font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                              Systematic
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">
                            Demonstrated structured thinking and methodical approach to challenges
                          </p>
                        </div>

                        <div className="bg-white rounded-lg p-4 shadow-sm">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-gray-800">Communication Quality</span>
                            <span className="text-sm font-semibold text-green-600 bg-green-100 px-2 py-1 rounded-full">
                              Excellent
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">
                            Clear articulation and professional presentation throughout interview
                          </p>
                        </div>

                        <div className="bg-white rounded-lg p-4 shadow-sm">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-gray-800">Learning Trajectory</span>
                            <span className="text-sm font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                              Growth-Oriented
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">
                            Shows continuous learning and adaptation to new technologies and methodologies
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Skills Assessment Table - Mobile Optimized */}
                  <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="bg-gray-50 border-b border-gray-200 p-4">
                      <h3 className="text-xl font-bold text-gray-900">Skills Assessment Summary</h3>
                    </div>

                    {/* Desktop Table View */}
                    <div className="hidden md:block overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                          <tr>
                            <th className="text-left py-3 px-4 font-semibold text-gray-900">Skill Category</th>
                            <th className="text-left py-3 px-4 font-semibold text-gray-900">Assessment</th>
                            <th className="text-left py-3 px-4 font-semibold text-gray-900">Evidence</th>
                            <th className="text-left py-3 px-4 font-semibold text-gray-900">Level</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {[
                            {
                              category: "Technical Expertise",
                              assessment: "Advanced proficiency demonstrated",
                              evidence: "Detailed architecture explanations",
                              level: "Advanced",
                              levelColor: "bg-green-100 text-green-700",
                            },
                            {
                              category: "Problem Solving",
                              assessment: "Systematic approach shown",
                              evidence: "Real-world examples provided",
                              level: "Strong",
                              levelColor: "bg-blue-100 text-blue-700",
                            },
                            {
                              category: "Communication",
                              assessment: "Clear and professional",
                              evidence: "Articulate responses",
                              level: "Excellent",
                              levelColor: "bg-green-100 text-green-700",
                            },
                            {
                              category: "Leadership",
                              assessment: "Mentoring experience evident",
                              evidence: "Team development examples",
                              level: "Strong",
                              levelColor: "bg-blue-100 text-blue-700",
                            },
                          ].map((skill, index) => (
                            <tr key={index} className="hover:bg-gray-50">
                              <td className="py-4 px-4 font-medium text-gray-900">{skill.category}</td>
                              <td className="py-4 px-4 text-gray-700">{skill.assessment}</td>
                              <td className="py-4 px-4 text-gray-600">{skill.evidence}</td>
                              <td className="py-4 px-4">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${skill.levelColor}`}>
                                  {skill.level}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Mobile Card View */}
                    <div className="md:hidden p-4 space-y-4">
                      {[
                        {
                          category: "Technical Expertise",
                          assessment: "Advanced proficiency demonstrated",
                          evidence: "Detailed architecture explanations",
                          level: "Advanced",
                          levelColor: "bg-green-100 text-green-700",
                        },
                        {
                          category: "Problem Solving",
                          assessment: "Systematic approach shown",
                          evidence: "Real-world examples provided",
                          level: "Strong",
                          levelColor: "bg-blue-100 text-blue-700",
                        },
                        {
                          category: "Communication",
                          assessment: "Clear and professional",
                          evidence: "Articulate responses",
                          level: "Excellent",
                          levelColor: "bg-green-100 text-green-700",
                        },
                        {
                          category: "Leadership",
                          assessment: "Mentoring experience evident",
                          evidence: "Team development examples",
                          level: "Strong",
                          levelColor: "bg-blue-100 text-blue-700",
                        },
                      ].map((skill, index) => (
                        <div key={index} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-gray-900">{skill.category}</h4>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${skill.levelColor}`}>
                              {skill.level}
                            </span>
                          </div>
                          <p className="text-sm text-gray-700 mb-1">{skill.assessment}</p>
                          <p className="text-xs text-gray-600">{skill.evidence}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* REFERENCES TAB */}
            {activeTab === "references" && (
              <div className="p-4 md:p-8">
                <div className="max-w-7xl mx-auto">
                  {/* Header */}
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">References</h2>
                    <p className="text-gray-600">Professional references and verification status</p>
                  </div>

                  {/* References Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      {
                        name: "Michael Rodriguez",
                        position: "Engineering Manager",
                        company: "TechCorp Inc.",
                        relationship: "Direct Manager",
                        phone: "+1 (555) 987-6543",
                        email: "m.rodriguez@techcorp.com",
                        workPeriod: "2021 - Present",
                        verified: true,
                        verifiedDate: "March 10, 2024",
                        avatar: "/placeholder.svg?height=60&width=60&text=MR",
                      },
                      {
                        name: "Jennifer Kim",
                        position: "Senior Product Manager",
                        company: "TechCorp Inc.",
                        relationship: "Cross-functional Colleague",
                        phone: "+1 (555) 456-7890",
                        email: "j.kim@techcorp.com",
                        workPeriod: "2021 - Present",
                        verified: true,
                        verifiedDate: "March 12, 2024",
                        avatar: "/placeholder.svg?height=60&width=60&text=JK",
                      },
                      {
                        name: "David Chen",
                        position: "CTO",
                        company: "StartupXYZ",
                        relationship: "Former Manager",
                        phone: "+1 (555) 234-5678",
                        email: "d.chen@startupxyz.com",
                        workPeriod: "2018 - 2021",
                        verified: false,
                        verifiedDate: null,
                        avatar: "/placeholder.svg?height=60&width=60&text=DC",
                      },
                    ].map((reference, index) => (
                      <div
                        key={index}
                        className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                      >
                        {/* Verification Status */}
                        <div className="flex items-center justify-between mb-4">
                          {reference.verified ? (
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                                <CheckCircle className="w-4 h-4 text-white" />
                              </div>
                              <span className="text-sm font-medium text-green-700">Verified</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                                <ClockIcon className="w-4 h-4 text-white" />
                              </div>
                              <span className="text-sm font-medium text-yellow-700">Pending</span>
                            </div>
                          )}
                          {reference.verified && reference.verifiedDate && (
                            <div className="text-right">
                              <div className="text-xs text-gray-500">Verified on</div>
                              <div className="text-xs font-medium text-gray-700">{reference.verifiedDate}</div>
                              <div className="text-xs text-gray-400">2:30 PM EST</div>
                            </div>
                          )}
                        </div>

                        {/* Reference Info */}
                        <div className="flex items-start gap-4 mb-4">
                          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gray-200">
                            <img
                              src={reference.avatar || "/placeholder.svg"}
                              alt={reference.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-gray-900 text-lg">{reference.name}</h3>
                            <p className="text-gray-600 font-medium">{reference.position}</p>
                            <p className="text-gray-500 text-sm">{reference.company}</p>
                          </div>
                        </div>

                        {/* Employment Period */}
                        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-700">Employment Period</span>
                            <span className="text-sm text-gray-600">{reference.workPeriod}</span>
                          </div>
                        </div>

                        {/* Relationship */}
                        <div className="mb-4">
                          <span className="text-sm font-medium text-gray-700">Relationship: </span>
                          <span className="text-sm text-gray-600">{reference.relationship}</span>
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2 text-gray-600">
                            <PhoneIcon className="w-4 h-4" />
                            <span>{reference.phone}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <MailIcon className="w-4 h-4" />
                            <span>{reference.email}</span>
                          </div>
                        </div>

                        {/* Action Button */}
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          {reference.verified ? (
                            <button className="w-full bg-green-50 text-green-700 py-2 px-4 rounded-lg text-sm font-medium hover:bg-green-100 transition-colors">
                              View Verification Details
                            </button>
                          ) : (
                            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                              Request Verification
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* MESSAGES TAB */}
            {activeTab === "messages" && (
              <div className="p-4 md:p-8">
                <div className="max-w-7xl mx-auto">
                  {/* Header */}
                  <div className="text-center mb-8"></div>

                  {/* Chat Interface */}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden h-[600px] flex">
                    {/* Sidebar - Chat Rooms */}
                    <div className="w-80 border-r border-gray-200 flex flex-col">
                      <div className="p-4 border-b border-gray-200 bg-gray-50">
                        <h3 className="font-semibold text-gray-900">Chat Rooms</h3>
                      </div>

                      <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {/* Company Team Chat Room */}
                        <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md">
                              <Building2 className="w-5 h-5 text-white" />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold text-gray-900">Company Team</h4>
                              <p className="text-sm text-gray-600">Internal discussion</p>
                            </div>
                            <ChevronRight className="w-4 h-4 text-gray-400" />
                          </div>

                          {/* Participant Avatars */}
                          <div className="flex items-center gap-2">
                            <div className="flex -space-x-2">
                              {[
                                { name: "John Doe", avatar: "/placeholder.svg?height=24&width=24&text=JD" },
                                { name: "Maria Kim", avatar: "/placeholder.svg?height=24&width=24&text=MK" },
                                { name: "Alex Lee", avatar: "/placeholder.svg?height=24&width=24&text=AL" },
                              ].map((participant, idx) => (
                                <div key={idx} className="relative group">
                                  <div className="w-6 h-6 rounded-full border-2 border-white overflow-hidden">
                                    <img
                                      src={participant.avatar || "/placeholder.svg"}
                                      alt={participant.name}
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                  <div className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full border border-white"></div>
                                </div>
                              ))}
                            </div>
                            <span className="text-xs text-gray-500">3 members</span>
                          </div>
                        </div>

                        {/* Direct Candidate Chat */}
                        <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200">
                              <img
                                src={candidate.profileImage || "/placeholder.svg"}
                                alt={candidate.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold text-gray-900">Sarah Chen</h4>
                              <p className="text-sm text-gray-600">Direct conversation</p>
                            </div>
                            <ChevronRight className="w-4 h-4 text-gray-400" />
                          </div>

                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-xs text-gray-500">Online</span>
                          </div>
                        </div>

                        {/* Instaploy Support Chat */}
                        <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-md">
                              <Headphones className="w-5 h-5 text-white" />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold text-gray-900">Instaploy Support</h4>
                              <p className="text-sm text-gray-600">Get help with candidate</p>
                            </div>
                            <ChevronRight className="w-4 h-4 text-gray-400" />
                          </div>

                          <div className="flex items-center gap-2">
                            <div className="flex -space-x-2">
                              <div className="w-6 h-6 rounded-full border-2 border-white overflow-hidden bg-blue-500 flex items-center justify-center">
                                <span className="text-xs text-white font-bold">S</span>
                              </div>
                            </div>
                            <span className="text-xs text-gray-500">Support team</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Main Chat Area */}
                    <div className="flex-1 flex flex-col">
                      {/* Chat Header */}
                      <div className="p-4 border-b border-gray-200 bg-gray-50">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
                            <Building2 className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">Company Team</h3>
                            <p className="text-sm text-gray-600">3 members • 2 online</p>
                          </div>
                        </div>
                      </div>

                      {/* Messages */}
                      <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {[
                          {
                            sender: "John Doe",
                            message:
                              "I just finished reviewing Sarah's technical assessment. Really impressed with her architecture approach.",
                            time: "10:30 AM",
                            avatar: "/placeholder.svg?height=32&width=32&text=JD",
                            bgColor: "bg-blue-50",
                          },
                          {
                            sender: "Maria Kim",
                            message:
                              "Agreed! Her problem-solving methodology was excellent. The way she broke down the microservices challenge was spot on.",
                            time: "10:32 AM",
                            avatar: "/placeholder.svg?height=32&width=32&text=MK",
                            bgColor: "bg-green-50",
                          },
                          {
                            sender: "Alex Lee",
                            message:
                              "Should we move forward with the final interview round? I think she's a strong candidate for the senior role.",
                            time: "10:35 AM",
                            avatar: "/placeholder.svg?height=32&width=32&text=AL",
                            bgColor: "bg-purple-50",
                          },
                        ].map((msg, index) => (
                          <div key={index} className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white shadow-sm">
                              <img
                                src={msg.avatar || "/placeholder.svg"}
                                alt={msg.sender}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-medium text-gray-900 text-sm">{msg.sender}</span>
                                <span className="text-xs text-gray-500">{msg.time}</span>
                              </div>
                              <div className={`${msg.bgColor} rounded-lg p-3 shadow-sm border border-gray-100`}>
                                <p className="text-sm text-gray-800">{msg.message}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Message Input */}
                      <div className="p-4 border-t border-gray-200 bg-gray-50">
                        <div className="flex items-center gap-3">
                          <input
                            type="text"
                            placeholder="Type your message..."
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                          <button className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors">
                            <Send className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* NOTES TAB */}
            {activeTab === "notes" && (
              <div className="p-4 md:p-8">
                <div className="max-w-7xl mx-auto">
                  {/* Header */}
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Notes</h2>
                    <p className="text-gray-600">Team notes and observations about the candidate</p>
                  </div>

                  {/* Add Note Form */}
                  <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm mb-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Note</h3>
                    <div className="space-y-4">
                      <textarea
                        placeholder="Write your note about the candidate..."
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                        rows={4}
                      />
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Users className="w-4 h-4" />
                          <span>Note will be visible to all team members</span>
                        </div>
                        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                          <Plus className="w-4 h-4" />
                          Add Note
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Notes List */}
                  <div className="space-y-6">
                    {[
                      {
                        author: "John Doe",
                        role: "Engineering Manager",
                        avatar: "/placeholder.svg?height=40&width=40&text=JD",
                        timestamp: "March 15, 2024 at 2:30 PM",
                        note: "Sarah demonstrated exceptional technical depth during our architecture discussion. Her approach to microservices design shows real-world experience and thoughtful consideration of scalability challenges.",
                      },
                      {
                        author: "Maria Kim",
                        role: "Senior Product Manager",
                        avatar: "/placeholder.svg?height=40&width=40&text=MK",
                        timestamp: "March 15, 2024 at 3:45 PM",
                        note: "Really impressed with how Sarah handled the product requirements discussion. She asked insightful questions about user needs and showed great product sense. Would be a valuable addition to cross-functional teams.",
                      },
                      {
                        author: "Alex Lee",
                        role: "Tech Lead",
                        avatar: "/placeholder.svg?height=40&width=40&text=AL",
                        timestamp: "March 16, 2024 at 9:15 AM",
                        note: "Follow-up on technical assessment: Sarah's code quality is excellent. Clean, well-documented, and follows best practices. Her testing approach is thorough and shows attention to edge cases.",
                      },
                    ].map((note, index) => (
                      <div
                        key={index}
                        className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200">
                            <img
                              src={note.avatar || "/placeholder.svg"}
                              alt={note.author}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-semibold text-gray-900">{note.author}</h4>
                              <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
                                {note.role}
                              </span>
                            </div>
                            <p className="text-sm text-gray-500 mb-3">{note.timestamp}</p>
                            <p className="text-gray-700 leading-relaxed">{note.note}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {/* INTERVIEW TAB */}
            {activeTab === "interview" && (
              <div className="p-6 space-y-8">
                <div className="border-b border-gray-200 pb-4">
                  <h2 className="text-xl font-semibold text-gray-900">Interview Management</h2>
                  <p className="text-sm text-gray-600 mt-1">Choose the appropriate design based on interview type</p>
                </div>

                <div className="space-y-6">
                  {/* Interview Status Header */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <CalendarIcon className="w-8 h-8 text-blue-600" />
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">Zoom Interview Requested</h3>
                          <p className="text-sm text-gray-600 mt-1">Invite expiring in 4 days</p>
                        </div>
                      </div>
                      <button className="p-2 text-gray-400 hover:text-gray-600">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Status Buttons */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {/* Invited Stage */}
                      <div
                        className="flex items-center gap-2 cursor-pointer"
                        onClick={() => setInterviewStage("invited")}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-xs ${
                            interviewStage === "invited" ? "bg-blue-600 text-white" : "bg-gray-300 text-gray-600"
                          }`}
                        >
                          1
                        </div>
                        <span
                          className={`text-sm font-medium ${
                            interviewStage === "invited" ? "text-gray-900" : "text-gray-500"
                          }`}
                        >
                          Invited
                        </span>
                      </div>

                      {/* Progress Line */}
                      <div className="w-16 h-1 bg-gray-200 rounded-full">
                        <div
                          className="h-1 bg-blue-600 rounded-full transition-all duration-300"
                          style={{ width: interviewStage === "invited" ? "0%" : "100%" }}
                        ></div>
                      </div>

                      {/* Scheduled Stage */}
                      <div
                        className="flex items-center gap-2 cursor-pointer"
                        onClick={() => setInterviewStage("scheduled")}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-xs ${
                            interviewStage === "scheduled" ? "bg-blue-600 text-white" : "bg-gray-300 text-gray-600"
                          }`}
                        >
                          2
                        </div>
                        <span
                          className={`text-sm font-medium ${
                            interviewStage === "scheduled" ? "text-gray-900" : "text-gray-500"
                          }`}
                        >
                          Scheduled
                        </span>
                      </div>

                      {/* Progress Line */}
                      <div className="w-16 h-1 bg-gray-200 rounded-full">
                        <div
                          className="h-1 bg-blue-600 rounded-full transition-all duration-300"
                          style={{ width: interviewStage === "ready" ? "100%" : "0%" }}
                        ></div>
                      </div>

                      {/* Ready to Join Stage */}
                      <div
                        className="flex items-center gap-2 cursor-pointer"
                        onClick={() => setInterviewStage("ready")}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-xs ${
                            interviewStage === "ready" ? "bg-blue-600 text-white" : "bg-gray-300 text-gray-600"
                          }`}
                        >
                          3
                        </div>
                        <span
                          className={`text-sm font-medium ${interviewStage === "ready" ? "text-gray-900" : "text-gray-500"}`}
                        >
                          Ready to Join
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      className={`px-4 py-2 border rounded-lg text-sm font-medium ${
                        interviewStage === "invited"
                          ? "border-green-600 text-green-600 hover:bg-green-50"
                          : "border-green-600 text-green-600 hover:bg-green-50"
                      }`}
                    >
                      {interviewStage === "invited" ? "Resend Interview Request" : "Reschedule Interview"}
                    </button>
                    <button className="px-4 py-2 border border-red-600 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50">
                      {interviewStage === "invited" ? "Cancel Interview Request" : "Cancel Interview"}
                    </button>
                    <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-50">
                      Invite Participants
                    </button>
                  </div>

                  {/* Interview History */}
                  <div className="space-y-4">
                    {interviewStage === "ready" ? (
                      <>
                        {/* Scheduled Interview Details */}
                        <div className="flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                          <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <CalendarIcon className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="inline-block px-2 py-1 bg-green-600 text-white text-xs font-medium rounded">
                                    Ready to Join
                                  </span>
                                  <span className="text-sm text-gray-600">2 hours ago</span>
                                </div>
                                <p className="text-sm text-gray-800 mt-1">
                                  Interview scheduled for tomorrow at 2:00 PM
                                </p>
                                <div className="text-xs text-gray-600 mt-1">
                                  <div>Date: December 19, 2024</div>
                                  <div>Time: 2:00 PM - 3:00 PM EST</div>
                                  <div>Platform: Zoom</div>
                                </div>
                              </div>
                              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2">
                                <Video className="w-4 h-4" />
                                Join Interview
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Previous History */}
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <MailIcon className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="inline-block px-2 py-1 bg-blue-600 text-white text-xs font-medium rounded">
                                Invited
                              </span>
                              <span className="text-sm text-gray-600">just now</span>
                            </div>
                            <p className="text-sm text-gray-800 mt-1">Hi, You're invited to Zoom interview</p>
                            <div className="text-xs text-gray-600 mt-1">
                              <div>Slots: Calendar</div>
                              <div>Expiry: 08/22/2025 12:15 AM</div>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <MailIcon className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="inline-block px-2 py-1 bg-blue-600 text-white text-xs font-medium rounded">
                              Invited
                            </span>
                            <span className="text-sm text-gray-600">just now</span>
                          </div>
                          <p className="text-sm text-gray-800 mt-1">Hi, You're invited to Zoom interview</p>
                          <div className="text-xs text-gray-600 mt-1">
                            <div>Slots: Calendar</div>
                            <div>Expiry: 08/22/2025 12:15 AM</div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-6 border-t border-gray-200 pt-8">
                  {/* Interview Status Header */}
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <MapPinIcon className="w-8 h-8 text-green-600" />
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">In-Person Interview Requested</h3>
                          <p className="text-sm text-gray-600">Response required within 4 days</p>
                        </div>
                      </div>
                      <button className="p-2 text-gray-400 hover:text-gray-600">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Status Buttons */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {/* Invited Stage */}
                      <div
                        className="flex items-center gap-2 cursor-pointer"
                        onClick={() => setInPersonStage("invited")}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-xs ${
                            inPersonStage === "invited" ? "bg-green-600 text-white" : "bg-gray-300 text-gray-600"
                          }`}
                        >
                          1
                        </div>
                        <span
                          className={`text-sm font-medium ${
                            inPersonStage === "invited" ? "text-gray-900" : "text-gray-500"
                          }`}
                        >
                          Invited
                        </span>
                      </div>

                      {/* Progress Line */}
                      <div className="w-16 h-1 bg-gray-200 rounded-full">
                        <div
                          className="h-1 bg-green-600 rounded-full transition-all duration-300"
                          style={{ width: inPersonStage === "invited" ? "0%" : "100%" }}
                        ></div>
                      </div>

                      {/* Confirmed Stage */}
                      <div
                        className="flex items-center gap-2 cursor-pointer"
                        onClick={() => setInPersonStage("confirmed")}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-xs ${
                            inPersonStage === "confirmed" ? "bg-green-600 text-white" : "bg-gray-300 text-gray-600"
                          }`}
                        >
                          2
                        </div>
                        <span
                          className={`text-sm font-medium ${
                            inPersonStage === "confirmed" ? "text-gray-900" : "text-gray-500"
                          }`}
                        >
                          Confirmed
                        </span>
                      </div>

                      {/* Progress Line */}
                      <div className="w-16 h-1 bg-gray-200 rounded-full">
                        <div
                          className="h-1 bg-green-600 rounded-full transition-all duration-300"
                          style={{ width: inPersonStage === "ready" ? "100%" : "0%" }}
                        ></div>
                      </div>

                      {/* Ready to Meet Stage */}
                      <div className="flex items-center gap-2 cursor-pointer" onClick={() => setInPersonStage("ready")}>
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-xs ${
                            inPersonStage === "ready" ? "bg-green-600 text-white" : "bg-gray-300 text-gray-600"
                          }`}
                        >
                          3
                        </div>
                        <span
                          className={`text-sm font-medium ${
                            inPersonStage === "ready" ? "text-gray-900" : "text-gray-500"
                          }`}
                        >
                          Ready to Meet
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      className={`px-4 py-2 border rounded-lg text-sm font-medium ${
                        inPersonStage === "invited"
                          ? "border-green-600 text-green-600 hover:bg-green-50"
                          : "border-green-600 text-green-600 hover:bg-green-50"
                      }`}
                    >
                      {inPersonStage === "invited" ? "Resend Interview Request" : "Reschedule Interview"}
                    </button>
                    <button className="px-4 py-2 border border-red-600 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50">
                      {inPersonStage === "invited" ? "Cancel Interview Request" : "Cancel Interview"}
                    </button>
                    <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-50">
                      Send Location Details
                    </button>
                  </div>

                  {/* Interview History */}
                  <div className="space-y-4">
                    {inPersonStage === "ready" ? (
                      <>
                        {/* Confirmed Interview Details */}
                        <div className="flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                          <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <MapPinIcon className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="inline-block px-2 py-1 bg-green-600 text-white text-xs font-medium rounded">
                                    Ready to Meet
                                  </span>
                                  <span className="text-sm text-gray-600">Today at 2:00 PM</span>
                                </div>
                                <p className="text-sm text-gray-800 mt-1">Interview confirmed and ready to proceed</p>
                                <div className="text-xs text-gray-600 mt-1">
                                  <div>Location: 123 Business Ave, Suite 400, New York, NY 10001</div>
                                  <div>Duration: 60 minutes</div>
                                  <div>Interviewer: Sarah Johnson, HR Manager</div>
                                </div>
                              </div>
                              <button className="px-3 py-1 bg-green-600 text-white text-xs font-medium rounded hover:bg-green-700">
                                View Location
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Previous History */}
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <MailIcon className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="inline-block px-2 py-1 bg-green-600 text-white text-xs font-medium rounded">
                                Invited
                              </span>
                              <span className="text-sm text-gray-600">just now</span>
                            </div>
                            <p className="text-sm text-gray-800 mt-1">Hi, You're invited for an in-person interview</p>
                            <div className="text-xs text-gray-600 mt-1">
                              <div>Location: 123 Business Ave, Suite 400, New York, NY 10001</div>
                              <div>Available Slots: Calendar selection required</div>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <MapPinIcon className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="inline-block px-2 py-1 bg-green-600 text-white text-xs font-medium rounded">
                              Invited
                            </span>
                            <span className="text-sm text-gray-600">just now</span>
                          </div>
                          <p className="text-sm text-gray-800 mt-1">Hi, You're invited for an in-person interview</p>
                          <div className="text-xs text-gray-600 mt-1">
                            <div>Location: 123 Business Ave, Suite 400, New York, NY 10001</div>
                            <div>Available Slots: Calendar selection required</div>
                            <div>Response Required By: 08/22/2025 12:15 AM</div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
