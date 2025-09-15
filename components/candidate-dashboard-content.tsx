"use client"

import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import {
  TrendingUp,
  Briefcase,
  Video,
  Eye,
  User,
  Activity,
  MessageSquare,
  Bell,
  Mail,
  Phone,
  CheckCircle,
  Clock,
  Settings,
  Calendar,
  X,
} from "lucide-react"

interface CandidateDashboardContentProps {
  title?: string
  onClose?: () => void
}

export function CandidateDashboardContent({ title = "Candidate Dashboard", onClose }: CandidateDashboardContentProps) {
  const onNavigateToAccountSettings = () => {
    console.log("Navigate to account settings")
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-2xl flex-shrink-0">
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        <button
          onClick={onClose}
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>
      </div>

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
    </div>
  )
}
