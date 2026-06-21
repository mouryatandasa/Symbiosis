"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import api from "@/src/lib/api";
import {
  Building2,
  MapPin,
  DollarSign,
  Clock,
  ArrowLeft,
  Star,
  CheckCircle2,
  XCircle,
  Send,
  Sparkles,
  ClipboardList,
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/src/components/ui/dialog";
import Link from "next/link";

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const [job, setJob] = useState<any>(null);
  const [applied, setApplied] = useState(false);
  const [isTestPromptOpen, setIsTestPromptOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api.get(`/jobs/${params.id}`)
      .then(res => {
        if (res.data) setJob(res.data);
      })
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, [params.id]);

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!job) {
    return <div className="min-h-screen flex items-center justify-center">Job not found.</div>;
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-gray-50 dark:from-[#0f1a1a] dark:to-[#0a1414] px-6 py-6 transition-colors">
      {/* Back */}
      <Link href="/u/jobs" className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Job Matches
      </Link>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm overflow-hidden">
              <div className="h-3 bg-gradient-to-r from-green-400 to-emerald-500" />
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-7 h-7 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="flex-1">
                    <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">{job.title}</h1>
                    <p className="text-base text-green-600 dark:text-green-400 font-medium">{job.company_name || job.company}</p>
                    <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{job.location}</span>
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{job.job_type || job.type}</span>
                      <span className="flex items-center gap-1"><DollarSign className="w-4 h-4" />{job.salary_range ? `${job.salary_range.min}-${job.salary_range.max} ${job.salary_range.currency}` : "Competitive"}</span>
                    </div>
                  </div>
                </div>
                <p className="mt-5 text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">{job.description}</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
            <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Responsibilities</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {(job.responsibilities || []).map((item: string, i: number) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-gray-700 dark:text-gray-300">{item}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}>
            <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Requirements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {(job.required_skills || job.requirements || []).map((item: string, i: number) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                    <p className="text-sm text-gray-700 dark:text-gray-300">{item}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 }}>
            <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {(job.benefits || []).map((b: string) => (
                    <Badge key={b} className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 border-0 px-3 py-1">
                      {b}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
            <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Sparkles className="w-5 h-5 text-amber-500" /> Match Score
                </CardTitle>
                <CardDescription>How well your profile matches this job</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-4">
                  <p className="text-5xl font-bold text-green-600 dark:text-green-400">Pending</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Apply to get scored!</p>
                </div>
                <Progress value={0} className="h-2 bg-gray-200 dark:bg-gray-800 mb-6" />

                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Required Skills</p>
                    <div className="flex flex-wrap gap-1.5">
                      {(job.required_skills || []).map((s: string) => (
                        <Badge key={s} className="bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border-0 text-xs gap-1">
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}>
            <Button
              className={`w-full gap-2 rounded-xl h-12 text-base font-semibold ${applied ? "bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200" : ""}`}
              onClick={() => {
                if (!applied) {
                  setIsTestPromptOpen(true);
                }
              }}
              disabled={applied}
            >
              {applied ? <><CheckCircle2 className="w-5 h-5" /> Application Sent</> : <><Send className="w-5 h-5" /> Apply Now</>}
            </Button>
            <p className="text-xs text-center text-gray-400 dark:text-gray-500 mt-2">Posted {new Date(job.created_at || new Date()).toLocaleDateString()}</p>
          </motion.div>
        </div>
      </div>

      {/* Mock Test Prompt Dialog */}
      <Dialog open={isTestPromptOpen} onOpenChange={setIsTestPromptOpen}>
        <DialogContent className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-3xl max-w-md">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-gray-100 flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-green-600" />
              Skills Assessment Required
            </DialogTitle>
            <DialogDescription className="text-gray-500 dark:text-gray-400">
              To submit your application for the <strong>{job.title}</strong> role, you must complete a 5-question technical skills mock test based on this position's requirements.
            </DialogDescription>
          </DialogHeader>
          <div className="py-2 text-sm text-gray-600 dark:text-gray-400 space-y-2 border-t border-b border-gray-100 dark:border-gray-800 my-2">
            <p>• <strong>Mock Test:</strong> {job.title} Evaluation</p>
            <p>• <strong>Duration:</strong> 30 minutes limit</p>
            <p>• <strong>Topics:</strong> {(job.required_skills || []).slice(0, 3).join(", ")}</p>
          </div>
          <DialogFooter className="gap-2 sm:gap-0 mt-4">
            <Button variant="outline" onClick={() => setIsTestPromptOpen(false)} className="rounded-xl">
              Cancel
            </Button>
            <Button className="bg-green-600 hover:bg-green-700 text-white rounded-xl gap-1.5" asChild>
              <Link href={`/u/assessments/${job.id}`}>
                Start Mock Test <ChevronRight className="w-4 h-4" />
              </Link>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
