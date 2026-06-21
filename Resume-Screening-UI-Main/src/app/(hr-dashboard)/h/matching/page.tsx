"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Target, Search, ArrowUpDown, Star, CheckCircle2, XCircle, Eye } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Progress } from "@/src/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/src/components/ui/select";
import { Avatar, AvatarFallback } from "@/src/components/ui/avatar";

const jobs = [
  { id: "1", title: "Senior Frontend Developer", department: "Engineering", openings: 2 },
  { id: "2", title: "Full Stack Engineer", department: "Engineering", openings: 1 },
  { id: "3", title: "UI/UX Designer", department: "Design", openings: 1 },
];

const matchResults: Record<string, { name: string; score: number; matchingSkills: string[]; missingSkills: string[]; status: string }[]> = {
  "1": [
    { name: "Alex Johnson", score: 94, matchingSkills: ["React", "TypeScript", "Next.js"], missingSkills: ["GraphQL"], status: "Interview" },
    { name: "Anna Lee", score: 92, matchingSkills: ["React", "TypeScript", "GraphQL"], missingSkills: [], status: "Interview" },
    { name: "Amy Zhang", score: 81, matchingSkills: ["React", "CSS"], missingSkills: ["TypeScript", "Next.js"], status: "Applied" },
    { name: "James Brown", score: 79, matchingSkills: ["JavaScript", "Node.js"], missingSkills: ["React", "TypeScript"], status: "Applied" },
  ],
  "2": [
    { name: "Sarah Chen", score: 88, matchingSkills: ["Node.js", "React", "PostgreSQL"], missingSkills: ["Docker"], status: "Screening" },
    { name: "Mike Rodriguez", score: 82, matchingSkills: ["Python", "Django"], missingSkills: ["React", "Node.js"], status: "Applied" },
  ],
  "3": [
    { name: "Lisa Wang", score: 85, matchingSkills: ["React", "Figma", "CSS"], missingSkills: [], status: "Screening" },
  ],
};

export default function MatchingPage() {
  const [selectedJob, setSelectedJob] = useState("1");
  const candidates = matchResults[selectedJob] || [];
  const selectedJobData = jobs.find(j => j.id === selectedJob)!;

  return (
    <div className="h-full flex flex-col p-4 lg:p-6 bg-white dark:bg-gray-950 my-12 rounded-2xl shadow-lg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-86 bg-purple-100/30 dark:bg-purple-900/10 rounded-full filter blur-3xl -z-10 transform translate-x-1/3 -translate-y-1/3" />

      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-purple-500 flex items-center justify-center text-white"><Target className="w-5 h-5" /></div>
          <div>
            <h1 className="text-xl font-bold text-purple-700 dark:text-purple-400">Job Matching</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">AI-powered candidate-job matching analysis</p>
          </div>
        </div>
      </div>

      {/* Job Selector */}
      <div className="mb-6">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Select Job Position</label>
        <Select value={selectedJob} onValueChange={setSelectedJob}>
          <SelectTrigger className="w-full sm:w-[400px] bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-xl">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            {jobs.map(j => <SelectItem key={j.id} value={j.id}>{j.title} — {j.department} ({j.openings} opening{j.openings > 1 ? "s" : ""})</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {/* Results */}
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-gray-600 dark:text-gray-400">{candidates.length} candidates matched for <span className="font-medium text-gray-900 dark:text-gray-100">{selectedJobData.title}</span></p>
        <Button variant="ghost" size="sm" className="gap-1 text-gray-500"><ArrowUpDown className="w-4 h-4" /> Sort by score</Button>
      </div>

      <div className="space-y-4">
        {candidates.sort((a, b) => b.score - a.score).map((candidate, index) => (
          <motion.div key={candidate.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: index * 0.05 }}>
            <Card className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl hover:shadow-md transition-all">
              <CardContent className="p-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Avatar className="h-12 w-12"><AvatarFallback className="bg-gradient-to-br from-purple-400 to-purple-600 text-white font-bold">{candidate.name.split(" ").map(n => n[0]).join("")}</AvatarFallback></Avatar>
                      <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-bold text-white ${candidate.score >= 90 ? "bg-green-500" : candidate.score >= 80 ? "bg-amber-500" : "bg-gray-400"}`}>
                        {index + 1}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">{candidate.name}</h3>
                      <Badge className={`text-[10px] border-0 mt-1 ${candidate.status === "Interview" ? "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300" : candidate.status === "Screening" ? "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300" : "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"}`}>{candidate.status}</Badge>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Matching Skills</p>
                      <div className="flex flex-wrap gap-1">{candidate.matchingSkills.map(s => <Badge key={s} className="text-[10px] bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 border-0 gap-0.5"><CheckCircle2 className="w-2.5 h-2.5" />{s}</Badge>)}</div>
                    </div>
                    {candidate.missingSkills.length > 0 && (
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Missing</p>
                        <div className="flex flex-wrap gap-1">{candidate.missingSkills.map(s => <Badge key={s} className="text-[10px] bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300 border-0 gap-0.5"><XCircle className="w-2.5 h-2.5" />{s}</Badge>)}</div>
                      </div>
                    )}
                    <div className="text-center">
                      <p className={`text-2xl font-bold ${candidate.score >= 90 ? "text-green-600 dark:text-green-400" : candidate.score >= 80 ? "text-amber-600 dark:text-amber-400" : "text-gray-600 dark:text-gray-400"}`}>{candidate.score}%</p>
                      <Progress value={candidate.score} className="h-1.5 w-16 bg-gray-200 dark:bg-gray-800 mt-1" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
