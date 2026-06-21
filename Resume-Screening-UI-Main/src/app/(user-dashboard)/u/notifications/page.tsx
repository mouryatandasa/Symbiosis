"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Bell,
  BellOff,
  Check,
  CheckCheck,
  FileText,
  Calendar,
  TrendingUp,
  MessageSquare,
  Briefcase,
  AlertCircle,
  Trash2,
} from "lucide-react";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/src/components/ui/tabs";

interface Notification {
  id: number;
  type: "resume" | "interview" | "rank" | "message" | "job" | "system";
  title: string;
  description: string;
  time: string;
  read: boolean;
}

const iconMap = {
  resume: FileText,
  interview: Calendar,
  rank: TrendingUp,
  message: MessageSquare,
  job: Briefcase,
  system: AlertCircle,
};

const iconColorMap = {
  resume: "text-green-600 dark:text-green-400",
  interview: "text-blue-600 dark:text-blue-400",
  rank: "text-amber-600 dark:text-amber-400",
  message: "text-violet-600 dark:text-violet-400",
  job: "text-emerald-600 dark:text-emerald-400",
  system: "text-red-500 dark:text-red-400",
};

const iconBgMap = {
  resume: "bg-green-100 dark:bg-green-900/30",
  interview: "bg-blue-100 dark:bg-blue-900/30",
  rank: "bg-amber-100 dark:bg-amber-900/30",
  message: "bg-violet-100 dark:bg-violet-900/30",
  job: "bg-emerald-100 dark:bg-emerald-900/30",
  system: "bg-red-100 dark:bg-red-900/30",
};

const initialNotifications: Notification[] = [
  {
    id: 1,
    type: "resume",
    title: "Resume Analysis Complete",
    description: "Your resume has been analyzed. Score: 82/100. View detailed feedback and improvement suggestions.",
    time: "2 minutes ago",
    read: false,
  },
  {
    id: 2,
    type: "interview",
    title: "Interview Scheduled",
    description: "Your interview for Frontend Developer at TechCorp has been scheduled for June 25, 2026 at 10:00 AM.",
    time: "1 hour ago",
    read: false,
  },
  {
    id: 3,
    type: "rank",
    title: "Ranking Updated",
    description: "Your candidate ranking has improved to 92nd percentile for Software Engineer positions.",
    time: "3 hours ago",
    read: false,
  },
  {
    id: 4,
    type: "message",
    title: "New Message from Recruiter",
    description: "Sarah from TechCorp sent you a message regarding your application.",
    time: "5 hours ago",
    read: true,
  },
  {
    id: 5,
    type: "job",
    title: "New Job Match Found",
    description: "A new Full Stack Developer position at StartupXYZ matches your profile with 87% compatibility.",
    time: "1 day ago",
    read: true,
  },
  {
    id: 6,
    type: "system",
    title: "Profile Incomplete",
    description: "Complete your profile to increase visibility to recruiters. Add your portfolio link and certifications.",
    time: "2 days ago",
    read: true,
  },
  {
    id: 7,
    type: "resume",
    title: "Resume Tips Available",
    description: "Based on your target roles, we have 3 new recommendations to improve your resume.",
    time: "3 days ago",
    read: true,
  },
  {
    id: 8,
    type: "interview",
    title: "Interview Reminder",
    description: "Reminder: Your mock interview practice session is tomorrow at 2:00 PM.",
    time: "4 days ago",
    read: true,
  },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  
  useEffect(() => {
    const stored = localStorage.getItem("latest_test_notification");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setNotifications((prev) => {
          if (prev.some((n) => n.id === parsed.id)) return prev;
          return [parsed, ...prev];
        });
      } catch (e) {
        console.error(e);
      }
    }
  }, []);
  const [activeTab, setActiveTab] = useState("all");

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredNotifications = notifications.filter((n) => {
    if (activeTab === "unread") return !n.read;
    if (activeTab === "read") return n.read;
    return true;
  });

  const toggleRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-gray-50 dark:from-[#0f1a1a] dark:to-[#0a1414] px-6 py-6 transition-colors">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center text-white">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">Notifications</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}` : "All caught up!"}
            </p>
          </div>
        </div>

        {unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={markAllRead} className="gap-2">
            <CheckCheck className="w-4 h-4" />
            Mark all read
          </Button>
        )}
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
        <TabsList className="bg-gray-100 dark:bg-gray-800">
          <TabsTrigger value="all" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700">
            All
            <Badge className="ml-2 bg-gray-200 text-gray-700 dark:bg-gray-600 dark:text-gray-200 text-[10px] px-1.5">
              {notifications.length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="unread" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700">
            Unread
            {unreadCount > 0 && (
              <Badge className="ml-2 bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 text-[10px] px-1.5">
                {unreadCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="read" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700">
            Read
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          {filteredNotifications.length === 0 ? (
            <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-2xl">
              <CardContent className="flex flex-col items-center justify-center py-16">
                <BellOff className="w-12 h-12 text-gray-300 dark:text-gray-600 mb-4" />
                <p className="text-gray-500 dark:text-gray-400 text-sm">No notifications to show</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {filteredNotifications.map((notification, index) => {
                const Icon = iconMap[notification.type];
                return (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Card
                      className={`group bg-white dark:bg-[#111827] border rounded-2xl transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 cursor-pointer ${
                        notification.read
                          ? "border-gray-200 dark:border-gray-700"
                          : "border-green-200 dark:border-green-800 bg-green-50/30 dark:bg-green-950/10"
                      }`}
                    >
                      <CardContent className="flex items-start gap-4 p-4">
                        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${iconBgMap[notification.type]}`}>
                          <Icon className={`w-5 h-5 ${iconColorMap[notification.type]}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <h3 className={`text-sm font-semibold ${notification.read ? "text-gray-700 dark:text-gray-300" : "text-gray-900 dark:text-gray-100"}`}>
                                {notification.title}
                              </h3>
                              {!notification.read && (
                                <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
                              )}
                            </div>
                            <span className="text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap">
                              {notification.time}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                            {notification.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 rounded-full"
                            onClick={(e) => { e.stopPropagation(); toggleRead(notification.id); }}
                            title={notification.read ? "Mark unread" : "Mark read"}
                          >
                            <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 rounded-full"
                            onClick={(e) => { e.stopPropagation(); deleteNotification(notification.id); }}
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4 text-red-500 dark:text-red-400" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}