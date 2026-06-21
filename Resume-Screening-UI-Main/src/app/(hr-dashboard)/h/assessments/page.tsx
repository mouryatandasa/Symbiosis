"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ClipboardList, Plus, Users, BarChart3, Clock, Eye, Settings2 } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Progress } from "@/src/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/src/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/src/components/ui/dialog";
import { Input } from "@/src/components/ui/input";

const assessments = [
  { id: 1, title: "JavaScript Fundamentals", assignedTo: 12, completed: 8, avgScore: 76, duration: "30 min", difficulty: "Intermediate", status: "Active" },
  { id: 2, title: "React & Component Architecture", assignedTo: 10, completed: 6, avgScore: 72, duration: "45 min", difficulty: "Advanced", status: "Active" },
  { id: 3, title: "TypeScript Proficiency", assignedTo: 8, completed: 3, avgScore: 81, duration: "35 min", difficulty: "Intermediate", status: "Active" },
  { id: 4, title: "System Design Basics", assignedTo: 5, completed: 5, avgScore: 68, duration: "60 min", difficulty: "Advanced", status: "Completed" },
  { id: 5, title: "CSS & Accessibility", assignedTo: 15, completed: 0, avgScore: 0, duration: "25 min", difficulty: "Beginner", status: "Draft" },
];

const candidateResults = [
  { name: "Alex Johnson", assessment: "JavaScript Fundamentals", score: 88, time: "24 min", status: "Passed" },
  { name: "Sarah Chen", assessment: "React Architecture", score: 72, time: "40 min", status: "Passed" },
  { name: "Mike Rodriguez", assessment: "JavaScript Fundamentals", score: 65, time: "28 min", status: "Needs Review" },
  { name: "Emily Park", assessment: "TypeScript Proficiency", score: 91, time: "30 min", status: "Passed" },
  { name: "Anna Lee", assessment: "React Architecture", score: 58, time: "45 min", status: "Failed" },
];

const statusColor: Record<string, string> = {
  Active: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  Completed: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
  Draft: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
};

const resultColor: Record<string, string> = {
  Passed: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  Failed: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
  "Needs Review": "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
};

