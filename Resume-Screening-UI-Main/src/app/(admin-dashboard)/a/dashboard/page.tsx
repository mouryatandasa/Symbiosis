"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Users,
  Briefcase,
  Layers,
  Activity,
  AlertTriangle,
  CheckCircle,
  Database,
  ArrowUpRight,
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

const systemActivity = [
  { id: 1, type: "user", text: "New recruiter account created: HR @ Amazon", time: "2 mins ago" },
  { id: 2, type: "job", text: "New Job Posted: Senior AI Researcher", time: "15 mins ago" },
  { id: 3, type: "alert", text: "High server CPU usage detected: 89%", time: "1 hour ago" },
  { id: 4, type: "database", text: "Automatic system backup completed successfully", time: "3 hours ago" },
];

const userGrowthData = [
  { name: "Jan", Candidates: 120, Recruiters: 20 },
  { name: "Feb", Candidates: 180, Recruiters: 32 },
  { name: "Mar", Candidates: 250, Recruiters: 45 },
  { name: "Apr", Candidates: 380, Recruiters: 60 },
  { name: "May", Candidates: 540, Recruiters: 85 },
];

const appFunnelData = [
  { name: "Resumes Uploaded", value: 1200 },
  { name: "AI Screened", value: 850 },
  { name: "Shortlisted", value: 340 },
  { name: "Offered", value: 80 },
];

export default function AdminDashboardPage() {
  const [stats] = useState({
    totalUsers: 1420,
    totalJobs: 340,
    totalApps: 2470,
    systemStatus: "Healthy",
  });

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-gray-50 dark:from-[#0b0c10] dark:to-[#0f0f12] px-6 py-6 transition-colors my-12">
      {/* Decorative Blurs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-indigo-100/40 dark:bg-indigo-900/10 rounded-full filter blur-3xl -z-10" />
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-green-100/30 dark:bg-green-900/10 rounded-full filter blur-3xl -z-10" />

      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
        <div>
          <h1 className="text-xl font-bold text-indigo-700 dark:text-indigo-400">System Dashboard</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Real-time metrics, system health, and analytics</p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full gap-1">
          System Logs <ArrowUpRight className="w-4 h-4" />
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white dark:bg-[#111827] border border-indigo-100 dark:border-indigo-900/20 p-5 rounded-3xl shadow-sm">
          <CardHeader className="p-0 pb-2">
            <CardDescription className="text-xs font-semibold uppercase text-indigo-600 dark:text-indigo-400 tracking-wider">Total Active Users</CardDescription>
          </CardHeader>
          <CardContent className="p-0 flex items-center justify-between">
            <div>
              <span className="text-3xl font-bold text-gray-800 dark:text-gray-100">{stats.totalUsers}</span>
              <p className="text-xs text-green-600 mt-1 font-medium">+15% this week</p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center text-indigo-600">
              <Users className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-[#111827] border border-indigo-100 dark:border-indigo-900/20 p-5 rounded-3xl shadow-sm">
          <CardHeader className="p-0 pb-2">
            <CardDescription className="text-xs font-semibold uppercase text-indigo-600 dark:text-indigo-400 tracking-wider">Jobs Posted</CardDescription>
          </CardHeader>
          <CardContent className="p-0 flex items-center justify-between">
            <div>
              <span className="text-3xl font-bold text-gray-800 dark:text-gray-100">{stats.totalJobs}</span>
              <p className="text-xs text-indigo-600 dark:text-indigo-400 mt-1 font-medium">45 pending approval</p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center text-indigo-600">
              <Briefcase className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-[#111827] border border-indigo-100 dark:border-indigo-900/20 p-5 rounded-3xl shadow-sm">
          <CardHeader className="p-0 pb-2">
            <CardDescription className="text-xs font-semibold uppercase text-indigo-600 dark:text-indigo-400 tracking-wider">Resumes Screened</CardDescription>
          </CardHeader>
          <CardContent className="p-0 flex items-center justify-between">
            <div>
              <span className="text-3xl font-bold text-gray-800 dark:text-gray-100">{stats.totalApps}</span>
              <p className="text-xs text-green-600 mt-1 font-medium">98.2% AI match accuracy</p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center text-indigo-600">
              <Layers className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-[#111827] border border-indigo-100 dark:border-indigo-900/20 p-5 rounded-3xl shadow-sm">
          <CardHeader className="p-0 pb-2">
            <CardDescription className="text-xs font-semibold uppercase text-indigo-600 dark:text-indigo-400 tracking-wider">System Health</CardDescription>
          </CardHeader>
          <CardContent className="p-0 flex items-center justify-between">
            <div>
              <span className="text-3xl font-bold text-gray-800 dark:text-gray-100">{stats.systemStatus}</span>
              <p className="text-xs text-indigo-600 dark:text-indigo-400 mt-1 font-medium">All nodes online</p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-green-100 dark:bg-green-900/40 flex items-center justify-center text-green-600">
              <CheckCircle className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* User Growth Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <span className="w-1.5 h-5 bg-indigo-600 rounded-full inline-block" />
                User Signups Trend
              </CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={userGrowthData} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
                  <CartesianGrid stroke="#e0e0e0" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" stroke="#9ca3af" axisLine={false} tickLine={false} />
                  <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Line type="monotone" dataKey="Candidates" stroke="#6366f1" strokeWidth={3} dot={{ fill: "#6366f1" }} />
                  <Line type="monotone" dataKey="Recruiters" stroke="#10b981" strokeWidth={3} dot={{ fill: "#10b981" }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Funnel/Activity Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
          <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <span className="w-1.5 h-5 bg-green-500 rounded-full inline-block" />
                Platform Usage Metrics
              </CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={appFunnelData} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
                  <CartesianGrid stroke="#e0e0e0" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" stroke="#9ca3af" axisLine={false} tickLine={false} />
                  <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#10b981" barSize={40} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* System Activity Feed */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }} className="lg:col-span-2">
          <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Activity className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                System Activity Feed
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {systemActivity.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-700/50">
                  <div className="flex items-center gap-3">
                    <span className={`w-2.5 h-2.5 rounded-full ${activity.type === "alert" ? "bg-red-500" : activity.type === "job" ? "bg-indigo-500" : activity.type === "database" ? "bg-green-500" : "bg-blue-500"}`} />
                    <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{activity.text}</span>
                  </div>
                  <span className="text-xs text-gray-400 dark:text-gray-500">{activity.time}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
