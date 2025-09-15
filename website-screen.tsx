"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  CheckCircle,
  Target,
  ArrowRight,
  Star,
  Briefcase,
  BarChart3,
  Menu,
  X,
  Brain,
  Users,
  TrendingUp,
  Play,
  Award,
  Shield,
  Zap,
  Clock,
  DollarSign,
  Eye,
  Phone,
  Maximize2,
  Video,
  Calendar,
  User,
  Activity,
  MessageSquare,
  Bell,
  Mail,
  Settings,
} from "lucide-react"
import { useState, useEffect } from "react"
import CandidateProfile from "@/components/page"
interface WebsiteScreenProps {
  onGetStarted: () => void
  onNavigateToAccountSettings?: () => void
  onViewMoreJobs?: () => void
}

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
}

function Modal({ isOpen, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-xl sm:rounded-2xl shadow-2xl border border-gray-200 w-full h-full sm:h-[90vh] max-w-7xl flex flex-col overflow-hidden">
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-xl sm:rounded-t-2xl">
          <h2 className="text-lg sm:text-2xl font-bold text-gray-900 pr-4">{title}</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 min-h-0">{children}</div>
      </div>
    </div>
  )
}

export default function WebsiteScreen({
  onGetStarted,
  onNavigateToAccountSettings = () => console.log("Navigate to account settings"),
  onViewMoreJobs = () => console.log("Navigate to view more jobs"),
}: WebsiteScreenProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [aiSpeaking, setAiSpeaking] = useState(true)
  const [demoScore, setDemoScore] = useState(67)
  const [activeModal, setActiveModal] = useState<string | null>(null)
  const [previousModal, setPreviousModal] = useState<string | null>(null)
  const [activeJobDetails, setActiveJobDetails] = useState<string | null>(null)
  const [showNotificationsPopup, setShowNotificationsPopup] = useState(false)
  const [showMessagesPopup, setShowMessagesPopup] = useState(false)
  const [unreadMessagesCount, setUnreadMessagesCount] = useState(2)
  const [userData] = useState({ name: "Sarah Johnson" })
  const [isCandidateModalOpen, setIsCandidateModalOpen] = useState(false)
  const [candidateModalData, setCandidateModalData] = useState<any | null>(null)

  const openModalWithPrevious = (newModal: string, prevModal: string | null = null) => {
    setPreviousModal(prevModal)
    setActiveModal(newModal)
  }

  const closeModalWithNavigation = () => {
    if (previousModal) {
      setActiveModal(previousModal)
      setPreviousModal(null)
    } else {
      setActiveModal(null)
    }
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 20000)

    const aiInterval = setInterval(() => {
      setAiSpeaking((prev) => !prev)
    }, 3000)

    const scoreInterval = setInterval(() => {
      setDemoScore((prev) => (prev >= 85 ? 67 : prev + 1))
    }, 100)

    return () => {
      clearInterval(interval)
      clearInterval(aiInterval)
      clearInterval(scoreInterval)
    }
  }, [])

  // Global trigger for candidate profile modal: any element with class "profile-modal-button"
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target && (target.closest && target.closest('.profile-modal-button'))) {
        e.preventDefault()
        setCandidateModalData({
          name: "Alex Carter",
          role: "Full-Stack Developer",
          profileImage: "/placeholder-user.jpg",
          bio: "Experienced developer specializing in React, Node.js, and cloud-native architectures. Passionate about building scalable products and mentoring teams.",
          phone: "+1 (555) 123-4567",
          email: "alex.carter@example.com",
        })
        setIsCandidateModalOpen(true)
      }
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])



  const testimonials = [
    {
      name: "Maria Gonzalez",
      role: "Director of Nursing at Oxford Health Group",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Aug%2020%2C%202025%2C%2004_15_40%20PM-cX8zwaA5xLjEeTslfA25ia13qOU97d.png",
      quote:
        "I went from 42% to 88% in just 1 week. The AI helped me articulate my leadership experience better. Got promoted to Director with a $165K offer!",
      beforeScore: 42,
      afterScore: 88,
      salary: "$165K",
      company: "Oxford Health Group",
      timeToHire: "2 weeks",
      verified: true,
    },
    {
      name: "Marcus Rodriguez",
      role: "Product Manager at Microsoft",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Aug%2020%2C%202025%2C%2004_15_55%20PM-9IpnOzoISCFH6WwKYsegvP2rCvqpyE.png",
      quote:
        "The transparency was incredible. I could see exactly when Microsoft's hiring manager viewed my profile 7 times. Got the offer in 2 weeks!",
      beforeScore: 52,
      afterScore: 87,
      salary: "$180K",
      company: "Microsoft",
      timeToHire: "2 weeks",
      verified: true,
    },
    {
      name: "Jennifer Park",
      role: "Physician Assistant at HealthView",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Aug%2020%2C%202025%2C%2004_15_47%20PM-DKNei7Jje5tGCkgFE1vULJkWN07EHy.png",
      quote:
        "After 4 months of rejections, Instaploy's AI coach helped me present my clinical experience confidently. Landed my ideal PA role at HealthView!",
      beforeScore: 38,
      afterScore: 91,
      salary: "$225K",
      company: "HealthView",
      timeToHire: "1 week",
      verified: true,
    },
  ]

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    const header = document.querySelector("header")

    if (element && header) {
      const headerHeight = header.offsetHeight
      const elementPosition = element.offsetTop
      const offsetPosition = elementPosition - headerHeight - 20

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
    setMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header with Navigation */}
      <header className="bg-white/95 backdrop-blur-md border-b border-gray-200/60 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3 sm:py-4">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="h-8 sm:h-10 lg:h-12">
                <img src="/instaploy-logo.png" alt="Instaploy Logo" className="h-full w-auto" />
              </div>
              <Badge className="ml-1 sm:ml-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs px-2 sm:px-3 py-1 shadow-sm">
                <Zap className="w-2 h-2 sm:w-3 sm:h-3 mr-1" />
                AI-Powered
              </Badge>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection("ai-coaching")}
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium hover:scale-105 transform duration-200"
              >
                AI Coaching
              </button>
              <button
                onClick={() => scrollToSection("job-matching")}
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium hover:scale-105 transform duration-200"
              >
                Job Matching
              </button>
              <button
                onClick={() => scrollToSection("profile-benefits")}
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium hover:scale-105 transform duration-200"
              >
                Profile Benefits
              </button>
              <button
                onClick={() => scrollToSection("personal-advocacy")}
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium hover:scale-105 transform duration-200"
              >
                Advocacy
              </button>
              <button
                onClick={() => scrollToSection("success-stories")}
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium hover:scale-105 transform duration-200"
              >
                Success Stories
              </button>
              <button
                onClick={() => scrollToSection("pricing")}
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium hover:scale-105 transform duration-200"
              >
                Pricing
              </button>
            </nav>

            <div className="flex items-center space-x-2 sm:space-x-4">
              <Button
                variant="ghost"
                className="hidden sm:inline-flex bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700 text-sm border border-blue-200"
              >
                Sign In
              </Button>

              <button className="lg:hidden p-1" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-gray-200 py-4 bg-white/95 backdrop-blur-md">
              <nav className="flex flex-col space-y-4">
                <button
                  onClick={() => scrollToSection("ai-coaching")}
                  className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-left py-2"
                >
                  AI Coaching
                </button>
                <button
                  onClick={() => scrollToSection("job-matching")}
                  className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-left py-2"
                >
                  Job Matching
                </button>
                <button
                  onClick={() => scrollToSection("profile-benefits")}
                  className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-left py-2"
                >
                  Profile Benefits
                </button>
                <button
                  onClick={() => scrollToSection("personal-advocacy")}
                  className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-left py-2"
                >
                  Advocacy
                </button>
                <button
                  onClick={() => scrollToSection("success-stories")}
                  className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-left py-2"
                >
                  Success Stories
                </button>
                <button
                  onClick={() => scrollToSection("pricing")}
                  className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-left py-2"
                >
                  Pricing
                </button>
                <Button variant="ghost" className="justify-start hover:bg-blue-50 hover:text-blue-600 mt-2">
                  Sign In
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-8 sm:py-16 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50"></div>
        <div className="absolute top-10 sm:top-20 left-5 sm:left-10 w-32 h-32 sm:w-72 sm:h-72 bg-blue-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 w-48 h-48 sm:w-96 sm:h-96 bg-purple-200/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-3xl sm:text-5xl lg:text-8xl font-bold text-gray-900 mb-6 sm:mb-8 leading-tight max-w-6xl mx-auto">
              Master Interviews.
              <span className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-800 bg-clip-text text-transparent block">
                Land Your Dream Job.
              </span>
            </h1>

            <p className="text-base sm:text-xl lg:text-3xl text-gray-600 mb-8 sm:mb-12 leading-relaxed max-w-5xl mx-auto font-light px-4">
              <strong className="text-gray-900">Stop getting rejected by AI systems.</strong> Our AI coach gets you
              interview-ready, creates an AI-evaluated profile that employers prioritize, then matches you to best-fit
              positions.{" "}
              <strong className="text-gray-900">
                We personally advocate for you with hiring managers at top companies.
              </strong>{" "}
              <span className="block mt-2 text-blue-600 font-semibold">
                While others submit resumes into the void, you get direct access to decision-makers.
              </span>
            </p>

            <div className="flex flex-col items-center mb-8 sm:mb-12">
              <Button
                onClick={onGetStarted}
                size="lg"
                className="text-base sm:text-xl lg:text-2xl px-6 sm:px-12 lg:px-16 py-4 sm:py-6 lg:py-8 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:from-blue-600 hover:via-blue-700 hover:to-blue-800 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 mb-4 sm:mb-6 rounded-xl sm:rounded-2xl w-full max-w-md sm:max-w-none sm:w-auto"
              >
                <Play className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 mr-2 sm:mr-3" />
                Start Free AI Interview Now
                <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 ml-2 sm:ml-3" />
              </Button>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 lg:space-x-8 text-xs sm:text-sm text-gray-500 mb-6 sm:mb-8">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2" />
                  <span className="font-medium">Free first interview</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2" />
                  <span className="font-medium">No credit card required</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2" />
                  <span className="font-medium">Results in 30 seconds</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 max-w-4xl mx-auto">
              <div className="text-center group">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 bg-clip-text text-transparent mb-1 sm:mb-2 group-hover:scale-110 transition-transform">
                  1,247
                </div>
                <div className="text-xs sm:text-sm lg:text-base text-gray-600 font-medium">Used This Month</div>
                <div className="text-xs text-green-600 font-semibold">Join active community</div>
              </div>
              <div className="text-center group">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-1 sm:mb-2 group-hover:scale-110 transition-transform">
                  4.8x
                </div>
                <div className="text-xs sm:text-sm lg:text-base text-gray-600 font-medium">More Interview Invites</div>
                <div className="text-xs text-green-600 font-semibold">vs applying alone</div>
              </div>
              <div className="text-center group">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-1 sm:mb-2 group-hover:scale-110 transition-transform">
                  30%
                </div>
                <div className="text-xs sm:text-sm lg:text-base text-gray-600 font-medium">
                  Average Faster Job Offers
                </div>
                <div className="text-xs text-green-600 font-semibold">Average time saved</div>
              </div>
              <div className="text-center group">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-1 sm:mb-2 group-hover:scale-110 transition-transform">
                  $18K
                </div>
                <div className="text-xs sm:text-sm lg:text-base text-gray-600 font-medium">Average Salary Boost</div>
                <div className="text-xs text-green-600 font-semibold">Above market rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Coaching */}
      <section id="ai-coaching" className="py-12 sm:py-16 lg:py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <div className="relative mb-4 sm:mb-6">
              <div className="inline-flex items-center bg-white border-2 border-blue-200 text-gray-800 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl shadow-xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-purple-50 opacity-80"></div>
                <div className="relative flex items-center gap-3 sm:gap-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 rounded-full flex items-center justify-center shadow-lg">
                    <Brain className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs sm:text-sm font-medium text-blue-600 uppercase tracking-wide">
                      Step 1 of 3
                    </div>
                    <div className="text-sm sm:text-base lg:text-lg font-bold text-gray-900">AI Interview Coaching</div>
                  </div>
                </div>
                <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-5 h-5 sm:w-6 sm:h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">1</span>
                </div>
              </div>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
              Master Every Interview Question
            </h2>

            <p className="text-base sm:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Our advanced AI analyzes your responses in real-time and provides personalized feedback until you
              consistently score <strong className="text-blue-600">80%+</strong>
            </p>
          </div>

          <Card className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 shadow-2xl border-2 border-blue-200 bg-gradient-to-br from-white to-blue-50/30">
            <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 items-center">
              <div className="text-center order-2 lg:order-1">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl sm:rounded-2xl p-6 sm:p-8 border-2 border-blue-200 shadow-lg mb-4 sm:mb-6">
                  <div className="relative inline-block mb-4">
                    <svg className="w-24 h-24 sm:w-32 sm:h-32 transform -rotate-90" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                      <circle
                        cx="60"
                        cy="60"
                        r="50"
                        fill="none"
                        stroke="url(#gradient)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={`${demoScore * 3.14} 314`}
                        className="transition-all duration-1000 ease-out"
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#3b82f6" />
                          <stop offset="100%" stopColor="#8b5cf6" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-3xl sm:text-4xl font-bold text-blue-600">{demoScore}%</div>
                        <div className="text-xs text-gray-500 font-medium">LIVE SCORE</div>
                      </div>
                    </div>
                  </div>
                  <div className="text-base sm:text-lg font-semibold text-gray-700 mb-2">Real-Time AI Analysis</div>
                  <Badge
                    className={`text-sm px-3 sm:px-4 py-2 ${demoScore >= 80 ? "bg-green-500 text-white" : "bg-yellow-500 text-white"}`}
                  >
                    {demoScore >= 80 ? "🎉 Ready for Jobs!" : `${80 - demoScore} points to goal`}
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-3 sm:gap-4">
                  <div className="bg-white/70 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-blue-200 text-center">
                    <div className="text-lg sm:text-2xl font-bold text-blue-600">78%</div>
                    <div className="text-xs sm:text-sm text-gray-600">Success Rate</div>
                  </div>
                  <div className="bg-white/70 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-blue-200 text-center">
                    <div className="text-lg sm:text-2xl font-bold text-green-600">Self</div>
                    <div className="text-xs sm:text-sm text-gray-600">Paced</div>
                  </div>
                  <div className="bg-white/70 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-blue-200 text-center">
                    <div className="text-lg sm:text-2xl font-bold text-purple-600">24/7</div>
                    <div className="text-xs sm:text-sm text-gray-600">Available</div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 sm:space-y-6 order-1 lg:order-2">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Brain className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">AI Video Interview Analysis</h4>
                    <p className="text-sm sm:text-base text-gray-600">
                      Real-time feedback on your responses, body language, and communication skills during live AI video
                      interviews.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Detailed Performance Reports</h4>
                    <p className="text-sm sm:text-base text-gray-600">
                      Comprehensive breakdowns of your strengths and improvement areas across all interview categories.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <Target className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Personalized Coaching</h4>
                    <p className="text-sm sm:text-base text-gray-600">
                      AI-powered recommendations tailored to your specific needs and career goals.
                    </p>
                  </div>
                </div>

                <Button
                  onClick={() => setActiveModal("phase1")}
                  className="w-full bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:from-blue-600 hover:via-blue-700 hover:to-blue-800 text-base sm:text-lg py-3 sm:py-4 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  See Full AI Coaching Experience
                </Button>
              </div>
            </div>
          </Card>

          <div className="text-center mt-8 sm:mt-12">
            <Button
              onClick={onGetStarted}
              size="lg"
              className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:from-blue-600 hover:via-blue-700 hover:to-blue-800 text-lg sm:text-xl px-8 sm:px-12 py-4 sm:py-6 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 rounded-xl sm:rounded-2xl w-full max-w-md sm:max-w-none sm:w-auto"
            >
              <Play className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" />
              Start Your Free AI Coaching Session
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 ml-2 sm:ml-3" />
            </Button>
            <p className="text-gray-600 mt-3 sm:mt-4 text-base sm:text-lg">
              ✨ See your score improve in real-time • No credit card required
            </p>
          </div>
        </div>
      </section>

      {/* Job Matching */}
      <section
        id="job-matching"
        className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-green-50 to-blue-50 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <div className="relative mb-4 sm:mb-6">
              <div className="inline-flex items-center bg-white border-2 border-green-200 text-gray-800 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl shadow-xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-green-50 to-blue-50 opacity-80"></div>
                <div className="relative flex items-center gap-3 sm:gap-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 rounded-full flex items-center justify-center shadow-lg">
                    <Eye className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs sm:text-sm font-medium text-green-600 uppercase tracking-wide">
                      Step 2 of 3
                    </div>
                    <div className="text-sm sm:text-base lg:text-lg font-bold text-gray-900">
                      Job Matching & Selection
                    </div>
                  </div>
                </div>
                <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">2</span>
                </div>
              </div>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
              Get Matched With Relevant Job Opportunities
            </h2>

            <p className="text-base sm:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Once you reach 80%+, your profile is created in the system and you get matched with relevant job
              opportunities. You choose which jobs interest you and which ones you want us to pursue and advocate for.
            </p>
          </div>

          <Card className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 shadow-2xl border-2 border-green-200 bg-gradient-to-br from-white to-green-50/30">
            <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 items-center">
              <div className="text-center order-2 lg:order-1">
                <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl sm:rounded-2xl p-6 sm:p-8 border-2 border-green-200 shadow-lg mb-4 sm:mb-6">
                  <div className="grid grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                    <div>
                      <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-green-600 mb-2">84%</div>
                      <div className="text-xs sm:text-sm text-gray-600 font-medium">Average Match Accuracy</div>
                    </div>
                    <div>
                      <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-600 mb-2">1,200+</div>
                      <div className="text-xs sm:text-sm text-gray-600 font-medium">Companies Direct Access</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-purple-600 mb-2">65%</div>
                      <div className="text-xs sm:text-sm text-gray-600 font-medium">
                        Average Hiring Manager Response Rate
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-orange-600 mb-2">4.8x</div>
                      <div className="text-xs sm:text-sm text-gray-600 font-medium">More Interview Invites</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/80 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-green-200 shadow-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs sm:text-sm font-medium text-gray-700">Live Matching Engine</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="text-gray-600">Salary Range Fit</span>
                      <span className="font-bold text-green-600">95%</span>
                    </div>
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="text-gray-600">Culture Match</span>
                      <span className="font-bold text-blue-600">87%</span>
                    </div>
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="text-gray-600">Growth Potential</span>
                      <span className="font-bold text-purple-600">92%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 sm:space-y-6 order-1 lg:order-2">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Profile Created at 80%+</h4>
                    <p className="text-sm sm:text-base text-gray-600">
                      Your profile automatically enters our job matching system once you achieve 80%+ interview score.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Target className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Smart Job Matching</h4>
                    <p className="text-sm sm:text-base text-gray-600">
                      AI-powered matching based on your skills, experience, preferences, and interview performance.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">You Choose Which Jobs</h4>
                    <p className="text-sm sm:text-base text-gray-600">
                      Select which opportunities interest you most and which ones you want us to actively pursue on your
                      behalf.
                    </p>
                  </div>
                </div>

                <Button
                  onClick={() => setActiveModal("phase2")}
                  className="w-full bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:from-blue-600 hover:via-blue-700 hover:to-blue-800 text-sm sm:text-lg py-3 sm:py-4 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  <span className="truncate">See Full Job Matching Dashboard</span>
                </Button>
              </div>
            </div>
          </Card>

          <div className="text-center mt-8 sm:mt-12">
            <Button
              onClick={onGetStarted}
              size="lg"
              className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:from-blue-600 hover:via-blue-700 hover:to-blue-800 text-lg sm:text-xl px-8 sm:px-12 py-4 sm:py-6 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 rounded-xl sm:rounded-2xl w-full max-w-md sm:max-w-none sm:w-auto"
            >
              <Play className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" />
              Start Your Free AI Coaching Session
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 ml-2 sm:ml-3" />
            </Button>
            <p className="text-gray-600 mt-3 sm:mt-4 text-base sm:text-lg">
              ✨ See your score improve in real-time • No credit card required
            </p>
          </div>
        </div>
      </section>

      {/* Profile Benefits Section */}
      <section
        id="profile-benefits"
        className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-green-50 to-blue-50 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-green-50 to-blue-50 border border-green-100 rounded-2xl sm:rounded-3xl shadow-xl p-6 sm:p-8 lg:p-12">
            <div className="text-center mb-6 sm:mb-8 lg:mb-12">
              <div className="inline-flex items-center bg-gradient-to-r from-green-500 via-green-600 to-green-700 text-white px-4 sm:px-6 py-2 sm:py-3 mb-4 sm:mb-6 rounded-full shadow-lg font-semibold text-sm sm:text-base">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-white" />
                Your Profile Gets Results
              </div>
              <h2 className="text-2xl sm:text-4xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
                See How Your AI-Evaluated Profile
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-600 to-blue-800">
                  Stands Out to Employers
                </span>
              </h2>
              <p className="text-base sm:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed px-2 sm:px-4 lg:px-0">
                Employers value comprehensive AI-evaluated profiles because they provide detailed insights that
                traditional resumes simply can't match. Click "View Live Profile" to see the full presentation.
              </p>
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-12">
              <div className="w-full lg:flex-1 flex justify-center relative px-2 sm:px-0">
                <Card className="group relative overflow-hidden bg-white hover:shadow-2xl transition-all duration-500 border border-gray-200 hover:border-blue-300 shadow-md hover:scale-[1.03] cursor-pointer rounded-2xl flex flex-col w-full max-w-xs sm:max-w-sm">
                  <div className="relative h-16 sm:h-20 bg-gradient-to-r from-slate-50 via-blue-50 to-indigo-50 border-b border-gray-100">
                    <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
                      <Badge className="bg-gradient-to-r from-emerald-500 to-green-500 text-white px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs font-semibold shadow-sm animate-pulse">
                        AI-VERIFIED
                      </Badge>
                    </div>
                    <div className="absolute top-2 sm:top-3 left-2 sm:left-3 bg-white/90 backdrop-blur-sm rounded-lg px-1.5 sm:px-2 py-0.5 sm:py-1 shadow-sm">
                      <div className="flex items-center gap-1">
                        <Brain className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-blue-600" />
                        <span className="text-xs font-bold text-slate-700">87%</span>
                      </div>
                    </div>
                  </div>

                  <div className="relative -mt-10 sm:-mt-12 flex justify-center">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-4 border-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <img
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Aug%2027%2C%202025%2C%2005_23_46%20PM-cIT1d8mYKUGFKPcowlSNDSyT72EuQX.png"
                        alt="Sarah Johnson"
                        className="w-full h-full object-cover object-top"
                        style={{ objectPosition: "50% 20%" }}
                      />
                    </div>
                  </div>

                  <CardContent className="px-3 sm:px-4 py-3 sm:py-4 text-center flex-1 flex flex-col">
                    <div className="mb-2 sm:mb-3">
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-0.5 sm:mb-1 group-hover:text-blue-600 transition-colors leading-tight">
                        Sarah Johnson
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 font-medium leading-tight">
                        Senior Software Engineer
                      </p>
                    </div>

                    <div className="flex items-center justify-center gap-1 mb-2 sm:mb-3">
                      <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 fill-current" />
                      <span className="text-xs sm:text-sm font-bold text-slate-700">4.9</span>
                      <span className="text-xs text-slate-500">AI rating</span>
                    </div>

                    <div className="space-y-1.5 sm:space-y-2 mb-3 sm:mb-4 text-xs">
                      <div className="flex items-center justify-center gap-1 text-slate-600">
                        <Briefcase className="w-3 h-3 text-blue-500" />
                        <span>5+ years experience</span>
                      </div>
                      <div className="flex items-center justify-center gap-1 text-slate-600">
                        <Users className="w-3 h-3 text-green-500" />
                        <span className="truncate">San Francisco, CA</span>
                      </div>
                    </div>

                    <div className="mb-3 sm:mb-4 flex-1">
                      <div className="flex flex-wrap justify-center gap-1">
                        <Badge variant="secondary" className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 font-medium">
                          React
                        </Badge>
                        <Badge variant="secondary" className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 font-medium">
                          Node.js
                        </Badge>
                      </div>
                    </div>

                    <Button className="w-full profile-modal-button bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:from-blue-600 hover:via-blue-700 hover:to-blue-800 text-white font-semibold py-2.5 sm:py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 text-xs sm:text-sm animate-pulse hover:animate-none min-h-[44px]">
                      <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                      View Live Profile
                    </Button>

                    <div className="text-xs text-slate-500 mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-gray-100">
                      <div className="flex items-center justify-center gap-1">
                        <Video className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                        <span>AI-Verified Jan 15, 2024</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="w-full lg:flex-1 space-y-4 sm:space-y-6 px-2 sm:px-0">
                <div className="text-center lg:text-left">
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                    Why Employers Value AI-Evaluated Profiles
                  </h3>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Video className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                        Video Interview Presentation
                      </h4>
                      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                        Complete video interview recordings show communication skills, personality, and professionalism
                        that resumes can't capture
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Brain className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                        AI-Verified Skills & Experience
                      </h4>
                      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                        Comprehensive AI analysis validates technical abilities and soft skills through actual
                        performance, not just claims
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                        Detailed Performance Metrics
                      </h4>
                      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                        Quantified scores across communication, problem-solving, and technical competencies provide
                        clear hiring insights
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-900 mb-1 text-sm sm:text-base">Credibility & Trust</h4>
                      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                        Third-party AI evaluation eliminates resume embellishment and provides objective candidate
                        assessment
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-900 mb-1 text-sm sm:text-base">Faster Hiring Decisions</h4>
                      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                        Rich profile data reduces screening time and helps employers identify the right candidates more
                        efficiently
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center lg:justify-start mt-4 sm:mt-6">
                  <div className="inline-flex items-center bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-full px-3 sm:px-4 py-2 shadow-sm">
                    <div className="text-lg sm:text-xl font-bold text-emerald-600 mr-2">73%</div>
                    <div className="text-xs sm:text-sm text-gray-700 font-medium">
                      of employers prefer detailed candidate profiles
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA to Start Coaching */}
          <div className="text-center mt-8 sm:mt-12">
            <Button
              onClick={onGetStarted}
              size="lg"
              className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:from-blue-600 hover:via-blue-700 hover:to-blue-800 text-lg sm:text-xl px-8 sm:px-12 py-4 sm:py-6 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 rounded-xl sm:rounded-2xl w-full max-w-md sm:max-w-none sm:w-auto"
            >
              <Play className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" />
              Start Your Free AI Coaching Session
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 ml-2 sm:ml-3" />
            </Button>
            <p className="text-gray-600 mt-3 sm:mt-4 text-base sm:text-lg">
              ✨ See your score improve in real-time • No credit card required
            </p>
          </div>
        </div>
      </section>

      {/* Personal Advocacy */}
      <section
        id="personal-advocacy"
        className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-blue-50 to-purple-50 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <div className="relative mb-4 sm:mb-6">
              <div className="inline-flex items-center bg-white border-2 border-blue-200 text-gray-800 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl shadow-xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-purple-50 opacity-80"></div>
                <div className="relative flex items-center gap-3 sm:gap-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:w-12 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 rounded-full flex items-center justify-center shadow-lg">
                    <Users className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs sm:text-sm font-medium text-blue-600 uppercase tracking-wide">
                      Step 3 of 3
                    </div>
                    <div className="text-sm sm:text-base lg:text-lg font-bold text-gray-900">
                      Personal Advocacy & Job Placement
                    </div>
                  </div>
                </div>
                <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-5 h-5 sm:w-6 sm:h-6 bg-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">3</span>
                </div>
              </div>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
              We Personally Advocate For You With Hiring Managers
            </h2>

            <p className="text-base sm:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Our team reaches out directly to hiring managers at your selected companies with email and phone calls,
              complete transparency, and measurable results you can track in real-time.
            </p>
          </div>

          <Card className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 shadow-2xl border-2 border-blue-200 bg-gradient-to-br from-white to-blue-50/30">
            <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 items-center">
              <div className="text-center order-2 lg:order-1">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl sm:rounded-2xl p-6 sm:p-8 border-2 border-blue-200 shadow-lg mb-4 sm:mb-6">
                  <div className="grid grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                    <div>
                      <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-600 mb-2">67%</div>
                      <div className="text-xs sm:text-sm text-gray-600 font-medium">Average Email Open Rate</div>
                    </div>
                    <div>
                      <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-green-600 mb-2">52%</div>
                      <div className="text-xs sm:text-sm text-gray-600 font-medium">Profile View Rate</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-purple-600 mb-2">45%</div>
                      <div className="text-xs sm:text-sm text-gray-600 font-medium">Add to Shortlist Rate</div>
                    </div>
                    <div>
                      <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-orange-600 mb-2">72%</div>
                      <div className="text-xs sm:text-sm text-gray-600 font-medium">Phone Call Connection Rate</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/80 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-blue-200 shadow-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs sm:text-sm font-medium text-gray-700">Platform Performance</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="text-gray-600">Average Hiring Manager Response Rate</span>
                      <span className="font-bold text-green-600">65%</span>
                    </div>
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="text-gray-600">Video Interview Review Rate</span>
                      <span className="font-bold text-blue-600">50%</span>
                    </div>
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="text-gray-600">vs. Applying Alone</span>
                      <span className="font-bold text-purple-600">4.8x Better</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 sm:space-y-6 order-1 lg:order-2">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Personal Outreach</h4>
                    <p className="text-sm sm:text-base text-gray-600">
                      Our team personally reaches out to hiring managers at top companies on your behalf with direct
                      calls and emails.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Eye className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">100% Transparency</h4>
                    <p className="text-sm sm:text-base text-gray-600">
                      See exactly when emails are opened, calls are made, and profiles are viewed. Complete visibility
                      into our advocacy efforts.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Measurable Outcomes</h4>
                    <p className="text-sm sm:text-base text-gray-600">
                      Average 40% faster job placement than applying alone. Track your progress with complete visibility
                      into our advocacy efforts.
                    </p>
                  </div>
                </div>

                <Button
                  onClick={() => setActiveModal("phase3")}
                  className="w-full bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:from-blue-600 hover:via-blue-700 hover:to-blue-800 text-sm sm:text-lg py-3 sm:py-4 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  <span className="truncate">See Full Transparency Dashboard</span>
                </Button>
              </div>
            </div>
          </Card>

          <div className="text-center mt-8 sm:mt-12">
            <Button
              onClick={onGetStarted}
              size="lg"
              className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:from-blue-600 hover:via-blue-700 hover:to-blue-800 text-lg sm:text-xl px-8 sm:px-12 py-4 sm:py-6 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 rounded-xl sm:rounded-2xl w-full max-w-md sm:max-w-none sm:w-auto"
            >
              <Play className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" />
              Start Your Free AI Coaching Session
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 ml-2 sm:ml-3" />
            </Button>
            <p className="text-gray-600 mt-3 sm:mt-4 text-base sm:text-lg">
              ✨ See your score improve in real-time • No credit card required
            </p>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section
        id="success-stories"
        className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-purple-50/50"></div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center bg-gradient-to-r from-green-500 via-green-600 to-green-700 text-white px-4 sm:px-6 py-2 sm:py-3 mb-4 sm:mb-6 rounded-full shadow-lg font-semibold text-sm sm:text-base">
              <Award className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
              Real Success Stories
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
              From Interview Anxiety to Dream Job Offers
            </h2>
          </div>

          <Card className="p-4 sm:p-6 lg:p-12 border-0 shadow-2xl bg-gradient-to-br from-white to-blue-50/30 backdrop-blur-sm min-h-[500px] sm:min-h-[520px] lg:min-h-[550px]">
            <CardContent className="pt-0 h-full flex flex-col">
              <div className="grid lg:grid-cols-5 gap-6 sm:gap-8 items-start flex-1">
                <div className="lg:col-span-3 flex flex-col justify-between h-full min-h-[350px] sm:min-h-[370px] lg:min-h-[400px]">
                  <div className="flex-1">
                    <div className="flex items-center justify-center lg:justify-start mb-4 sm:mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 fill-current" />
                      ))}
                      {testimonials[currentTestimonial].verified && (
                        <Badge className="ml-2 sm:ml-3 bg-blue-100 text-blue-700 text-xs">
                          <Shield className="w-2 h-2 sm:w-3 sm:h-3 mr-1" />
                          LinkedIn Verified
                        </Badge>
                      )}
                    </div>

                    <blockquote className="text-lg sm:text-xl lg:text-2xl text-gray-900 font-medium mb-6 sm:mb-8 leading-relaxed min-h-[100px] sm:min-h-[110px] lg:min-h-[120px] flex items-center">
                      "{testimonials[currentTestimonial].quote}"
                    </blockquote>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 mt-auto">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-4 border-white shadow-lg flex-shrink-0">
                      <img
                        src={testimonials[currentTestimonial].image || "/placeholder.svg"}
                        alt={testimonials[currentTestimonial].name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="text-center sm:text-left flex-1">
                      <div className="text-base sm:text-lg font-bold text-gray-900">
                        {testimonials[currentTestimonial].name}
                      </div>
                      <div className="text-sm text-gray-600 mb-1">{testimonials[currentTestimonial].role}</div>
                      <div className="flex items-center justify-center sm:justify-start gap-2">
                        <Badge className="bg-green-100 text-green-800 text-xs">
                          Hired at {testimonials[currentTestimonial].company}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-2 space-y-4 h-full min-h-[350px] sm:min-h-[370px] lg:min-h-[400px] flex flex-col">
                  <div className="bg-gradient-to-r from-red-50 to-green-50 border-2 border-green-200 rounded-xl p-4 sm:p-5 shadow-lg flex-1 min-h-[140px] sm:min-h-[150px] flex flex-col justify-center">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm sm:text-base text-gray-600 font-medium">
                        Interview Score Improvement
                      </span>
                      <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                    </div>
                    <div className="flex items-center gap-3 sm:gap-4 mb-3 justify-center">
                      <div className="text-center">
                        <div className="text-xl sm:text-2xl font-bold text-red-600">
                          {testimonials[currentTestimonial].beforeScore}%
                        </div>
                        <div className="text-xs text-gray-500">Before</div>
                      </div>
                      <ArrowRight className="w-4 h-4 sm:w-6 sm:h-6 text-gray-400" />
                      <div className="text-center">
                        <div className="text-xl sm:text-2xl font-bold text-green-600">
                          {testimonials[currentTestimonial].afterScore}%
                        </div>
                        <div className="text-xs text-gray-500">After</div>
                      </div>
                    </div>
                    <div className="text-center">
                      <Badge className="bg-green-600 text-white font-bold text-xs sm:text-sm">
                        +{testimonials[currentTestimonial].afterScore - testimonials[currentTestimonial].beforeScore}{" "}
                        Point Improvement
                      </Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:gap-4 min-h-[100px] sm:min-h-[110px]">
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 sm:p-4 text-center shadow-sm">
                      <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mx-auto mb-2" />
                      <div className="text-base sm:text-lg font-bold text-blue-600">
                        {testimonials[currentTestimonial].salary}
                      </div>
                      <div className="text-xs text-gray-600">Starting Salary</div>
                    </div>
                    <div className="bg-purple-50 border border-purple-200 rounded-xl p-3 sm:p-4 text-center shadow-sm">
                      <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 mx-auto mb-2" />
                      <div className="text-base sm:text-lg font-bold text-purple-600">
                        {testimonials[currentTestimonial].timeToHire}
                      </div>
                      <div className="text-xs text-gray-600">Time to Hire</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-center gap-2 sm:gap-3 mt-6 sm:mt-8">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full transition-all duration-300 ${
                      index === currentTestimonial ? "bg-blue-500 scale-125 shadow-lg" : "bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="text-center mt-12 sm:mt-16">
            <p className="text-gray-600 font-medium mb-6 sm:mb-8 text-base sm:text-lg">
              Used by professionals at companies including:
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 sm:gap-8 lg:gap-12 opacity-70 hover:opacity-100 transition-opacity">
              {["Microsoft", "Salesforce", "Oxford", "UCLA", "JPMorgan", "Ford"].map((company) => (
                <div
                  key={company}
                  className="text-sm sm:text-lg lg:text-2xl font-bold text-gray-400 hover:text-gray-600 transition-colors cursor-pointer text-center"
                >
                  {company}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="pricing"
        className="py-12 sm:py-16 lg:py-24 bg-white relative overflow-hidden mt-12 sm:mt-16 lg:mt-24"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <div className="relative mb-4 sm:mb-6">
              <div className="inline-flex items-center bg-white border-2 border-blue-200 text-gray-800 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl shadow-xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-purple-50 opacity-80"></div>
                <div className="relative flex items-center gap-3 sm:gap-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 rounded-full flex items-center justify-center shadow-lg">
                    <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs sm:text-sm font-medium text-blue-600 uppercase tracking-wide">
                      Investment
                    </div>
                    <div className="text-sm sm:text-base lg:text-lg font-bold text-gray-900">
                      Simple, Transparent Pricing
                    </div>
                  </div>
                </div>
                <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-5 h-5 sm:w-6 sm:h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">$</span>
                </div>
              </div>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
              Start Free, Upgrade When Ready
            </h2>

            <p className="text-base sm:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Begin with one free AI coaching session and detailed report. Upgrade to unlimited coaching, then unlock
              advocacy when you reach 80%+.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-6 lg:p-8 border-2 border-green-300 relative">
              <div className="absolute -top-2 sm:-top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-green-500 text-white px-3 sm:px-4 py-1 sm:py-2 font-bold text-xs sm:text-sm">
                  START HERE
                </Badge>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4 mt-4">Free AI Coaching</h3>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-green-600 mb-3 sm:mb-4">$0</div>
              <div className="text-base sm:text-lg font-bold text-green-600 mb-4 sm:mb-6">No credit card required</div>
              <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">
                One free AI interview session with complete analysis and detailed feedback report.
              </p>
              <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                <li className="flex items-center space-x-2 sm:space-x-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                  <span className="text-sm sm:text-base">One complete AI coaching session</span>
                </li>
                <li className="flex items-center space-x-2 sm:space-x-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                  <span className="text-sm sm:text-base">Real-time feedback & scoring</span>
                </li>
                <li className="flex items-center space-x-2 sm:space-x-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                  <span className="text-sm sm:text-base">Detailed performance report</span>
                </li>
                <li className="flex items-center space-x-2 sm:space-x-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                  <span className="text-sm sm:text-base">Personalized improvement plan</span>
                </li>
                <li className="flex items-center space-x-2 sm:space-x-3">
                  <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                  <span className="text-sm sm:text-base text-gray-400">Additional practice sessions</span>
                </li>
              </ul>
              <Button
                onClick={onGetStarted}
                className="w-full bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:from-blue-600 hover:via-blue-700 hover:to-blue-800 text-base sm:text-lg py-3 sm:py-4 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 rounded-xl sm:rounded-2xl"
              >
                <Play className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Start Free Session Now
              </Button>
            </div>

            <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-6 lg:p-8 border-2 border-blue-300">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">Pro Coach</h3>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-blue-600 mb-3 sm:mb-4">$47</div>
              <div className="text-base sm:text-lg font-bold text-blue-600 mb-4 sm:mb-6">One-time payment</div>
              <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">
                Unlimited coaching sessions until you reach 80%+ score.
              </p>
              <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                <li className="flex items-center space-x-2 sm:space-x-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                  <span className="text-sm sm:text-base">Unlimited AI coaching sessions</span>
                </li>
                <li className="flex items-center space-x-2 sm:space-x-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                  <span className="text-sm sm:text-base">Real-time feedback & scoring</span>
                </li>
                <li className="flex items-center space-x-2 sm:space-x-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                  <span className="text-sm sm:text-base">Detailed performance reports</span>
                </li>
                <li className="flex items-center space-x-2 sm:space-x-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                  <span className="text-sm sm:text-base">Personalized improvement plans</span>
                </li>
                <li className="flex items-center space-x-2 sm:space-x-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                  <span className="text-sm sm:text-base">AI-powered communication coaching</span>
                </li>
                <li className="flex items-center space-x-2 sm:space-x-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                  <span className="text-sm sm:text-base">Industry-specific questions</span>
                </li>
                <li className="flex items-center space-x-2 sm:space-x-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                  <span className="text-sm sm:text-base">Professional profile creation & visibility</span>
                </li>
                <li className="flex items-center space-x-2 sm:space-x-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                  <span className="text-sm sm:text-base">Priority support</span>
                </li>
              </ul>
              <div className="text-center">
                <p className="text-gray-500 text-sm mb-4">Available after free session</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-6 lg:p-8 border-2 border-purple-300 relative">
              <div className="absolute -top-2 sm:-top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-purple-500 text-white px-3 sm:px-4 py-1 sm:py-2 font-bold text-xs">
                  ELIGIBLE AT 80%+
                </Badge>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4 mt-4">Advocacy & Placement</h3>
              <div className="text-center mb-4">
                <div className="text-lg sm:text-xl text-gray-500 line-through mb-1">$149</div>
                <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-purple-600 mb-3 sm:mb-4">$97</div>
                <div className="text-base sm:text-lg font-bold text-purple-600 mb-4 sm:mb-6">Limited Time Special</div>
              </div>
              <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">
                Personal advocacy and job placement assistance with hiring managers.
              </p>
              <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                <li className="flex items-center space-x-2 sm:space-x-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                  <span className="text-sm sm:text-base">Smart job matching system</span>
                </li>
                <li className="flex items-center space-x-2 sm:space-x-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                  <span className="text-sm sm:text-base">Personal advocacy with hiring managers</span>
                </li>
                <li className="flex items-center space-x-2 sm:space-x-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                  <span className="text-sm sm:text-base">100% transparency dashboard</span>
                </li>
                <li className="flex items-center space-x-2 sm:space-x-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                  <span className="text-sm sm:text-base">Direct outreach to companies</span>
                </li>
                <li className="flex items-center space-x-2 sm:space-x-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                  <span className="text-sm sm:text-base">Interview scheduling assistance</span>
                </li>
              </ul>
              <Button
                disabled
                className="w-full bg-gray-300 text-gray-500 text-base sm:text-lg py-3 sm:py-4 rounded-xl sm:rounded-2xl cursor-not-allowed"
              >
                <Target className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Unlock After Coaching
              </Button>
              <p className="text-center text-xs sm:text-sm text-gray-500 mt-3">Requires 80%+ interview score</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      {/* <footer className="bg-gray-50 py-6 sm:py-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 sm:space-y-6 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-3 sm:space-y-4 md:space-y-0 md:space-x-6 lg:space-x-8">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="h-6 sm:h-8">
                  <img src="/instaploy-logo.png" alt="Instaploy Logo" className="h-full w-auto" />
                </div>
              </div>

              <div className="flex items-center space-x-2 sm:space-x-3">
                <a
                  href="https://twitter.com/instaploy"
                  className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 rounded-lg flex items-center justify-center shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                  aria-label="Follow us on X (Twitter)"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="https://facebook.com/instaploy"
                  className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 rounded-lg flex items-center justify-center shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                  aria-label="Follow us on Facebook"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="https://instagram.com/instaploy"
                  className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 rounded-lg flex items-center justify-center shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                  aria-label="Follow us on Instagram"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 5.838c-3.403 0-6.162-2.759-6.162-6.162 0-3.403 2.759-6.162 6.162-6.162 3.403 0 6.162 2.759 6.162 6.162 0 3.403-2.759 6.162-6.162 6.162zM12 10.163c-2.209 0-4.002-1.793-4.002-4.002 0-2.209 1.793-4.002 4.002-4.002 2.209 0 4.002 1.793 4.002 4.002 0 2.209-1.793 4.002-4.002 4.002zm6.406 5.417c-.98 0-1.809.593-2.233 1.517 3.433-.326 5.929-3.597 5.929-7.09 0-3.698-3.007-6.705-6.704-6.705-3.697 0-6.704 3.007-6.704 6.705 0 3.493 2.496 6.764 5.929 7.09-.424-.924-1.253-1.517-2.233-1.517-3.354 0-6.072 2.718-6.072 6.072 0 3.355 2.718 6.072 6.072 6.072 3.355 0 6.072-2.717 6.072-6.072 0-3.354-2.717-6.072-6.072-6.072z" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="text-xs text-gray-500">© {new Date().getFullYear()} Instaploy. All rights reserved.</div>
          </div>
        </div>
      </footer> */}
      <footer className="bg-gray-50 py-6 sm:py-8 border-t border-gray-200 rounded-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 sm:space-y-6 md:space-y-0">
              {/* Company Info & Social Media */}
              <div className="flex flex-col md:flex-row items-center space-y-3 sm:space-y-4 md:space-y-0 md:space-x-6 lg:space-x-8">
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="h-6 sm:h-8">
                    <img src="/instaploy-logo.png" alt="Instaploy Logo" className="h-full w-auto" />
                  </div>
                </div>

                {/* Social Media Icons */}
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <a
                    href="https://twitter.com/instaploy"
                    className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 rounded-lg flex items-center justify-center shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                    aria-label="Follow us on X (Twitter)"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                  <a
                    href="https://facebook.com/instaploy"
                    className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 rounded-lg flex items-center justify-center shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                    aria-label="Follow us on Facebook"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                  <a
                    href="https://instagram.com/instaploy"
                    className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 rounded-lg flex items-center justify-center shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                    aria-label="Follow us on Instagram"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297-.897-.875-1.387-2.026-1.387-3.323s.49-2.448 1.297-3.323c.875-.897 2.026-1.387 3.323-1.387s2.448.49 3.323 1.297c.897.875 1.387 2.026 1.387 3.323s-.49 2.448-1.297 3.323c-.875.897-2.026 1.387-3.323 1.387zM7.718 0c-1.297 0-2.448-.49-3.323-1.297-.897-.875-1.387-2.026-1.387-3.323s.49-2.448 1.297-3.323c.875-.897 2.026-1.387 3.323-1.387s2.448.49 3.323 1.297c.897.875 1.387 2.026 1.387 3.323s-.49 2.448-1.297 3.323c-.875.897-2.026 1.387-3.323 1.387z" />
                    </svg>
                  </a>
                  <a
                    href="https://linkedin.com/company/instaploy"
                    className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-700 to-blue-900 hover:from-blue-800 hover:to-blue-950 rounded-lg flex items-center justify-center shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                    aria-label="Follow us on LinkedIn"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Legal Links */}
              <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 lg:space-x-6 text-sm">
                <a href="/service-terms-overview/" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Terms of Service
                </a>
                <a href="/privacy-policy" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Privacy Policy
                </a>
                <a href="https://app.instaploy.com/#/auth/login" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Sign In
                </a>
              </div>
            </div>

            {/* Copyright */}
            <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-gray-200 text-center">
              <p className="text-gray-600 text-sm">&copy; 2025 Instaploy Inc. All rights reserved.</p>
            </div>
          </div>
        </footer>




      {/* Modals */}
      {isCandidateModalOpen && (
       
        <CandidateProfile/>
      )}
      
      {/* {activeModal === "phase1" && (
       
        <CandidateCoachingContent
        title="Candidate Coaching Experience" onClose={closeModalWithNavigation}/>
      )} */}


      <Modal isOpen={activeModal === "phase1"} onClose={closeModalWithNavigation} title="AI Coaching Experience">
        <div className="w-full max-w-7xl mx-auto bg-white">
      {/* <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-2xl flex-shrink-0">
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        <button
          onClick={onClose}
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>
      </div> */}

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
        
      </Modal>

      <Modal isOpen={activeModal === "phase2"} onClose={closeModalWithNavigation} title="Job Matching Dashboard">
        <div className="p-6 max-h-[70vh] overflow-y-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-200">
          <div className="space-y-6">
            {/* Header - More Compact */}
            <div className="text-center border-b border-gray-100 pb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">🎉 Perfect Matches Found!</h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Based on your 85% interview score, we found 12 relevant opportunities. You've selected these 3 for our
                advocacy team.
              </p>
              <div className="flex items-center justify-center gap-4 mt-4">
                <Badge className="bg-green-100 text-green-800 px-3 py-1">
                  <Target className="w-4 h-4 mr-1" />3 Jobs Selected
                </Badge>
                <Badge className="bg-blue-100 text-blue-800 px-3 py-1">
                  <Users className="w-4 h-4 mr-1" />
                  Advocacy Starting
                </Badge>
              </div>
            </div>

            {/* Selected Jobs - More Compact */}
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Award className="w-6 h-6 text-green-600" />
                  Your Selected Opportunities
                </h4>
                <Badge className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-4 py-2 font-semibold">
                  Ready for Advocacy
                </Badge>
              </div>

              <div className="grid gap-4">
                {/* Job 1 - Stripe */}
                <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-300 rounded-xl p-6 shadow-lg relative">
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-green-500 text-white px-3 py-1 font-bold">✓ SELECTED</Badge>
                  </div>

                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center shadow-md">
                      <span className="text-white font-bold text-lg">S</span>
                    </div>
                    <div className="flex-1">
                      <h5 className="text-xl font-bold text-gray-900 mb-1">Senior Software Engineer</h5>
                      <p className="text-lg text-gray-600 mb-3">Stripe • San Francisco, CA</p>
                      <div className="flex items-center space-x-4 mb-3">
                        <Badge className="bg-green-100 text-green-800 px-3 py-1">$165K - $195K</Badge>
                        <Badge className="bg-blue-100 text-blue-800 px-3 py-1">Remote OK</Badge>
                        <Badge className="bg-purple-100 text-purple-800">Payments Team</Badge>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4 leading-relaxed">
                    Build the financial infrastructure for the internet. Work on payment processing systems handling
                    billions in transactions with focus on reliability and scale.
                  </p>

                  <div className="grid grid-cols-3 gap-4 bg-white/80 rounded-lg p-4 border border-green-200">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">92%</div>
                      <div className="text-sm text-gray-600">Match Score</div>
                      <div className="text-xs text-green-600">Excellent</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">84%</div>
                      <div className="text-sm text-gray-600">Response Rate</div>
                      <div className="text-xs text-blue-600">High</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">2-3</div>
                      <div className="text-sm text-gray-600">Weeks to Hire</div>
                      <div className="text-xs text-purple-600">Fast</div>
                    </div>
                  </div>
                  <div className="mt-4 text-center">
                    <Button
                      onClick={() => setActiveJobDetails("stripe")}
                      variant="outline"
                      className="w-full border-green-300 text-green-700 hover:bg-green-50"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View Job Details
                    </Button>
                  </div>
                </div>

                {/* Job 2 - Datadog */}
                <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-300 rounded-xl p-6 shadow-lg relative">
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-green-500 text-white px-3 py-1 font-bold">✓ SELECTED</Badge>
                  </div>

                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center shadow-md">
                      <span className="text-white font-bold text-lg">D</span>
                    </div>
                    <div className="flex-1">
                      <h5 className="text-xl font-bold text-gray-900 mb-1">Staff Software Engineer</h5>
                      <p className="text-lg text-gray-600 mb-3">Datadog • New York, NY</p>
                      <div className="flex items-center space-x-4 mb-3">
                        <Badge className="bg-green-100 text-green-800 px-3 py-1">$175K - $210K</Badge>
                        <Badge className="bg-blue-100 text-blue-800 px-3 py-1">Hybrid</Badge>
                        <Badge className="bg-purple-100 text-purple-800">Platform Team</Badge>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4 leading-relaxed">
                    Lead development of monitoring and observability platform used by 25,000+ customers. Focus on
                    distributed systems and real-time data processing.
                  </p>

                  <div className="grid grid-cols-3 gap-4 bg-white/80 rounded-lg p-4 border border-green-200">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">89%</div>
                      <div className="text-sm text-gray-600">Match Score</div>
                      <div className="text-xs text-green-600">Great</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">78%</div>
                      <div className="text-sm text-gray-600">Response Rate</div>
                      <div className="text-xs text-blue-600">Good</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">3-4</div>
                      <div className="text-sm text-gray-600">Weeks to Hire</div>
                      <div className="text-xs text-purple-600">Standard</div>
                    </div>
                  </div>
                  <div className="mt-4 text-center">
                    <Button
                      onClick={() => setActiveJobDetails("datadog")}
                      variant="outline"
                      className="w-full border-green-300 text-green-700 hover:bg-green-50"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View Job Details
                    </Button>
                  </div>
                </div>

                {/* Job 3 - Coinbase */}
                <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-300 rounded-xl p-6 shadow-lg relative">
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-green-500 text-white px-3 py-1 font-bold">✓ SELECTED</Badge>
                  </div>

                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center shadow-md">
                      <span className="text-white font-bold text-lg">C</span>
                    </div>
                    <div className="flex-1">
                      <h5 className="text-xl font-bold text-gray-900 mb-1">Principal Engineer</h5>
                      <p className="text-lg text-gray-600 mb-3">Coinbase • Remote</p>
                      <div className="flex items-center space-x-4 mb-3">
                        <Badge className="bg-green-100 text-green-800 px-3 py-1">$180K - $220K</Badge>
                        <Badge className="bg-blue-100 text-blue-800 px-3 py-1">Fully Remote</Badge>
                        <Badge className="bg-purple-100 text-purple-800 px-3 py-1">Crypto Platform</Badge>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4 leading-relaxed">
                    Architect next-generation cryptocurrency trading platform. Lead technical strategy for
                    high-frequency trading systems and blockchain infrastructure.
                  </p>

                  <div className="grid grid-cols-3 gap-4 bg-white/80 rounded-lg p-4 border border-green-200">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">87%</div>
                      <div className="text-sm text-gray-600">Match Score</div>
                      <div className="text-xs text-green-600">Great</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">81%</div>
                      <div className="text-sm text-gray-600">Response Rate</div>
                      <div className="text-xs text-blue-600">High</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">4-5</div>
                      <div className="text-sm text-gray-600">Weeks to Hire</div>
                      <div className="text-xs text-purple-600">Standard</div>
                    </div>
                  </div>
                  <div className="mt-4 text-center">
                    <Button
                      onClick={() => setActiveJobDetails("coinbase")}
                      variant="outline"
                      className="w-full border-green-300 text-green-700 hover:bg-green-50"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View Job Details
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Summary Stats - More Compact */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6 shadow-sm">
              <div className="text-center mb-4">
                <h4 className="text-lg font-bold text-gray-900 mb-1">Selection Summary</h4>
                <p className="text-gray-600">Your job selection performance</p>
              </div>
              <div className="grid grid-cols-4 gap-4 text-center">
                <div className="bg-white/80 p-4 rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-blue-600 mb-1">12</div>
                  <div className="text-gray-600 font-medium">Total Matches</div>
                  <div className="text-xs text-blue-600">From 2,500+ companies</div>
                </div>
                <div className="bg-white/80 p-4 rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-green-600 mb-1">3</div>
                  <div className="text-gray-600 font-medium">Selected Jobs</div>
                  <div className="text-xs text-green-600">Ready for advocacy</div>
                </div>
                <div className="bg-white/80 p-4 rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-purple-600 mb-1">89%</div>
                  <div className="text-gray-600 font-medium">Avg Match Score</div>
                  <div className="text-xs text-purple-600">Excellent alignment</div>
                </div>
                <div className="bg-white/80 p-4 rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-orange-600 mb-1">$187K</div>
                  <div className="text-gray-600 font-medium">Avg Salary</div>
                  <div className="text-xs text-orange-600">Above market rate</div>
                </div>
              </div>
            </div>

            {/* Next Steps - More Compact */}
            <div className="bg-gradient-to-r from-green-100 to-blue-100 border border-green-300 rounded-xl p-6 text-center">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg mx-auto mb-3">
                <ArrowRight className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">What Happens Next?</h4>
              <p className="text-gray-600 mb-4 max-w-2xl mx-auto">
                Our advocacy team will personally reach out to hiring managers at Stripe, Datadog, and Coinbase on your
                behalf with complete transparency.
              </p>
              <div className="flex items-center justify-center gap-4 text-sm">
                <div className="flex items-center gap-1 text-gray-700">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Personal outreach</span>
                </div>
                <div className="flex items-center gap-1 text-gray-700">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>100% transparency</span>
                </div>
                <div className="flex items-center gap-1 text-gray-700">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>Guaranteed interviews</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </Modal>

      <Modal isOpen={activeModal === "phase3"} onClose={closeModalWithNavigation} title="Transparency Dashboard">
        <div className="px-3 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-6">
        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
          <Card className="p-3 bg-white/70 backdrop-blur-sm border-blue-200 hover:shadow-lg transition-all duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 mb-1">Active Applications</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900">3</p>
                <p className="text-xs sm:text-xs text-green-600 flex items-center mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +2 this week
                </p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <Briefcase className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </Card>

          <Card className="p-3 bg-white/70 backdrop-blur-sm border-blue-200 hover:shadow-lg transition-all duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 mb-1">Interview Requests</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900">2</p>
                <p className="text-xs sm:text-xs text-blue-600 flex items-center mt-1">
                  <Calendar className="h-3 w-3 mr-1" />1 scheduled
                </p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <Video className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </Card>

          <Card className="p-3 bg-white/70 backdrop-blur-sm border-blue-200 hover:shadow-lg transition-all duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 mb-1">Profile Views</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900">12</p>
                <p className="text-xs sm:text-xs text-green-600 flex items-center mt-1">
                  <Eye className="h-3 w-3 mr-1" />
                  +5 today
                </p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <User className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </Card>

          <Card className="p-3 bg-white/70 backdrop-blur-sm border-blue-200 hover:shadow-lg transition-all duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 mb-1">Response Rate</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900">78%</p>
                <p className="text-xs sm:text-xs text-green-600 flex items-center mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Above average
                </p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <Activity className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Job Applications - Takes up 2 columns */}
          <div className="lg:col-span-2">
            <Card className="bg-white/70 backdrop-blur-sm border-blue-200">
              <div className="p-4 sm:p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-1">Job Applications</h2>
                    <p className="text-sm text-gray-600">Real-time tracking of your job search progress</p>
                  </div>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  {/* Job 1 - TechCorp Inc. */}
                  <Card className="p-4 sm:p-6 border-l-4 bg-blue-50 border-blue-300 hover:shadow-lg transition-all duration-200">
                    <div className="flex flex-col sm:flex-row items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <Briefcase className="h-5 w-5 text-blue-600" />
                          <h3 className="text-lg font-semibold text-gray-900">TechCorp Inc.</h3>
                          <Badge className="bg-green-100 text-green-800">Interview Scheduled</Badge>
                        </div>
                        <p className="text-gray-600 mb-2">Senior Software Engineer</p>
                        <p className="text-sm text-gray-500">Presented: January 15, 2024 10:30 AM</p>
                      </div>
                      <div className="flex items-center space-x-4 mt-2 sm:mt-0">
                        <div className="text-right">
                          <div className="text-2xl font-bold text-blue-600 mb-1">85%</div>
                          <Progress value={85} className="w-20 h-2" />
                        </div>
                        <div className="flex items-center space-x-1">
                          <div className="relative">
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700 border-blue-200 hover:border-blue-300 bg-blue-50/50 hover:bg-blue-100 transition-all duration-200 shadow-sm hover:shadow-md"
                            >
                              <MessageSquare className="h-4 w-4" />
                            </Button>
                            <div className="absolute -top-1 -right-1 bg-orange-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                              2
                            </div>
                          </div>
                          <div className="relative">
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700 border-blue-200 hover:border-blue-300 bg-blue-50/50 hover:bg-blue-100 transition-all duration-200 shadow-sm hover:shadow-md"
                            >
                              <Bell className="h-4 w-4" />
                            </Button>
                            <div className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                              3
                            </div>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700 border-blue-200 hover:border-blue-300 bg-blue-50/50 hover:bg-blue-100 transition-all duration-200 shadow-sm hover:shadow-md"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Interview Scheduled Section */}
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                      <div className="flex flex-col sm:flex-row items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium text-green-800 mb-2 flex items-center">
                            <Calendar className="h-4 w-4 mr-2" />
                            Scheduled Interview
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm mb-3">
                            <div>
                              <span className="text-green-700 font-medium">Date:</span>
                              <p className="text-green-900">January 22, 2024</p>
                            </div>
                            <div>
                              <span className="text-green-700 font-medium">Time:</span>
                              <p className="text-green-900">2:00 PM</p>
                            </div>
                            <div>
                              <span className="text-green-700 font-medium">Type:</span>
                              <p className="text-green-900">Initial Screening</p>
                            </div>
                            <div>
                              <span className="text-green-700 font-medium">Duration:</span>
                              <p className="text-green-900">30 minutes</p>
                            </div>
                          </div>
                          <div className="bg-green-100/50 border border-green-200 rounded-md p-2">
                            <p className="text-xs text-green-800 font-medium">
                              What's Next: Join 5 minutes early, review your portfolio, and prepare thoughtful questions
                              about the role.
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col space-y-2 ml-0 mt-3 sm:mt-0 sm:ml-4">
                          <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                            <Video className="h-3 w-3 mr-1" />
                            Join Interview
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-green-700 border-green-300 hover:bg-green-50 bg-white/50"
                          >
                            <Calendar className="h-3 w-3 mr-1" />
                            Reschedule
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Analytics Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
                      <div className="bg-blue-50 p-3 sm:p-4 rounded-lg border border-blue-200 hover:bg-blue-100 cursor-pointer transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <Mail className="h-5 w-5 text-blue-600" />
                        </div>
                        <div className="text-base sm:text-lg font-bold text-blue-700">2</div>
                        <div className="text-xs sm:text-xs text-blue-600">Emails Sent</div>
                        <div className="text-xs text-blue-500 opacity-70 mt-1">Click for details</div>
                      </div>

                      <div className="bg-blue-50 p-3 sm:p-4 rounded-lg border border-blue-200 hover:bg-blue-100 cursor-pointer transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <Phone className="h-5 w-5 text-blue-700" />
                        </div>
                        <div className="text-base sm:text-lg font-bold text-blue-800">1</div>
                        <div className="text-xs sm:text-xs text-blue-700">Calls Made</div>
                        <div className="text-xs text-blue-600 opacity-70 mt-1">Click for details</div>
                      </div>

                      <div className="bg-blue-50 p-3 sm:p-4 rounded-lg border border-blue-200 hover:bg-blue-100 cursor-pointer transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <Eye className="h-5 w-5 text-blue-500" />
                        </div>
                        <div className="text-base sm:text-lg font-bold text-blue-600">1</div>
                        <div className="text-xs sm:text-xs text-blue-500">Profile Views</div>
                        <div className="text-xs text-blue-400 opacity-70 mt-1">Click for details</div>
                      </div>

                      <div className="bg-blue-50 p-3 sm:p-4 rounded-lg border border-blue-200 hover:bg-blue-100 cursor-pointer transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <Video className="h-5 w-5 text-blue-800" />
                        </div>
                        <div className="text-base sm:text-lg font-bold text-blue-900">1</div>
                        <div className="text-xs sm:text-xs text-blue-800">Video Views</div>
                        <div className="text-xs text-blue-700 opacity-70 mt-1">Click for details</div>
                      </div>
                    </div>
                  </Card>

                  {/* Job 2 - InnovateLabs */}
                  <Card className="p-4 sm:p-6 border-l-4 bg-blue-50 border-blue-300 hover:shadow-lg transition-all duration-200">
                    <div className="flex flex-col sm:flex-row items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <Briefcase className="h-5 w-5 text-blue-600" />
                          <h3 className="text-lg font-semibold text-gray-900">InnovateLabs</h3>
                          <Badge className="bg-blue-100 text-blue-800">Invited for Interview</Badge>
                        </div>
                        <p className="text-gray-600 mb-2">Full Stack Developer</p>
                        <p className="text-sm text-gray-500">Presented: January 14, 2024 3:20 PM</p>
                      </div>
                      <div className="flex items-center space-x-4 mt-2 sm:mt-0">
                        <div className="text-right">
                          <div className="text-2xl font-bold text-blue-600 mb-1">65%</div>
                          <Progress value={65} className="w-20 h-2" />
                        </div>
                        <div className="flex items-center space-x-1">
                          <div className="relative">
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700 border-blue-200 hover:border-blue-300 bg-blue-50/50 hover:bg-blue-100 transition-all duration-200 shadow-sm hover:shadow-md"
                            >
                              <MessageSquare className="h-4 w-4" />
                            </Button>
                            <div className="absolute -top-1 -right-1 bg-orange-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                              1
                            </div>
                          </div>
                          <div className="relative">
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700 border-blue-200 hover:border-blue-300 bg-blue-50/50 hover:bg-blue-100 transition-all duration-200 shadow-sm hover:shadow-md"
                            >
                              <Bell className="h-4 w-4" />
                            </Button>
                            <div className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                              1
                            </div>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700 border-blue-200 hover:border-blue-300 bg-blue-50/50 hover:bg-blue-100 transition-all duration-200 shadow-sm hover:shadow-md"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Interview Invitation Section */}
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-4">
                      <div className="flex flex-col sm:flex-row items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium text-orange-800 mb-2 flex items-center">
                            <Calendar className="h-4 w-4 mr-2" />
                            Interview Invitation
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm mb-3">
                            <div>
                              <span className="text-orange-700 font-medium">Invited:</span>
                              <p className="text-orange-900">January 18, 2024</p>
                            </div>
                            <div>
                              <span className="text-orange-700 font-medium">Type:</span>
                              <p className="text-orange-900">Technical Interview</p>
                            </div>
                            <div>
                              <span className="text-orange-700 font-medium">Duration:</span>
                              <p className="text-orange-900">60 minutes</p>
                            </div>
                            <div>
                              <span className="text-orange-700 font-medium">Interviewer:</span>
                              <p className="text-orange-900">Mike Chen - Engineering Lead</p>
                            </div>
                          </div>
                          <div className="bg-orange-100/50 border border-orange-200 rounded-md p-2">
                            <p className="text-xs text-orange-800 font-medium">
                              What's Next: Choose your preferred time slot, confirm your availability, and prepare for
                              the interview.
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col space-y-2 ml-0 mt-3 sm:mt-0 sm:ml-4">
                          <Button size="sm" className="bg-orange-600 hover:bg-orange-700 text-white">
                            <Calendar className="h-3 w-3 mr-1" />
                            Schedule Interview
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-orange-700 border-orange-300 hover:bg-orange-50 bg-white/50"
                          >
                            <MessageSquare className="h-3 w-3 mr-1" />
                            Message Interviewer
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Analytics Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
                      <div className="bg-blue-50 p-3 sm:p-4 rounded-lg border border-blue-200 hover:bg-blue-100 cursor-pointer transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <Mail className="h-5 w-5 text-blue-600" />
                        </div>
                        <div className="text-base sm:text-lg font-bold text-blue-700">1</div>
                        <div className="text-xs sm:text-xs text-blue-600">Emails Sent</div>
                        <div className="text-xs text-blue-500 opacity-70 mt-1">Click for details</div>
                      </div>

                      <div className="bg-blue-50 p-3 sm:p-4 rounded-lg border border-blue-200 hover:bg-blue-100 cursor-pointer transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <Phone className="h-5 w-5 text-blue-700" />
                        </div>
                        <div className="text-base sm:text-lg font-bold text-blue-800">1</div>
                        <div className="text-xs sm:text-xs text-blue-700">Calls Made</div>
                        <div className="text-xs text-blue-600 opacity-70 mt-1">Click for details</div>
                      </div>

                      <div className="bg-blue-50 p-3 sm:p-4 rounded-lg border border-blue-200 hover:bg-blue-100 cursor-pointer transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <Eye className="h-5 w-5 text-blue-500" />
                        </div>
                        <div className="text-base sm:text-lg font-bold text-blue-600">2</div>
                        <div className="text-xs sm:text-xs text-blue-500">Profile Views</div>
                        <div className="text-xs text-blue-400 opacity-70 mt-1">Click for details</div>
                      </div>

                      <div className="bg-blue-50 p-3 sm:p-4 rounded-lg border border-blue-200 hover:bg-blue-100 cursor-pointer transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <Video className="h-5 w-5 text-blue-800" />
                        </div>
                        <div className="text-base sm:text-lg font-bold text-blue-900">2</div>
                        <div className="text-xs sm:text-xs text-blue-800">Video Views</div>
                        <div className="text-xs text-blue-700 opacity-70 mt-1">Click for details</div>
                      </div>
                    </div>
                  </Card>

                  {/* Job 3 - StartupXYZ */}
                  <Card className="p-4 sm:p-6 border-l-4 bg-purple-50 border-purple-300 hover:shadow-lg transition-all duration-200">
                    <div className="flex flex-col sm:flex-row items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <Briefcase className="h-5 w-5 text-purple-600" />
                          <h3 className="text-lg font-semibold text-gray-900">StartupXYZ</h3>
                          <Badge className="bg-purple-100 text-purple-800">In Progress</Badge>
                        </div>
                        <p className="text-gray-600 mb-2">Lead Frontend Engineer</p>
                        <p className="text-sm text-gray-500">Presented: January 10, 2024 11:45 AM</p>
                      </div>
                      <div className="flex items-center space-x-4 mt-2 sm:mt-0">
                        <div className="text-right">
                          <div className="text-2xl font-bold text-purple-600 mb-1">92%</div>
                          <Progress value={92} className="w-20 h-2" />
                        </div>
                        <div className="flex items-center space-x-1">
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-8 w-8 p-0 text-purple-600 hover:text-purple-700 border-purple-200 hover:border-purple-300 bg-purple-50/50 hover:bg-purple-100 transition-all duration-200 shadow-sm hover:shadow-md"
                          >
                            <MessageSquare className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-8 w-8 p-0 text-purple-600 hover:text-purple-700 border-purple-200 hover:border-purple-300 bg-purple-50/50 hover:bg-purple-100 transition-all duration-200 shadow-sm hover:shadow-md"
                          >
                            <Bell className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-8 w-8 p-0 text-purple-600 hover:text-purple-700 border-purple-200 hover:border-purple-300 bg-purple-50/50 hover:bg-purple-100 transition-all duration-200 shadow-sm hover:shadow-md"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Analytics Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
                      <div className="bg-purple-50 p-3 sm:p-4 rounded-lg border border-purple-200 hover:bg-purple-100 cursor-pointer transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <Mail className="h-5 w-5 text-purple-600" />
                        </div>
                        <div className="text-base sm:text-lg font-bold text-purple-700">1</div>
                        <div className="text-xs sm:text-xs text-purple-600">Emails Sent</div>
                        <div className="text-xs text-purple-500 opacity-70 mt-1">Click for details</div>
                      </div>

                      <div className="bg-purple-50 p-3 sm:p-4 rounded-lg border border-purple-200 hover:bg-purple-100 cursor-pointer transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <Phone className="h-5 w-5 text-purple-700" />
                        </div>
                        <div className="text-base sm:text-lg font-bold text-purple-800">1</div>
                        <div className="text-xs sm:text-xs text-purple-700">Calls Made</div>
                        <div className="text-xs text-purple-600 opacity-70 mt-1">Click for details</div>
                      </div>

                      <div className="bg-purple-50 p-3 sm:p-4 rounded-lg border border-purple-200 hover:bg-purple-100 cursor-pointer transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <Eye className="h-5 w-5 text-purple-500" />
                        </div>
                        <div className="text-base sm:text-lg font-bold text-purple-600">6</div>
                        <div className="text-xs sm:text-xs text-purple-500">Profile Views</div>
                        <div className="text-xs text-purple-400 opacity-70 mt-1">Click for details</div>
                      </div>

                      <div className="bg-purple-50 p-3 sm:p-4 rounded-lg border border-purple-200 hover:bg-purple-100 cursor-pointer transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <Video className="h-5 w-5 text-purple-800" />
                        </div>
                        <div className="text-base sm:text-lg font-bold text-purple-900">3</div>
                        <div className="text-xs sm:text-xs text-purple-800">Video Views</div>
                        <div className="text-xs text-purple-700 opacity-70 mt-1">Click for details</div>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-4 sm:space-y-6">
            {/* Messages Section */}
            <Card className="bg-white/70 backdrop-blur-sm border-blue-200">
              <div className="p-3 sm:p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900 flex items-center">
                    <MessageSquare className="h-4 w-4 mr-2 text-blue-600" />
                    Messages
                  </h3>
                  <Badge className="bg-blue-100 text-blue-800 text-xs">3 new</Badge>
                </div>
                <div className="space-y-3">
                  <div className="p-2 sm:p-3 rounded-lg border cursor-pointer transition-all hover:shadow-sm bg-blue-50 border-blue-200 hover:bg-blue-100">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="font-medium text-sm text-gray-900 truncate">TechCorp Inc.</h4>
                      <div className="flex items-center space-x-1 ml-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 mb-1 truncate">Interview confirmation</p>
                    <p className="text-xs text-gray-500 line-clamp-2">
                      Your interview is confirmed for January 22nd at 2:00 PM
                    </p>
                    <p className="text-xs text-gray-400 mt-1">2 hours ago</p>
                  </div>

                  <div className="p-2 sm:p-3 rounded-lg border cursor-pointer transition-all hover:shadow-sm bg-blue-50 border-blue-200 hover:bg-blue-100">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="font-medium text-sm text-gray-900 truncate">InnovateLabs</h4>
                      <div className="flex items-center space-x-1 ml-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 mb-1 truncate">Interview invitation</p>
                    <p className="text-xs text-gray-500 line-clamp-2">
                      We'd like to schedule a technical interview with you
                    </p>
                    <p className="text-xs text-gray-400 mt-1">1 day ago</p>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full mt-3 text-blue-600 border-blue-200 hover:bg-blue-50 bg-transparent"
                >
                  View All Messages
                </Button>
              </div>
            </Card>

            {/* Real-time Activity */}
            <Card className="bg-white/70 backdrop-blur-sm border-blue-200">
              <div className="p-3 sm:p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900 flex items-center">
                    <Activity className="h-4 w-4 mr-2 text-blue-600" />
                    Real-time Activity
                  </h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span>Live</span>
                  </div>
                </div>
                <div className="space-y-3 max-h-80 overflow-y-auto">
                  <div className="flex items-start space-x-2 sm:space-x-3 p-2 sm:p-3 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="flex-shrink-0 mt-0.5">
                      <MessageSquare className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">New message received from TechCorp Inc.</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <p className="text-xs text-gray-500">2024-01-17 3:45 PM</p>
                        <CheckCircle className="h-3 w-3 text-green-600" />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-2 sm:space-x-3 p-2 sm:p-3 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="flex-shrink-0 mt-0.5">
                      <Calendar className="h-4 w-4 text-blue-700" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">Interview request from InnovateLabs</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <p className="text-xs text-gray-500">2024-01-17 2:30 PM</p>
                        <CheckCircle className="h-3 w-3 text-green-600" />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-2 sm:space-x-3 p-2 sm:p-3 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="flex-shrink-0 mt-0.5">
                      <Mail className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">Email sent to hiring manager at TechCorp Inc.</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <p className="text-xs text-gray-500">2024-01-17 2:30 PM</p>
                        <CheckCircle className="h-3 w-3 text-green-600" />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-2 sm:space-x-3 p-2 sm:p-3 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="flex-shrink-0 mt-0.5">
                      <Eye className="h-4 w-4 text-blue-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">Profile viewed by InnovateLabs HR Manager</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <p className="text-xs text-gray-500">2024-01-17 1:45 PM</p>
                        <CheckCircle className="h-3 w-3 text-green-600" />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-2 sm:space-x-3 p-2 sm:p-3 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="flex-shrink-0 mt-0.5">
                      <Phone className="h-4 w-4 text-blue-700" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">Follow-up call made to StartupXYZ</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <p className="text-xs text-gray-500">2024-01-17 11:20 AM</p>
                        <Clock className="h-3 w-3 text-amber-600" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-white/70 backdrop-blur-sm border-blue-200">
              <div className="p-3 sm:p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900 flex items-center">
                    <Settings className="h-4 w-4 mr-2 text-blue-600" />
                    Quick Actions
                  </h3>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  <Button
                    variant="outline"
                    className="flex items-center justify-start space-x-2 sm:space-x-3 p-3 sm:p-4 h-auto text-left border-blue-200 hover:bg-blue-50 bg-transparent"
                    onClick={onNavigateToAccountSettings}
                  >
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <Settings className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">Account Settings</div>
                      <div className="text-xs text-gray-500">Manage your profile and preferences</div>
                    </div>
                  </Button>

                  <Button
                    variant="outline"
                    className="flex items-center justify-start space-x-2 sm:space-x-3 p-3 sm:p-4 h-auto text-left border-blue-200 hover:bg-blue-50 bg-transparent"
                    onClick={() => console.log("Navigate to profile view")}
                  >
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <User className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">View Profile</div>
                      <div className="text-xs text-gray-500">Review your public profile</div>
                    </div>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
      </Modal>
    </div>
  )
}
