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
  Legend,
} from "recharts";
import {
  TrendingUp,
  Download,
  Calendar,
  Layers,
  Users,
  Briefcase,
  Award,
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

const hiringMetrics = [
  { name: "Week 1", ScreeningTime: 4.2, InterviewTime: 8.5 },
  { name: "Week 2", ScreeningTime: 3.8, InterviewTime: 8.0 },
  { name: "Week 3", ScreeningTime: 3.5, InterviewTime: 7.2 },
  { name: "Week 4", ScreeningTime: 2.8, InterviewTime: 6.8 },
];

const platformUsage = [
  { name: "Mon", ActiveSessions: 240, APIRequests: 800 },
  { name: "Tue", ActiveSessions: 320, APIRequests: 1100 },
  { name: "Wed", ActiveSessions: 290, APIRequests: 950 },
  { name: "Thu", ActiveSessions: 340, APIRequests: 1200 },
  { name: "Fri", ActiveSessions: 410, APIRequests: 1450 },
  { name: "Sat", ActiveSessions: 180, APIRequests: 500 },
  { name: "Sun", ActiveSessions: 150, APIRequests: 420 },
];

export default function AdminReportsPage() {
  const [reportRange, setReportRange] = useState("Month");

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-gray-50 dark:from-[#0b0c10] dark:to-[#0f0f12] px-6 py-6 transition-colors my-12">
      {/* Decorative Blurs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-indigo-100/40 dark:bg-indigo-900/10 rounded-full filter blur-3xl -z-10" />
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-green-100/30 dark:bg-green-900/10 rounded-full filter blur-3xl -z-10" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-indigo-700 dark:text-indigo-400">System Analytics Reports</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">System performance, candidate screening latency, and platform activities</p>
          </div>
        </div>

        <div className="flex gap-2">
          {["Week", "Month", "Year"].map((range) => (
            <Button
              key={range}
              variant={reportRange === range ? "default" : "outline"}
              onClick={() => setReportRange(range)}
              className={`rounded-full h-8 px-4 text-xs font-semibold ${reportRange === range ? "bg-indigo-600 hover:bg-indigo-700 text-white" : "border-indigo-200 text-indigo-700 dark:border-indigo-800 dark:text-indigo-300"}`}
            >
              This {range}
            </Button>
          ))}
          <Button variant="outline" className="border-indigo-200 text-indigo-700 dark:border-indigo-800 dark:text-indigo-300 rounded-full h-8 px-3 text-xs font-semibold gap-1.5">
            <Download className="w-3.5 h-3.5" /> Export PDF
          </Button>
        </div>
      </div>

      {/* Key Analytical Numbers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-white dark:bg-[#111827] border border-indigo-100 dark:border-indigo-900/20 p-5 rounded-3xl shadow-sm">
          <CardHeader className="p-0 pb-2">
            <CardDescription className="text-xs font-semibold uppercase text-indigo-600 dark:text-indigo-400 tracking-wider">Screening Time Reduction</CardDescription>
          </CardHeader>
          <CardContent className="p-0 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-gray-800 dark:text-gray-100">-33.3%</span>
            <Badge className="bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300 border-0">Down to 2.8 days avg</Badge>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#111827] border border-indigo-100 dark:border-indigo-900/20 p-5 rounded-3xl shadow-sm">
          <CardHeader className="p-0 pb-2">
            <CardDescription className="text-xs font-semibold uppercase text-indigo-600 dark:text-indigo-400 tracking-wider">Average Match Score Accuracy</CardDescription>
          </CardHeader>
          <CardContent className="p-0 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-gray-800 dark:text-gray-100">94.2%</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">Feedback score consensus</span>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#111827] border border-indigo-100 dark:border-indigo-900/20 p-5 rounded-3xl shadow-sm">
          <CardHeader className="p-0 pb-2">
            <CardDescription className="text-xs font-semibold uppercase text-indigo-600 dark:text-indigo-400 tracking-wider">API Health Status</CardDescription>
          </CardHeader>
          <CardContent className="p-0 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-gray-800 dark:text-gray-100">99.99%</span>
            <span className="text-xs text-green-600 dark:text-green-400 font-semibold">12ms avg latency</span>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Screening Latency Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <span className="w-1.5 h-5 bg-indigo-600 rounded-full inline-block" />
                Recruitment Latency Improvement (Days)
              </CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={hiringMetrics} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
                  <defs>
                    <linearGradient id="colorScreening" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0.1} />
                    </linearGradient>
                    <linearGradient id="colorInterview" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#e0e0e0" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" stroke="#9ca3af" axisLine={false} tickLine={false} />
                  <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="ScreeningTime" stroke="#6366f1" fillOpacity={1} fill="url(#colorScreening)" strokeWidth={2} />
                  <Area type="monotone" dataKey="InterviewTime" stroke="#10b981" fillOpacity={1} fill="url(#colorInterview)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Platform Daily Traffic Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
          <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <span className="w-1.5 h-5 bg-green-500 rounded-full inline-block" />
                API Traffic vs Daily Active Sessions
              </CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={platformUsage} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
                  <CartesianGrid stroke="#e0e0e0" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" stroke="#9ca3af" axisLine={false} tickLine={false} />
                  <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="ActiveSessions" fill="#6366f1" barSize={20} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="APIRequests" fill="#10b981" barSize={20} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
