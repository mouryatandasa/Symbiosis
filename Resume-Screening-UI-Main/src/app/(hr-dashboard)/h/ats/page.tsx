"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Kanban, Plus, GripVertical, MoreVertical, User, Calendar, Clock } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Avatar, AvatarFallback } from "@/src/components/ui/avatar";

interface Candidate { id: number; name: string; role: string; score: number; appliedDate: string; }
interface Stage { title: string; color: string; darkColor: string; borderColor: string; dotColor: string; candidates: Candidate[]; }

const initialStages: Stage[] = [
  { title: "Applied", color: "bg-blue-50 dark:bg-blue-950/20", borderColor: "border-blue-200 dark:border-blue-800", darkColor: "text-blue-600 dark:text-blue-400", dotColor: "bg-blue-500",
    candidates: [
      { id: 1, name: "James Brown", role: "Full Stack Engineer", score: 79, appliedDate: "Jun 12" },
      { id: 2, name: "Tom Wilson", role: "Backend Developer", score: 74, appliedDate: "Jun 14" },
      { id: 3, name: "Amy Zhang", role: "Frontend Developer", score: 81, appliedDate: "Jun 16" },
    ]},
  { title: "Screening", color: "bg-amber-50 dark:bg-amber-950/20", borderColor: "border-amber-200 dark:border-amber-800", darkColor: "text-amber-600 dark:text-amber-400", dotColor: "bg-amber-500",
    candidates: [
      { id: 4, name: "Sarah Chen", role: "Full Stack Engineer", score: 88, appliedDate: "Jun 17" },
      { id: 5, name: "Lisa Wang", role: "UI/UX Developer", score: 85, appliedDate: "Jun 13" },
    ]},
  { title: "Interview", color: "bg-purple-50 dark:bg-purple-950/20", borderColor: "border-purple-200 dark:border-purple-800", darkColor: "text-purple-600 dark:text-purple-400", dotColor: "bg-purple-500",
    candidates: [
      { id: 6, name: "Alex Johnson", role: "Senior Frontend Dev", score: 94, appliedDate: "Jun 18" },
      { id: 7, name: "Anna Lee", role: "Senior Frontend Dev", score: 92, appliedDate: "Jun 11" },
    ]},
  { title: "Offer", color: "bg-green-50 dark:bg-green-950/20", borderColor: "border-green-200 dark:border-green-800", darkColor: "text-green-600 dark:text-green-400", dotColor: "bg-green-500",
    candidates: [
      { id: 8, name: "Emily Park", role: "React Developer", score: 91, appliedDate: "Jun 15" },
    ]},
  { title: "Hired", color: "bg-emerald-50 dark:bg-emerald-950/20", borderColor: "border-emerald-200 dark:border-emerald-800", darkColor: "text-emerald-600 dark:text-emerald-400", dotColor: "bg-emerald-500",
    candidates: [
      { id: 9, name: "Mike Rodriguez", role: "Backend Engineer", score: 82, appliedDate: "Jun 10" },
    ]},
  { title: "Rejected", color: "bg-red-50 dark:bg-red-950/20", borderColor: "border-red-200 dark:border-red-800", darkColor: "text-red-600 dark:text-red-400", dotColor: "bg-red-500",
    candidates: [
      { id: 10, name: "David Kim", role: "DevOps Engineer", score: 76, appliedDate: "Jun 14" },
    ]},
];