export default function HRAssessmentsPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const totalAssigned = assessments.reduce((s, a) => s + a.assignedTo, 0);
  const totalCompleted = assessments.reduce((s, a) => s + a.completed, 0);

  return (
    <div className="h-full flex flex-col p-4 lg:p-6 bg-white dark:bg-gray-950 my-12 rounded-2xl shadow-lg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-86 bg-purple-100/30 dark:bg-purple-900/10 rounded-full filter blur-3xl -z-10 transform translate-x-1/3 -translate-y-1/3" />

      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-purple-500 flex items-center justify-center text-white"><ClipboardList className="w-5 h-5" /></div>
          <div>
            <h1 className="text-xl font-bold text-purple-700 dark:text-purple-400">Assessments</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Create, assign, and review candidate assessments</p>
          </div>
        </div>
        <Button onClick={() => setIsCreateOpen(true)} className="gap-2 bg-purple-600 hover:bg-purple-700 rounded-xl"><Plus className="w-4 h-4" />Create Assessment</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {[
          { icon: ClipboardList, label: "Total Assessments", value: assessments.length, color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-100 dark:bg-purple-900/30" },
          { icon: Users, label: "Total Assigned", value: totalAssigned, color: "text-green-600 dark:text-green-400", bg: "bg-green-100 dark:bg-green-900/30" },
          { icon: BarChart3, label: "Completed", value: totalCompleted, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-100 dark:bg-blue-900/30" },
        ].map((stat, i) => (
          <Card key={i} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl">
            <CardContent className="p-5 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full ${stat.bg} flex items-center justify-center`}><stat.icon className={`w-5 h-5 ${stat.color}`} /></div>
              <div><p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p><p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p></div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Assessments Table */}
      <Card className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden mb-6">
        <CardHeader><CardTitle className="text-base flex items-center gap-2"><span className="w-1 h-5 bg-purple-500 rounded-full" />Assessment Library</CardTitle></CardHeader>
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50 dark:bg-gray-800/50"><TableHead className="text-xs">Assessment</TableHead><TableHead className="text-xs">Difficulty</TableHead><TableHead className="text-xs">Duration</TableHead><TableHead className="text-xs">Assigned</TableHead><TableHead className="text-xs">Completion</TableHead><TableHead className="text-xs">Avg Score</TableHead><TableHead className="text-xs">Status</TableHead></TableRow>
          </TableHeader>
          <TableBody>
            {assessments.map((a) => (
              <TableRow key={a.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/30">
                <TableCell className="text-sm font-medium text-gray-900 dark:text-gray-100">{a.title}</TableCell>
                <TableCell><Badge className={`text-[10px] border-0 ${a.difficulty === "Beginner" ? "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300" : a.difficulty === "Intermediate" ? "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300" : "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300"}`}>{a.difficulty}</Badge></TableCell>
                <TableCell className="text-sm text-gray-600 dark:text-gray-400"><Clock className="w-3.5 h-3.5 inline mr-1" />{a.duration}</TableCell>
                <TableCell className="text-sm text-gray-700 dark:text-gray-300">{a.assignedTo}</TableCell>
                <TableCell><div className="flex items-center gap-2"><Progress value={a.assignedTo > 0 ? (a.completed / a.assignedTo) * 100 : 0} className="h-1.5 w-16 bg-gray-200 dark:bg-gray-800" /><span className="text-xs text-gray-500">{a.completed}/{a.assignedTo}</span></div></TableCell>
                <TableCell className="text-sm font-medium text-gray-900 dark:text-white">{a.avgScore > 0 ? `${a.avgScore}%` : "—"}</TableCell>
                <TableCell><Badge className={`text-[10px] border-0 ${statusColor[a.status]}`}>{a.status}</Badge></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Recent Results */}
      <Card className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
        <CardHeader><CardTitle className="text-base flex items-center gap-2"><span className="w-1 h-5 bg-green-500 rounded-full" />Recent Results</CardTitle></CardHeader>
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50 dark:bg-gray-800/50"><TableHead className="text-xs">Candidate</TableHead><TableHead className="text-xs">Assessment</TableHead><TableHead className="text-xs">Score</TableHead><TableHead className="text-xs">Time</TableHead><TableHead className="text-xs">Result</TableHead></TableRow>
          </TableHeader>
          <TableBody>
            {candidateResults.map((r, i) => (
              <TableRow key={i} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/30">
                <TableCell className="text-sm font-medium text-gray-900 dark:text-gray-100">{r.name}</TableCell>
                <TableCell className="text-sm text-gray-600 dark:text-gray-400">{r.assessment}</TableCell>
                <TableCell className={`text-sm font-bold ${r.score >= 80 ? "text-green-600" : r.score >= 60 ? "text-amber-600" : "text-red-600"}`}>{r.score}%</TableCell>
                <TableCell className="text-sm text-gray-500 dark:text-gray-400">{r.time}</TableCell>
                <TableCell><Badge className={`text-[10px] border-0 ${resultColor[r.status]}`}>{r.status}</Badge></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl">
          <DialogHeader><DialogTitle className="text-gray-900 dark:text-gray-100">Create New Assessment</DialogTitle></DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5"><label className="text-sm font-medium text-gray-700 dark:text-gray-300">Title</label><Input placeholder="e.g., Python Backend Assessment" /></div>
            <div className="space-y-1.5"><label className="text-sm font-medium text-gray-700 dark:text-gray-300">Duration</label><Input placeholder="e.g., 45 min" /></div>
            <div className="space-y-1.5"><label className="text-sm font-medium text-gray-700 dark:text-gray-300">Number of Questions</label><Input type="number" placeholder="25" /></div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setIsCreateOpen(false)}>Cancel</Button><Button className="bg-purple-600 hover:bg-purple-700" onClick={() => setIsCreateOpen(false)}>Create Assessment</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
