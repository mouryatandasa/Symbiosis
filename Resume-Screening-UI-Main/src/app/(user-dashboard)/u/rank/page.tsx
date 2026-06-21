"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/src/components/ui/dialog";
import { Textarea } from "@/src/components/ui/textarea";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Mail, MessageSquare, Send, Sparkles, CheckCircle2 } from "lucide-react";

const candidates = [
  {
    name: "John Doe",
    email: "john.doe@example.com",
    score: 92,
    skills: ["Java", "React", "SQL"],
    status: "Excellent match",
  },
  {
    name: "Jane Smith",
    email: "jane.smith@example.com",
    score: 87,
    skills: ["Python", "Data Analysis", "SQL"],
    status: "Strong fit",
  },
  {
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    score: 81,
    skills: ["JavaScript", "React", "Communication"],
    status: "Good potential",
  },
];

export default function RankPage() {
  // Chat state
  const [selectedCandidate, setSelectedCandidate] = useState<typeof candidates[0] | null>(null);
  const [messageText, setMessageText] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);

  // Email state
  const [emailCandidate, setEmailCandidate] = useState<typeof candidates[0] | null>(null);
  const [emailSubject, setEmailSubject] = useState("Job Opportunity - SkillSage Match");
  const [emailBody, setEmailBody] = useState("");
  const [isEmailSending, setIsEmailSending] = useState(false);
  const [emailSuccess, setEmailSuccess] = useState(false);

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setSendSuccess(true);
      setTimeout(() => {
        setSendSuccess(false);
        setSelectedCandidate(null);
        setMessageText("");
      }, 1500);
    }, 1000);
  };

  const handleSendEmail = () => {
    if (!emailSubject.trim() || !emailBody.trim()) return;
    setIsEmailSending(true);
    setTimeout(() => {
      setIsEmailSending(false);
      setEmailSuccess(true);
      setTimeout(() => {
        setEmailSuccess(false);
        setEmailCandidate(null);
        setEmailSubject("Job Opportunity - SkillSage Match");
        setEmailBody("");
      }, 1500);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8F8F1] via-white to-[#D6F3E4] dark:from-[#081919] dark:via-[#081919] dark:to-[#0f2623] px-6 py-10 transition-colors">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
              Candidate Ranking
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              Explore the top candidate matches with score details and skills alignment.
            </p>
          </div>
          <Button variant="outline" className="w-full md:w-auto border-green-200 text-green-700 hover:bg-green-50 dark:border-green-800 dark:text-green-300 dark:hover:bg-green-950/20 rounded-full">
            Refresh Match
          </Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-3">
          {candidates.map((candidate, index) => (
            <motion.div
              key={candidate.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card
                className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-slate-900 flex flex-col justify-between h-full hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
                      {candidate.name}
                    </CardTitle>
                    <CardDescription className="text-slate-500 dark:text-slate-400">
                      {candidate.status}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="p-0 space-y-5">
                    <div className="flex items-center justify-between rounded-3xl bg-slate-50 p-4 dark:bg-slate-800">
                      <span className="text-sm font-medium text-slate-500 dark:text-slate-300">Match Score</span>
                      <span className="text-3xl font-bold text-emerald-600 dark:text-emerald-300">{candidate.score}%</span>
                    </div>

                    <div className="space-y-3">
                      <p className="text-sm uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">Skills Matched</p>
                      <div className="flex flex-wrap gap-2">
                        {candidate.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-800">
                      <p className="text-sm text-slate-500 dark:text-slate-400">Fit recommendation</p>
                      <p className="mt-2 text-base text-slate-700 dark:text-slate-200">
                        {candidate.name} is a great candidate for positions requiring strong technical and communication skills.
                      </p>
                    </div>
                  </CardContent>
                </div>

                {/* Communication Actions */}
                <div className="flex gap-2 pt-6 mt-auto border-t border-slate-100 dark:border-slate-800">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setEmailCandidate(candidate);
                      setEmailSuccess(false);
                      setEmailBody(`Hi ${candidate.name},\n\nWe were impressed by your profile match score of ${candidate.score}% on our SkillSage portal. We'd love to schedule a quick call to discuss opportunities.\n\nBest regards,\nRecruitment Team`);
                    }}
                    className="flex-1 gap-2 border-green-200 text-green-700 hover:bg-green-50 dark:border-green-800 dark:text-green-300 dark:hover:bg-green-950/20 rounded-xl"
                  >
                    <Mail className="w-4 h-4" /> Email
                  </Button>
                  <Button
                    onClick={() => {
                      setSelectedCandidate(candidate);
                      setSendSuccess(false);
                      setMessageText("");
                    }}
                    className="flex-1 gap-2 bg-green-600 hover:bg-green-700 text-white rounded-xl"
                  >
                    <MessageSquare className="w-4 h-4" /> Chat
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Chat Modal */}
      <Dialog open={selectedCandidate !== null} onOpenChange={(open) => { if (!open) setSelectedCandidate(null); }}>
        <DialogContent className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-3xl max-w-md">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-gray-100 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-green-600" />
              Chat with {selectedCandidate?.name}
            </DialogTitle>
            <DialogDescription className="text-gray-500 dark:text-gray-400">
              Send a quick message directly to {selectedCandidate?.name}'s dashboard portal.
            </DialogDescription>
          </DialogHeader>

          <AnimatePresence mode="wait">
            {sendSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-6 text-center"
              >
                <CheckCircle2 className="w-16 h-16 text-green-500 mb-3 animate-bounce" />
                <p className="text-lg font-bold text-gray-900 dark:text-gray-100">Message Sent!</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Your text has been posted successfully.</p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 py-2"
              >
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
                  <Textarea
                    placeholder={`Hi ${selectedCandidate?.name}, we noticed your match score is ${selectedCandidate?.score}%...`}
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    rows={4}
                    className="resize-none rounded-xl"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!sendSuccess && (
            <DialogFooter className="gap-2 sm:gap-0">
              <Button variant="outline" onClick={() => setSelectedCandidate(null)} className="rounded-xl">
                Cancel
              </Button>
              <Button
                onClick={handleSendMessage}
                disabled={isSending || !messageText.trim()}
                className="bg-green-600 hover:bg-green-700 text-white rounded-xl gap-2"
              >
                <Send className="w-4 h-4" />
                {isSending ? "Sending..." : "Send Message"}
              </Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>

      {/* Quick Email Modal */}
      <Dialog open={emailCandidate !== null} onOpenChange={(open) => { if (!open) setEmailCandidate(null); }}>
        <DialogContent className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-3xl max-w-md">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-gray-100 flex items-center gap-2">
              <Mail className="w-5 h-5 text-green-600" />
              Email {emailCandidate?.name}
            </DialogTitle>
            <DialogDescription className="text-gray-500 dark:text-gray-400">
              Compose a custom email to {emailCandidate?.email}.
            </DialogDescription>
          </DialogHeader>

          <AnimatePresence mode="wait">
            {emailSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-6 text-center"
              >
                <CheckCircle2 className="w-16 h-16 text-green-500 mb-3 animate-bounce" />
                <p className="text-lg font-bold text-gray-900 dark:text-gray-100">Email Dispatched!</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Your mail has been sent to {emailCandidate?.email}.</p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 py-2"
              >
                <div className="space-y-1.5">
                  <Label htmlFor="email-subject" className="text-gray-700 dark:text-gray-300">Subject</Label>
                  <Input
                    id="email-subject"
                    value={emailSubject}
                    onChange={(e) => setEmailSubject(e.target.value)}
                    className="rounded-xl border-gray-200 dark:border-gray-700 focus:ring-green-400 focus:border-green-400"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email-body" className="text-gray-700 dark:text-gray-300">Email Body</Label>
                  <Textarea
                    id="email-body"
                    value={emailBody}
                    onChange={(e) => setEmailBody(e.target.value)}
                    rows={6}
                    className="resize-none rounded-xl border-gray-200 dark:border-gray-700 focus:ring-green-400 focus:border-green-400"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!emailSuccess && (
            <DialogFooter className="gap-2 sm:gap-0">
              <Button variant="outline" onClick={() => setEmailCandidate(null)} className="rounded-xl">
                Cancel
              </Button>
              <Button
                onClick={handleSendEmail}
                disabled={isEmailSending || !emailSubject.trim() || !emailBody.trim()}
                className="bg-green-600 hover:bg-green-700 text-white rounded-xl gap-2"
              >
                <Send className="w-4 h-4" />
                {isEmailSending ? "Sending..." : "Send Email"}
              </Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
