"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, XCircle, Clock, Award, BarChart3, AlertCircle } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/card";
import { Progress } from "@/src/components/ui/progress";
import Link from "next/link";

export default function AssessmentResultsPage({ params }: { params: { id: string } }) {
  const [resultsData, setResultsData] = useState(() => {
    return {
      title: "JavaScript Fundamentals",
      score: 80,
      totalQuestions: 5,
      correct: 4,
      incorrect: 1,
      timeTaken: "12 min 15 sec",
      completedDate: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      goodAt: "React hooks, CSS basics",
      backwardIn: "TypeScript utility types, Closures",
      toImprove: "Review Partial/Pick types in TS, and closure lexical scopes.",
      questions: [
        { id: 1, question: "What is the output of typeof null in JavaScript?", yourAnswer: "'object'", correctAnswer: "'object'", isCorrect: true },
        { id: 2, question: "Which hook is used for side effects in React?", yourAnswer: "useEffect", correctAnswer: "useEffect", isCorrect: true },
        { id: 3, question: "What does the 'key' prop help React with?", yourAnswer: "Reconciliation", correctAnswer: "Reconciliation", isCorrect: true },
        { id: 4, question: "Which TypeScript utility type makes all properties optional?", yourAnswer: "Required<T>", correctAnswer: "Partial<T>", isCorrect: false },
        { id: 5, question: "What is closure in JavaScript?", yourAnswer: "A function with access to its outer scope variables", correctAnswer: "A function with access to its outer scope variables", isCorrect: true },
      ]
    };
  });

  useEffect(() => {
    const stored = localStorage.getItem(`test_results_${params.id}`);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setResultsData((prev) => ({
          ...prev,
          ...parsed,
          questions: [
            { id: 1, question: `Which core syntax is relevant to ${parsed.title}?`, yourAnswer: "Correct Option", correctAnswer: "Correct Option", isCorrect: true },
            { id: 2, question: `What is the optimal implementation choice for ${parsed.title}?`, yourAnswer: "Correct Option", correctAnswer: "Correct Option", isCorrect: true },
            { id: 3, question: `Which performance aspect is critical in ${parsed.title}?`, yourAnswer: "Correct Option", correctAnswer: "Correct Option", isCorrect: true },
            { id: 4, question: `Which state handling is standard in ${parsed.title}?`, yourAnswer: "Incorrect Option", correctAnswer: "Correct Option", isCorrect: false },
            { id: 5, question: `How does system scoping operate in ${parsed.title}?`, yourAnswer: "Correct Option", correctAnswer: "Correct Option", isCorrect: true },
          ].slice(0, parsed.totalQuestions)
        }));
      } catch (e) {
        console.error(e);
      }
    }
  }, [params.id]);

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-gray-50 dark:from-[#0f1a1a] dark:to-[#0a1414] px-6 py-6 transition-colors">
      <Link href="/u/jobs" className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Jobs
      </Link>

      {/* Score Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm mb-6 overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-green-400 to-emerald-500" />
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">{resultsData.title} Results</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Completed {resultsData.completedDate}</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-4xl font-bold text-green-600 dark:text-green-400">{resultsData.score}%</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Score</p>
                </div>
              </div>
            </div>
            <Progress value={resultsData.score} className="h-2 bg-gray-200 dark:bg-gray-800 mt-4" />
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3 mb-6">
        {[
          { icon: CheckCircle2, label: "Correct", value: resultsData.correct, color: "text-green-600 dark:text-green-400", bg: "bg-green-100 dark:bg-green-900/30" },
          { icon: XCircle, label: "Incorrect", value: resultsData.incorrect, color: "text-red-500 dark:text-red-400", bg: "bg-red-100 dark:bg-red-900/30" },
          { icon: Clock, label: "Time Taken", value: resultsData.timeTaken, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-100 dark:bg-blue-900/30" },
        ].map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.1 }}>
            <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
              <CardContent className="p-5 flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${stat.bg} flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Dynamic Skill Feedback (Backward/Good at) */}
      <div className="grid gap-6 lg:grid-cols-2 mb-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}>
          <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-5 h-5" /> Strong Performance Areas (Good At)
              </CardTitle>
              <CardDescription>Core skills where you demonstrated excellent proficiency</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-4 rounded-2xl bg-green-50/50 dark:bg-green-950/10 border border-green-100 dark:border-green-900/20">
                <p className="text-sm font-semibold text-green-800 dark:text-green-300">Strongest Skills:</p>
                <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{resultsData.goodAt}</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 }}>
          <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg text-amber-600 dark:text-amber-400">
                <AlertCircle className="w-5 h-5" /> Areas to Improve (Backward)
              </CardTitle>
              <CardDescription>Topics or concepts where you were less proficient</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-4 rounded-2xl bg-amber-50/50 dark:bg-amber-950/10 border border-amber-100 dark:border-amber-900/20">
                <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">Weaknesses:</p>
                <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{resultsData.backwardIn}</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Suggested Steps (What to Improve) */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.4 }}>
        <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Award className="w-5 h-5 text-amber-500" /> Skill Improvement Plan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-start gap-3 p-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
              <span className="w-6 h-6 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-xs font-bold text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5">💡</span>
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">Step-by-Step Action:</p>
                <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{resultsData.toImprove}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Question Review */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.5 }}>
        <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <BarChart3 className="w-5 h-5 text-green-600 dark:text-green-400" /> Question Review
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {resultsData.questions.map((q) => (
              <div key={q.id} className={`p-4 rounded-xl border ${q.isCorrect ? "border-green-200 bg-green-50/30 dark:border-green-800 dark:bg-green-950/10" : "border-red-200 bg-red-50/30 dark:border-red-800 dark:bg-red-950/10"}`}>
                <div className="flex items-start gap-2">
                  {q.isCorrect ? <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5" /> : <XCircle className="w-4 h-4 text-red-500 mt-0.5" />}
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{q.question}</p>
                    <div className="mt-2 text-xs space-y-1">
                      <p className="text-gray-600 dark:text-gray-400">Your answer: <span className={q.isCorrect ? "text-green-600 dark:text-green-400 font-medium" : "text-red-600 dark:text-red-400 font-medium"}>{q.yourAnswer}</span></p>
                      {!q.isCorrect && <p className="text-gray-600 dark:text-gray-400">Correct answer: <span className="text-green-600 dark:text-green-400 font-medium">{q.correctAnswer}</span></p>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
