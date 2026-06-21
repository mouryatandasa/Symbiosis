"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ClipboardList,
  Clock,
  CheckCircle2,
  AlertCircle,
  Play,
  BarChart3,
  Award,
  ChevronRight,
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
import { Progress } from "@/src/components/ui/progress";
import Link from "next/link";

const assessments = [
  {
    id: "1",
    title: "JavaScript Fundamentals",
    description: "Core JS concepts: closures, prototypes, async patterns, DOM manipulation",
    duration: "30 min",
    questions: 25,
    difficulty: "Intermediate",
    status: "completed" as const,
    score: 88,
    maxScore: 100,
    completedDate: "June 18, 2026",
  },
  {
    id: "2",
    title: "React & Component Architecture",
    description: "Hooks, state management, performance optimization, testing patterns",
    duration: "45 min",
    questions: 30,
    difficulty: "Advanced",
    status: "completed" as const,
    score: 72,
    maxScore: 100,
    completedDate: "June 15, 2026",
  },
  {
    id: "3",
    title: "TypeScript Proficiency",
    description: "Type system, generics, utility types, declaration files, type guards",
    duration: "35 min",
    questions: 28,
    difficulty: "Intermediate",
    status: "available" as const,
    score: 0,
    maxScore: 100,
  },
  {
    id: "4",
    title: "System Design Basics",
    description: "Scalability, load balancing, caching strategies, database design",
    duration: "60 min",
    questions: 20,
    difficulty: "Advanced",
    status: "available" as const,
    score: 0,
    maxScore: 100,
  },
  {
    id: "5",
    title: "Data Structures & Algorithms",
    description: "Arrays, trees, graphs, sorting, dynamic programming, complexity analysis",
    duration: "50 min",
    questions: 35,
    difficulty: "Advanced",
    status: "available" as const,
    score: 0,
    maxScore: 100,
  },
  {
    id: "6",
    title: "CSS & Web Accessibility",
    description: "Flexbox, Grid, responsive design, ARIA labels, semantic HTML",
    duration: "25 min",
    questions: 20,
    difficulty: "Beginner",
    status: "expired" as const,
    score: 0,
    maxScore: 100,
  },
];

const statusConfig = {
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    color: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  },
  available: {
    label: "Available",
    icon: Play,
    color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  },
  expired: {
    label: "Expired",
    icon: AlertCircle,
    color: "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400",
  },
};

const difficultyColor: Record<string, string> = {
  Beginner: "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300",
  Intermediate: "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300",
  Advanced: "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300",
};

export default function AssessmentsPage() {
  const completedCount = assessments.filter((a) => a.status === "completed").length;
  const averageScore = assessments.filter((a) => a.status === "completed").length > 0
    ? Math.round(assessments.filter((a) => a.status === "completed").reduce((sum, a) => sum + a.score, 0) / completedCount)
    : 0;

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-gray-50 dark:from-[#0f1a1a] dark:to-[#0a1414] px-6 py-6 transition-colors">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center text-white">
            <ClipboardList className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">Assessments</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Test your skills and boost your profile</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Completed</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{completedCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Average Score</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{averageScore}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Available</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {assessments.filter((a) => a.status === "available").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Assessment List */}
      <div className="space-y-4">
        {assessments.map((assessment, index) => {
          const status = statusConfig[assessment.status];
          const StatusIcon = status.icon;
          return (
            <motion.div
              key={assessment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card className="group bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-5">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">{assessment.title}</h3>
                        <Badge className={`text-[10px] border-0 ${status.color}`}>
                          <StatusIcon className="w-3 h-3 mr-0.5" />{status.label}
                        </Badge>
                        <Badge className={`text-[10px] border-0 ${difficultyColor[assessment.difficulty]}`}>
                          {assessment.difficulty}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{assessment.description}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500 dark:text-gray-400">
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{assessment.duration}</span>
                        <span>{assessment.questions} questions</span>
                        {assessment.completedDate && <span>Completed {assessment.completedDate}</span>}
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      {assessment.status === "completed" && (
                        <div className="text-center">
                          <p className="text-2xl font-bold text-gray-900 dark:text-white">{assessment.score}%</p>
                          <Progress value={assessment.score} className="h-1.5 w-20 bg-gray-200 dark:bg-gray-800 mt-1" />
                        </div>
                      )}
                      {assessment.status === "available" && (
                        <Link href={`/u/assessments/${assessment.id}`}>
                          <Button className="gap-2 rounded-xl">
                            <Play className="w-4 h-4" /> Start Test
                          </Button>
                        </Link>
                      )}
                      {assessment.status === "completed" && (
                        <Link href={`/u/assessments/${assessment.id}/results`}>
                          <Button variant="outline" className="gap-2 rounded-xl">
                            View Results <ChevronRight className="w-4 h-4" />
                          </Button>
                        </Link>
                      )}
                      {assessment.status === "expired" && (
                        <Button variant="outline" disabled className="gap-2 rounded-xl opacity-50">
                          Expired
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
