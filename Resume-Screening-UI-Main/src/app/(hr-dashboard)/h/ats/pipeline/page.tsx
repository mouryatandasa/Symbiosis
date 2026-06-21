"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  TrendingUp,
  Clock,
  ArrowLeft,
  Users,
  Award,
  Calendar,
  AlertCircle,
  Briefcase,
} from "lucide-react";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import Link from "next/link";

const funnelData = [
  { stage: "Applied", candidates: 120, conversion: 100 },
  { stage: "Screening", candidates: 85, conversion: 70.8 },
  { stage: "Interview", candidates: 34, conversion: 28.3 },
  { stage: "Offer", candidates: 8, conversion: 6.7 },
  { stage: "Hired", candidates: 5, conversion: 4.2 },
];

const durationData = [
  { stage: "Applied", days: 2 },
  { stage: "Screening", days: 5 },
  { stage: "Interview", days: 8 },
  { stage: "Offer", days: 4 },
  { stage: "Hired", days: 3 },
];

const rejectionReasons = [
  { name: "Skill Gap", value: 45, color: "#8b5cf6" },
  { name: "Experience", value: 25, color: "#a855f7" },
  { name: "Salary Expectation", value: 15, color: "#10b981" },
  { name: "Culture Fit", value: 10, color: "#ec4899" },
  { name: "Other", value: 5, color: "#6b7280" },
];

export default function PipelineAnalyticsPage() {
  const [timePeriod, setTimePeriod] = useState("30");

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-gray-50 dark:from-[#0b0c10] dark:to-[#0f0f12] px-6 py-6 transition-colors my-12">
      {/* Decorative Blurs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-purple-100/40 dark:bg-purple-900/10 rounded-full filter blur-3xl -z-10" />
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-green-100/30 dark:bg-green-900/10 rounded-full filter blur-3xl -z-10" />

      {/* Back to ATS */}
      <Link href="/h/ats" className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Kanban Board
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-purple-600 flex items-center justify-center text-white">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-purple-700 dark:text-purple-400">Pipeline Analytics</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Conversion funnel & time-to-hire metrics</p>
          </div>
        </div>
        
        <div className="flex gap-2">
          {["30", "90", "365"].map((period) => (
            <Button
              key={period}
              variant={timePeriod === period ? "default" : "outline"}
              onClick={() => setTimePeriod(period)}
              className={`rounded-full h-8 px-4 text-xs font-semibold ${timePeriod === period ? "bg-purple-600 hover:bg-purple-700 text-white" : "border-purple-200 text-purple-700 dark:border-purple-800 dark:text-purple-300"}`}
            >
              Last {period} Days
            </Button>
          ))}
        </div>
      </div>

      {/* Top Level KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-white dark:bg-[#111827] border border-purple-100 dark:border-purple-900/20 p-5 rounded-3xl shadow-sm">
          <CardHeader className="p-0 pb-2">
            <CardDescription className="text-xs font-semibold uppercase text-purple-600 dark:text-purple-400 tracking-wider">Average Time to Hire</CardDescription>
          </CardHeader>
          <CardContent className="p-0 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-gray-800 dark:text-gray-100">22 Days</span>
            <Badge className="bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300 border-0">-4 days vs last month</Badge>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#111827] border border-purple-100 dark:border-purple-900/20 p-5 rounded-3xl shadow-sm">
          <CardHeader className="p-0 pb-2">
            <CardDescription className="text-xs font-semibold uppercase text-purple-600 dark:text-purple-400 tracking-wider">Pass-through Rate</CardDescription>
          </CardHeader>
          <CardContent className="p-0 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-gray-800 dark:text-gray-100">4.2%</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">Application to Hire</span>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#111827] border border-purple-100 dark:border-purple-900/20 p-5 rounded-3xl shadow-sm">
          <CardHeader className="p-0 pb-2">
            <CardDescription className="text-xs font-semibold uppercase text-purple-600 dark:text-purple-400 tracking-wider">Active Candidates</CardDescription>
          </CardHeader>
          <CardContent className="p-0 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-gray-800 dark:text-gray-100">128 Candidates</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">Across all stages</span>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recruitment Funnel Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <span className="w-1.5 h-5 bg-purple-600 rounded-full inline-block" />
                Hiring Funnel (Candidates Count)
              </CardTitle>
              <CardDescription>Number of candidates at each pipeline stage</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={funnelData} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
                  <defs>
                    <linearGradient id="funnelColor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#e0e0e0" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="stage" stroke="#9ca3af" axisLine={false} tickLine={false} />
                  <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(255, 255, 255, 0.8)",
                      borderColor: "#d1d5db",
                      borderRadius: "0.375rem",
                    }}
                  />
                  <Bar dataKey="candidates" fill="url(#funnelColor)" barSize={40} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Time-in-Stage Area Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
          <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <span className="w-1.5 h-5 bg-green-500 rounded-full inline-block" />
                Average Days in Stage
              </CardTitle>
              <CardDescription>Days candidates stay in each stage before moving forward</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={durationData} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
                  <defs>
                    <linearGradient id="durationColor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#e0e0e0" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="stage" stroke="#9ca3af" axisLine={false} tickLine={false} />
                  <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(255, 255, 255, 0.8)",
                      borderColor: "#d1d5db",
                      borderRadius: "0.375rem",
                    }}
                  />
                  <Area type="monotone" dataKey="days" stroke="#10b981" fillOpacity={1} fill="url(#durationColor)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Rejection Reasons Pie Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}>
          <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <span className="w-1.5 h-5 bg-purple-600 rounded-full inline-block" />
                Drop-off Analysis
              </CardTitle>
              <CardDescription>Primary reasons candidates drop out of the pipeline</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row items-center justify-around gap-4 h-[280px]">
              <div className="w-[180px] h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={rejectionReasons} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                      {rejectionReasons.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2">
                {rejectionReasons.map((item) => (
                  <div key={item.name} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="font-semibold">{item.value}%</span>
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Bottleneck Alert Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 }}>
          <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm h-full flex flex-col justify-between">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-500" />
                Pipeline Insights
              </CardTitle>
              <CardDescription>AI-generated suggestions for optimizing your hiring workflow</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 flex-1">
              <div className="p-4 rounded-2xl bg-amber-50/50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/20">
                <h4 className="text-sm font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                  <Clock className="w-4 h-4" /> Interview Stage Bottleneck
                </h4>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 leading-relaxed">
                  Candidates are spending an average of 8 days in the Interview stage. This is 3 days longer than your company target. Consider enabling auto-scheduling.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-purple-50/50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-900/20">
                <h4 className="text-sm font-semibold text-purple-800 dark:text-purple-300 flex items-center gap-1.5">
                  <Award className="w-4 h-4" /> Resume Screening Quality
                </h4>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 leading-relaxed">
                  SkillSage screening match score matches 92% of candidates shortlisted for interviews, reducing initial screening review time by 15 hours this month.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
