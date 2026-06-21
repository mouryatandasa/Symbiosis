"use client";
import { motion } from "framer-motion";
import { ArrowLeft, Mail, MapPin, Phone, Briefcase, Award, CheckCircle2, XCircle, Calendar, FileText, Star } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Progress } from "@/src/components/ui/progress";
import { Avatar, AvatarFallback } from "@/src/components/ui/avatar";
import Link from "next/link";

const candidate = {
  name: "Alex Johnson", email: "alex.johnson@email.com", phone: "+1 (555) 123-4567",
  location: "San Francisco, CA", role: "Senior Frontend Developer", score: 94,
  status: "Interview", appliedDate: "June 18, 2026",
  bio: "Passionate frontend engineer with 4+ years building modern web apps with React, TypeScript, and Next.js.",
  skills: [
    { name: "React", level: 95, match: true }, { name: "TypeScript", level: 90, match: true },
    { name: "Next.js", level: 85, match: true }, { name: "Node.js", level: 78, match: false },
    { name: "CSS/Tailwind", level: 92, match: true }, { name: "GraphQL", level: 45, match: false },
  ],
  experience: [
    { title: "Senior Frontend Developer", company: "TechCorp Solutions", period: "2024 – Present" },
    { title: "Frontend Developer", company: "StartupXYZ", period: "2022 – 2023" },
  ],
  interviewHistory: [
    { date: "Jun 20, 2026", type: "Technical Screen", result: "Passed", notes: "Strong React knowledge" },
    { date: "Jun 25, 2026", type: "System Design", result: "Scheduled", notes: "Upcoming" },
  ],
};

export default function CandidateDetailPage() {
  return (
    <div className="h-full flex flex-col p-4 lg:p-6 bg-white dark:bg-gray-950 my-12 rounded-2xl shadow-lg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-86 bg-purple-100/30 dark:bg-purple-900/10 rounded-full filter blur-3xl -z-10 transform translate-x-1/3 -translate-y-1/3" />
      <Link href="/h/candidates" className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 mb-6"><ArrowLeft className="w-4 h-4" /> Back to Candidates</Link>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Card className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden">
            <div className="h-20 bg-gradient-to-r from-purple-400 to-purple-600 dark:from-purple-700 dark:to-purple-900" />
            <CardContent className="relative pt-0 pb-6 px-6">
              <div className="-mt-10 mb-4">
                <Avatar className="h-20 w-20 border-4 border-white dark:border-gray-900 shadow-lg">
                  <AvatarFallback className="bg-gradient-to-br from-purple-400 to-purple-600 text-white text-2xl font-bold">{candidate.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                </Avatar>
              </div>
              <div className="flex items-center gap-2 mb-1"><h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">{candidate.name}</h2><Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300 border-0 text-xs">{candidate.status}</Badge></div>
              <p className="text-sm text-purple-600 dark:text-purple-400 font-medium">{candidate.role}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">{candidate.bio}</p>
              <div className="mt-4 space-y-2.5">
                <p className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"><Mail className="w-4 h-4 text-purple-600 dark:text-purple-400" />{candidate.email}</p>
                <p className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"><Phone className="w-4 h-4 text-purple-600 dark:text-purple-400" />{candidate.phone}</p>
                <p className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"><MapPin className="w-4 h-4 text-purple-600 dark:text-purple-400" />{candidate.location}</p>
                <p className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"><Calendar className="w-4 h-4 text-purple-600 dark:text-purple-400" />Applied {candidate.appliedDate}</p>
              </div>
              <div className="mt-5 flex gap-2">
                <Button className="flex-1 rounded-xl bg-purple-600 hover:bg-purple-700">Schedule Interview</Button>
                <Button variant="outline" className="flex-1 rounded-xl border-purple-300 text-purple-700 dark:border-purple-600 dark:text-purple-300">Message</Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Match Score */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
            <Card className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl">
              <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Star className="w-5 h-5 text-amber-500" />Match Score</CardTitle></CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 mb-4">
                  <p className="text-4xl font-bold text-purple-600 dark:text-purple-400">{candidate.score}%</p>
                  <Progress value={candidate.score} className="h-2 flex-1 bg-gray-200 dark:bg-gray-800" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Skills */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}>
            <Card className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl">
              <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Award className="w-5 h-5 text-purple-600 dark:text-purple-400" />Skills Assessment</CardTitle></CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {candidate.skills.map((skill) => (
                    <div key={skill.name} className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                          {skill.match ? <CheckCircle2 className="w-3.5 h-3.5 text-green-500" /> : <XCircle className="w-3.5 h-3.5 text-amber-500" />}
                          {skill.name}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-1.5 bg-gray-200 dark:bg-gray-800" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Interview History */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 }}>
            <Card className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl">
              <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Calendar className="w-5 h-5 text-green-600 dark:text-green-400" />Interview History</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {candidate.interviewHistory.map((iv, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/50">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{iv.type}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{iv.date} · {iv.notes}</p>
                    </div>
                    <Badge className={`border-0 ${iv.result === "Passed" ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300" : "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"}`}>{iv.result}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Experience */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.4 }}>
            <Card className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl">
              <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Briefcase className="w-5 h-5 text-purple-600 dark:text-purple-400" />Experience</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {candidate.experience.map((exp, i) => (
                  <div key={i} className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/50">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{exp.title}</p>
                    <p className="text-xs text-purple-600 dark:text-purple-400">{exp.company} · {exp.period}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
