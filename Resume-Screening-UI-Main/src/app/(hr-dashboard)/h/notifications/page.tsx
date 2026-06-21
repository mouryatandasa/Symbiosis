"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, BellOff, Check, CheckCheck, FileText, Calendar, Users, UserPlus, AlertCircle, Trash2, Briefcase } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/src/components/ui/tabs";

const iconMap: Record<string, any> = { application: FileText, interview: Calendar, candidate: Users, hire: UserPlus, system: AlertCircle, job: Briefcase };
const iconColorMap: Record<string, string> = { application: "text-purple-600 dark:text-purple-400", interview: "text-green-600 dark:text-green-400", candidate: "text-blue-600 dark:text-blue-400", hire: "text-emerald-600 dark:text-emerald-400", system: "text-red-500 dark:text-red-400", job: "text-amber-600 dark:text-amber-400" };
const iconBgMap: Record<string, string> = { application: "bg-purple-100 dark:bg-purple-900/30", interview: "bg-green-100 dark:bg-green-900/30", candidate: "bg-blue-100 dark:bg-blue-900/30", hire: "bg-emerald-100 dark:bg-emerald-900/30", system: "bg-red-100 dark:bg-red-900/30", job: "bg-amber-100 dark:bg-amber-900/30" };

interface Notification { id: number; type: string; title: string; description: string; time: string; read: boolean; }

const initialNotifications: Notification[] = [
  { id: 1, type: "application", title: "New Application Received", description: "John Doe applied for Senior Frontend Developer. Match score: 92%.", time: "5 min ago", read: false },
  { id: 2, type: "interview", title: "Interview Tomorrow", description: "Reminder: Interview with Sarah Chen for Full Stack Engineer at 10:00 AM.", time: "30 min ago", read: false },
  { id: 3, type: "candidate", title: "Candidate Shortlisted", description: "AI has shortlisted 5 candidates for the React Developer position.", time: "2 hours ago", read: false },
  { id: 4, type: "hire", title: "Offer Accepted", description: "Mike Rodriguez has accepted the offer for Backend Engineer.", time: "4 hours ago", read: true },
  { id: 5, type: "job", title: "Job Posting Expiring", description: "Your UI/UX Designer posting expires in 2 days. Consider renewing.", time: "1 day ago", read: true },
  { id: 6, type: "system", title: "System Update", description: "New ATS features are now available. Check the pipeline view for drag-and-drop updates.", time: "2 days ago", read: true },
];

export default function HRNotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [activeTab, setActiveTab] = useState("all");
  const unreadCount = notifications.filter((n) => !n.read).length;
  const filtered = notifications.filter((n) => { if (activeTab === "unread") return !n.read; if (activeTab === "read") return n.read; return true; });
  const toggleRead = (id: number) => setNotifications((p) => p.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));
  const markAllRead = () => setNotifications((p) => p.map((n) => ({ ...n, read: true })));
  const deleteNotification = (id: number) => setNotifications((p) => p.filter((n) => n.id !== id));

  return (
    <div className="h-full flex flex-col p-4 lg:p-6 bg-white dark:bg-gray-950 my-12 rounded-2xl shadow-lg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-86 bg-purple-100/30 dark:bg-purple-900/10 rounded-full filter blur-3xl -z-10 transform translate-x-1/3 -translate-y-1/3" />
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-purple-500 flex items-center justify-center text-white"><Bell className="w-5 h-5" /></div>
          <div>
            <h1 className="text-xl font-bold text-purple-700 dark:text-purple-400">Notifications</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">{unreadCount > 0 ? `${unreadCount} unread` : "All caught up!"}</p>
          </div>
        </div>
        {unreadCount > 0 && <Button variant="outline" size="sm" onClick={markAllRead} className="gap-2"><CheckCheck className="w-4 h-4" />Mark all read</Button>}
      </div>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-4">
        <TabsList className="bg-gray-100 dark:bg-gray-800">
          <TabsTrigger value="all" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700">All <Badge className="ml-2 bg-gray-200 text-gray-700 dark:bg-gray-600 dark:text-gray-200 text-[10px] px-1.5">{notifications.length}</Badge></TabsTrigger>
          <TabsTrigger value="unread" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700">Unread {unreadCount > 0 && <Badge className="ml-2 bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300 text-[10px] px-1.5">{unreadCount}</Badge>}</TabsTrigger>
          <TabsTrigger value="read" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700">Read</TabsTrigger>
        </TabsList>
        <TabsContent value={activeTab} className="mt-4">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16"><BellOff className="w-12 h-12 text-gray-300 dark:text-gray-600 mb-4" /><p className="text-gray-500 dark:text-gray-400 text-sm">No notifications</p></div>
          ) : (
            <div className="space-y-3">{filtered.map((n, i) => { const Icon = iconMap[n.type] || AlertCircle; return (
              <motion.div key={n.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.05 }}>
                <Card className={`group border rounded-2xl transition-all hover:shadow-md cursor-pointer ${n.read ? "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700" : "bg-purple-50/30 dark:bg-purple-950/10 border-purple-200 dark:border-purple-800"}`}>
                  <CardContent className="flex items-start gap-4 p-4">
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${iconBgMap[n.type] || "bg-gray-100"}`}><Icon className={`w-5 h-5 ${iconColorMap[n.type] || "text-gray-500"}`} /></div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <h3 className={`text-sm font-semibold ${n.read ? "text-gray-700 dark:text-gray-300" : "text-gray-900 dark:text-gray-100"}`}>{n.title}</h3>
                          {!n.read && <span className="w-2 h-2 rounded-full bg-purple-500 flex-shrink-0" />}
                        </div>
                        <span className="text-xs text-gray-400 whitespace-nowrap">{n.time}</span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{n.description}</p>
                    </div>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={(e) => { e.stopPropagation(); toggleRead(n.id); }}><Check className="w-4 h-4 text-purple-600 dark:text-purple-400" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={(e) => { e.stopPropagation(); deleteNotification(n.id); }}><Trash2 className="w-4 h-4 text-red-500" /></Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ); })}</div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
