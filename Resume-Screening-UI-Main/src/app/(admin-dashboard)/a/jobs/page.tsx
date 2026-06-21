"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Search,
  CheckCircle,
  XCircle,
  Star,
  MoreVertical,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";
import { Button } from "@/src/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";
import { Badge } from "@/src/components/ui/badge";
import { Input } from "@/src/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";

const initialJobs = [
  { id: 1, title: "Senior Frontend Developer", company: "TechCorp Solutions", recruiter: "Sarah Chen", applicants: 28, status: "Active", featured: true },
  { id: 2, title: "AI Research Engineer", company: "DeepMind Ventures", recruiter: "Harshit Srivastava", applicants: 42, status: "Pending Approval", featured: false },
  { id: 3, title: "Full Stack Developer", company: "StartupXYZ", recruiter: "David K.", applicants: 15, status: "Active", featured: false },
  { id: 4, title: "Product Designer", company: "Designify", recruiter: "Sarah Chen", applicants: 8, status: "Closed", featured: false },
];

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState(initialJobs);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const approveJob = (id: number) => {
    setJobs((prev) =>
      prev.map((job) => (job.id === id ? { ...job, status: "Active" } : job))
    );
  };

  const rejectJob = (id: number) => {
    setJobs((prev) =>
      prev.map((job) => (job.id === id ? { ...job, status: "Rejected" } : job))
    );
  };

  const toggleFeature = (id: number) => {
    setJobs((prev) =>
      prev.map((job) => (job.id === id ? { ...job, featured: !job.featured } : job))
    );
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || job.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-gray-50 dark:from-[#0b0c10] dark:to-[#0f0f12] px-6 py-6 transition-colors my-12">
      {/* Decorative Blurs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-indigo-100/40 dark:bg-indigo-900/10 rounded-full filter blur-3xl -z-10" />
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-green-100/30 dark:bg-green-900/10 rounded-full filter blur-3xl -z-10" />

      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-indigo-700 dark:text-indigo-400">Job Listings Moderation</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Approve, reject, featured lists and monitor job distribution</p>
          </div>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-indigo-500 h-4.5 w-4.5" />
          <Input
            placeholder="Search jobs by title or company..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {["All", "Active", "Pending Approval", "Closed"].map((status) => (
            <Button
              key={status}
              variant={statusFilter === status ? "default" : "outline"}
              onClick={() => setStatusFilter(status)}
              className={`rounded-full h-10 px-4 font-semibold ${statusFilter === status ? "bg-indigo-600 hover:bg-indigo-700 text-white" : "border-indigo-200 text-indigo-700 dark:border-indigo-800 dark:text-indigo-300"}`}
            >
              {status}
            </Button>
          ))}
        </div>
      </div>

      {/* Jobs Table */}
      <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-gray-50 dark:bg-gray-800/40">
            <TableRow>
              <TableHead className="w-[250px]">Job & Company</TableHead>
              <TableHead>Recruiter</TableHead>
              <TableHead>Applicants</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Featured</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredJobs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                  No jobs found matching search criteria.
                </TableCell>
              </TableRow>
            ) : (
              filteredJobs.map((job) => (
                <TableRow key={job.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20">
                  <TableCell className="font-medium">
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-200">{job.title}</p>
                      <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">{job.company}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-700 dark:text-gray-300 text-sm">
                    {job.recruiter}
                  </TableCell>
                  <TableCell className="text-gray-700 dark:text-gray-300 text-sm">
                    {job.applicants}
                  </TableCell>
                  <TableCell>
                    <Badge className={
                      job.status === "Active"
                        ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300 border-0"
                        : job.status === "Pending Approval"
                        ? "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300 border-0 animate-pulse"
                        : job.status === "Closed"
                        ? "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border-0"
                        : "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300 border-0"
                    }>
                      {job.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <button onClick={() => toggleFeature(job.id)} className="focus:outline-none">
                      <Star className={`w-5 h-5 ${job.featured ? "text-amber-500 fill-amber-500" : "text-gray-300"}`} />
                    </button>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="w-4 h-4 text-gray-500" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700">
                        {job.status === "Pending Approval" && (
                          <>
                            <DropdownMenuItem onClick={() => approveJob(job.id)} className="flex gap-2 items-center cursor-pointer text-green-600">
                              <ThumbsUp className="w-4 h-4" /> Approve Job
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => rejectJob(job.id)} className="flex gap-2 items-center cursor-pointer text-red-600">
                              <ThumbsDown className="w-4 h-4" /> Reject Job
                            </DropdownMenuItem>
                          </>
                        )}
                        <DropdownMenuItem onClick={() => toggleFeature(job.id)} className="flex gap-2 items-center cursor-pointer">
                          <Star className="w-4 h-4" /> {job.featured ? "Unfeature" : "Feature Job"}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
