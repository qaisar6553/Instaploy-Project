"use client"
import { Badge } from "@/components/ui/badge"
import { X, Shield, Award, Video, Brain, Users, Briefcase, Target, MessageSquare, Phone, Mail } from "lucide-react"
import { useState, useEffect } from "react"

interface CandidateProfileModalProps {
  candidate: any
  setIsProfileModalOpen: (open: boolean) => void
}

export default function CandidateProfileModal({ candidate, setIsProfileModalOpen }: CandidateProfileModalProps) {
  const [activeTab, setActiveTab] = useState("overview")

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[1000] p-4">
      <div className="relative w-full max-w-7xl h-[95vh] bg-white rounded-3xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-4 duration-700 flex flex-col">
        <div className="relative h-32 md:h-48 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 overflow-hidden flex-shrink-0">
          <button
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setIsProfileModalOpen(false)
            }}
            className="absolute top-4 md:top-6 right-4 md:right-6 w-10 h-10 md:w-12 md:h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 z-50"
          >
            <X className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          <div className="relative z-10 h-full flex items-center justify-between px-4 md:px-6 py-4">
            <div className="flex items-center gap-4 md:gap-6">
              <div className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 p-1 shadow-2xl">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-white">
                  <img
                    src={candidate.profileImage || "/placeholder.svg"}
                    alt={candidate.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="text-white">
                <h1 className="text-xl md:text-3xl font-bold mb-1 md:mb-2">{candidate.name}</h1>
                <p className="text-sm md:text-lg text-blue-200 mb-2 md:mb-3">{candidate.role}</p>
                <div className="flex flex-wrap gap-1 md:gap-2">
                  <Badge className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2 md:px-3 py-1 text-xs">
                    <Shield className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border-b border-gray-200 px-4 md:px-12 flex-shrink-0 overflow-x-auto">
          <div className="flex space-x-4 md:space-x-8 min-w-max">
            {[
              { id: "overview", label: "Overview", icon: Users },
              { id: "ai-assessment", label: "AI Assessment", icon: Brain },
              { id: "video", label: "Video Interview", icon: Video },
              { id: "resume", label: "Resume & CV", icon: Briefcase },
              { id: "skills", label: "Skills Matrix", icon: Target },
              { id: "references", label: "References", icon: Award },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-4 px-2 border-b-2 font-medium text-sm transition-all duration-300 ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="min-h-full">
            {activeTab === "overview" && (
              <div className="p-4 md:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <div className="w-6 h-6 bg-blue-500 rounded-lg flex items-center justify-center">
                          <Users className="w-4 h-4 text-white" />
                        </div>
                        About {candidate.name}
                      </h3>
                      <p className="text-gray-700 leading-relaxed">{candidate.bio}</p>
                    </div>
                  </div>
                  <div className="lg:col-span-1 space-y-6">
                    <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-100">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <div className="w-6 h-6 bg-yellow-500 rounded-lg flex items-center justify-center">
                          <MessageSquare className="w-4 h-4 text-white" />
                        </div>
                        Contact
                      </h3>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-700">{candidate.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-700">{candidate.email}</span>
                        </div>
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
  )
}


