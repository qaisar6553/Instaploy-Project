"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Target, Users, Award, Eye, ArrowRight, X } from "lucide-react"

interface JobMatchingContentProps {
  title: string
  onClose: () => void
}

export function JobMatchingContent({ title, onClose }: JobMatchingContentProps) {
  const [activeJobDetails, setActiveJobDetails] = useState<string | null>(null)

  return (
    <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-2xl flex-shrink-0">
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        <button
          onClick={onClose}
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Content */}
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
    </div>
  )
}