export default function ATSPage() {
  const [stages, setStages] = useState(initialStages);
  const [draggedItem, setDraggedItem] = useState<{ stageIdx: number; candidateId: number } | null>(null);
  const [jobs, setJobs] = useState<any[]>([]);
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAtsData = async () => {
      try {
        const { default: api } = await import("@/src/lib/api");
        // Fetch recruiter jobs
        const jobsRes = await api.get("/jobs/my-jobs");
        if (jobsRes.data && jobsRes.data.length > 0) {
          setJobs(jobsRes.data);
          setSelectedJob(jobsRes.data[0]);
          
          // Fetch candidates for the first job
          const candsRes = await api.get(`/ats/job/${jobsRes.data[0].id}/candidates`);
          
          // Map backend candidates to the 'Applied' stage
          if (candsRes.data && candsRes.data.length > 0) {
            const mappedCandidates = candsRes.data.map((c: any, i: number) => ({
              id: c.id || i,
              name: c.candidate_name,
              role: jobsRes.data[0].title,
              score: c.score,
              appliedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
            }));
            
            setStages(prev => {
              const newStages = [...prev];
              newStages[0].candidates = mappedCandidates; // Put everyone in Applied
              return newStages;
            });
          }
        }
      } catch (error) {
        console.error("Failed to fetch ATS data", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchAtsData();
  }, []);

  const handleDragStart = (stageIdx: number, candidateId: number) => { setDraggedItem({ stageIdx, candidateId }); };
  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); };
  const handleDrop = (targetStageIdx: number) => {
    if (!draggedItem || draggedItem.stageIdx === targetStageIdx) return;
    const source = stages[draggedItem.stageIdx];
    const candidate = source.candidates.find(c => c.id === draggedItem.candidateId);
    if (!candidate) return;
    setStages(prev => prev.map((stage, idx) => {
      if (idx === draggedItem.stageIdx) return { ...stage, candidates: stage.candidates.filter(c => c.id !== draggedItem.candidateId) };
      if (idx === targetStageIdx) return { ...stage, candidates: [...stage.candidates, candidate] };
      return stage;
    }));
    setDraggedItem(null);
  };

  const totalCandidates = stages.reduce((sum, s) => sum + s.candidates.length, 0);

  return (
    <div className="h-full flex flex-col p-4 lg:p-6 bg-white dark:bg-gray-950 my-12 rounded-2xl shadow-lg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-86 bg-purple-100/30 dark:bg-purple-900/10 rounded-full filter blur-3xl -z-10 transform translate-x-1/3 -translate-y-1/3" />

      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-purple-500 flex items-center justify-center text-white"><Kanban className="w-5 h-5" /></div>
          <div>
            <h1 className="text-xl font-bold text-purple-700 dark:text-purple-400">ATS Pipeline {selectedJob && `- ${selectedJob.title}`}</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">{totalCandidates} candidates in pipeline · Drag to move between stages</p>
          </div>
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 flex-1">
        {stages.map((stage, stageIdx) => (
          <div key={stage.title} className={`flex-shrink-0 w-64 flex flex-col rounded-2xl border ${stage.borderColor} ${stage.color} transition-all`}
            onDragOver={handleDragOver} onDrop={() => handleDrop(stageIdx)}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200/50 dark:border-gray-700/50">
              <div className="flex items-center gap-2">
                <div className={`w-2.5 h-2.5 rounded-full ${stage.dotColor}`} />
                <h3 className={`text-sm font-semibold ${stage.darkColor}`}>{stage.title}</h3>
                <Badge className="bg-white/70 dark:bg-gray-800/70 text-gray-700 dark:text-gray-300 border-0 text-[10px]">{stage.candidates.length}</Badge>
              </div>
            </div>

            <div className="flex-1 p-2 space-y-2 overflow-y-auto max-h-[calc(100vh-350px)]">
              {stage.candidates.length === 0 && (
                <div className="flex items-center justify-center h-20 border-2 border-dashed border-gray-300/30 dark:border-gray-700/30 rounded-lg">
                  <p className="text-xs text-gray-400 dark:text-gray-500">Drop here</p>
                </div>
              )}
              {stage.candidates.map((candidate) => (
                <motion.div
                  key={candidate.id}
                  draggable
                  onDragStart={() => handleDragStart(stageIdx, candidate.id)}
                  className="bg-white dark:bg-gray-900 border border-gray-200/70 dark:border-gray-700/70 rounded-xl p-3 cursor-grab active:cursor-grabbing shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <GripVertical className="w-3 h-3 text-gray-300 dark:text-gray-600" />
                    <Avatar className="h-7 w-7"><AvatarFallback className="bg-gradient-to-br from-purple-400 to-purple-600 text-white text-[10px] font-bold">{candidate.name.split(" ").map(n => n[0]).join("")}</AvatarFallback></Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-900 dark:text-gray-100 truncate">{candidate.name}</p>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 truncate">{candidate.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold ${candidate.score >= 90 ? "text-green-600" : candidate.score >= 80 ? "text-amber-600" : "text-gray-500"}`}>{candidate.score}%</span>
                    <span className="text-[10px] text-gray-400 flex items-center gap-0.5"><Calendar className="w-2.5 h-2.5" />{candidate.appliedDate}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
