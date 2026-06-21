"use client";
import { useState, useEffect } from "react";
import api from "@/src/lib/api";
import { motion } from "framer-motion";
import {
  Briefcase,
  MapPin,
  DollarSign,
  Clock,
  Search,
  SlidersHorizontal,
  Star,
  ChevronRight,
  Building2,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
} from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Input } from "@/src/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { Progress } from "@/src/components/ui/progress";
import Link from "next/link";

const jobs = [
  {
    id: "1",
    title: "Senior Frontend Developer",
    company: "TechCorp Solutions",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$120k – $160k",
    matchScore: 94,
    postedDate: "2 days ago",
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
    matchingSkills: ["React", "TypeScript", "Next.js"],
    missingSkills: ["GraphQL"],
    description: "Lead the frontend architecture for our SaaS platform serving 50K+ users.",
  },
  {
    id: "2",
    title: "Full Stack Engineer",
    company: "StartupXYZ",
    location: "Remote",
    type: "Full-time",
    salary: "$100k – $140k",
    matchScore: 87,
    postedDate: "1 day ago",
    skills: ["React", "Node.js", "PostgreSQL", "Docker"],
    matchingSkills: ["React", "Node.js"],
    missingSkills: ["PostgreSQL", "Docker"],
    description: "Build and maintain full-stack features for our growth-stage fintech platform.",
  },
  {
    id: "3",
    title: "React Developer",
    company: "DesignHub",
    location: "New York, NY",
    type: "Full-time",
    salary: "$90k – $130k",
    matchScore: 91,
    postedDate: "3 days ago",
    skills: ["React", "JavaScript", "CSS", "Figma"],
    matchingSkills: ["React", "JavaScript", "CSS"],
    missingSkills: [],
    description: "Create beautiful, performant UIs for our design collaboration platform.",
  },
  {
    id: "4",
    title: "Frontend Engineer",
    company: "CloudNative Inc",
    location: "Austin, TX",
    type: "Hybrid",
    salary: "$110k – $150k",
    matchScore: 82,
    postedDate: "5 days ago",
    skills: ["React", "TypeScript", "AWS", "CI/CD"],
    matchingSkills: ["React", "TypeScript"],
    missingSkills: ["AWS", "CI/CD"],
    description: "Join our platform team building developer tools and cloud infrastructure UIs.",
  },
  {
    id: "5",
    title: "Software Engineer II",
    company: "MegaCorp",
    location: "Seattle, WA",
    type: "Full-time",
    salary: "$130k – $170k",
    matchScore: 76,
    postedDate: "1 week ago",
    skills: ["Python", "React", "Kubernetes", "Microservices"],
    matchingSkills: ["Python", "React"],
    missingSkills: ["Kubernetes", "Microservices"],
    description: "Build scalable backend services and modern frontends for enterprise clients.",
  },
  {
    id: "6",
    title: "UI Developer",
    company: "CreativeStudio",
    location: "Remote",
    type: "Contract",
    salary: "$70/hr – $90/hr",
    matchScore: 88,
    postedDate: "4 days ago",
    skills: ["React", "CSS", "Animation", "Accessibility"],
    matchingSkills: ["React", "CSS"],
    missingSkills: ["Animation"],
    description: "Craft polished, accessible interfaces for our award-winning design agency.",
  },
];

function getScoreColor(score: number) {
  if (score >= 90) return "text-emerald-600 dark:text-emerald-400";
  if (score >= 80) return "text-green-600 dark:text-green-400";
  if (score >= 70) return "text-amber-600 dark:text-amber-400";
  return "text-red-600 dark:text-red-400";
}

function getScoreBarColor(score: number) {
  if (score >= 90) return "bg-emerald-500";
  if (score >= 80) return "bg-green-500";
  if (score >= 70) return "bg-amber-500";
  return "bg-red-500";
}

export default function JobMatchingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("recent");
  const [realJobs, setRealJobs] = useState<any[]>([]);

  useEffect(() => {
    api.get("/jobs").then(res => {
      if (res.data) setRealJobs(res.data);
    }).catch(console.error);
  }, []);

  const filtered = realJobs
    .filter((job) => {
      const matchesSearch =
        job.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company_name?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = typeFilter === "all" || job.job_type?.toLowerCase().replace("-", "") === typeFilter;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      // In Phase 5 we don't have matching yet (Phase 6 triggers ATS)
      if (sortBy === "recent") return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      return 0;
    });

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-gray-50 dark:from-[#0f1a1a] dark:to-[#0a1414] px-6 py-6 transition-colors">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center text-white">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">Job Matches</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">AI-powered job recommendations based on your profile</p>
          </div>
        </div>
        <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 border-0 text-sm px-3 py-1">
          <TrendingUp className="w-3.5 h-3.5 mr-1.5" />
          {jobs.length} matches found
        </Badge>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search jobs or companies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-xl"
          />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-full sm:w-[160px] bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-xl">
            <SelectValue placeholder="Job Type" />
          </SelectTrigger>
          <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="fulltime">Full-time</SelectItem>
            <SelectItem value="contract">Contract</SelectItem>
            <SelectItem value="hybrid">Hybrid</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full sm:w-[160px] bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-xl">
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <SelectItem value="match">Match Score</SelectItem>
            <SelectItem value="recent">Most Recent</SelectItem>
            <SelectItem value="salary">Salary</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Job Cards */}
      <div className="space-y-4">
        {filtered.map((job, index) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Link href={`/u/jobs/${job.id}`}>
              <Card className="group bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer">
                <CardContent className="p-5">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-3">
                        <div className="w-11 h-11 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                          <Building2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors">
                            {job.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{job.company_name || job.company}</p>
                          <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-gray-500 dark:text-gray-400">
                            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{job.location}</span>
                            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{job.job_type || job.type}</span>
                            <span className="flex items-center gap-1"><DollarSign className="w-3.5 h-3.5" />{job.salary_range ? `${job.salary_range.min}-${job.salary_range.max} ${job.salary_range.currency}` : "Competitive"}</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {(job.required_skills || job.skills || []).slice(0, 5).map((skill: string) => (
                              <Badge
                                key={skill}
                                className="text-[10px] px-2 py-0.5 border-0 bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
                              >
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 md:flex-col md:items-end">
                      <div className="text-center md:text-right">
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Match Score</p>
                        <p className="text-xl font-bold text-gray-400">Pending</p>
                      </div>
                      <div className="w-24">
                        <Progress value={0} className="h-1.5 bg-gray-200 dark:bg-gray-800" />
                      </div>
                      <span className="text-xs text-gray-400 dark:text-gray-500">
                        {new Date(job.created_at || new Date()).toLocaleDateString()}
                      </span>
                      <ChevronRight className="w-5 h-5 text-gray-300 dark:text-gray-600 group-hover:text-green-500 transition-colors hidden md:block" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
