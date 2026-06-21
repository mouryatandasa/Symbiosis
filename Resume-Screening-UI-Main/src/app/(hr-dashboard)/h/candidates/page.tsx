"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Search, Filter, ChevronRight, Mail, MapPin, Star, Eye } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Input } from "@/src/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/src/components/ui/select";
import { Avatar, AvatarFallback } from "@/src/components/ui/avatar";
import { Progress } from "@/src/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/src/components/ui/table";
import Link from "next/link";

const candidates = [
  { id: "1", name: "Alex Johnson", email: "alex@email.com", location: "San Francisco, CA", role: "Senior Frontend Dev", score: 94, status: "Interview", skills: ["React", "TypeScript", "Next.js"], appliedDate: "Jun 18", avatar: "" },
  { id: "2", name: "Sarah Chen", email: "sarah@email.com", location: "New York, NY", role: "Full Stack Engineer", score: 88, status: "Screening", skills: ["Node.js", "React", "PostgreSQL"], appliedDate: "Jun 17", avatar: "" },
  { id: "3", name: "Mike Rodriguez", email: "mike@email.com", location: "Austin, TX", role: "Backend Engineer", score: 82, status: "Applied", skills: ["Python", "Django", "AWS"], appliedDate: "Jun 16", avatar: "" },
  { id: "4", name: "Emily Park", email: "emily@email.com", location: "Seattle, WA", role: "React Developer", score: 91, status: "Offer", skills: ["React", "CSS", "Testing"], appliedDate: "Jun 15", avatar: "" },
  { id: "5", name: "David Kim", email: "david@email.com", location: "Remote", role: "DevOps Engineer", score: 76, status: "Rejected", skills: ["Docker", "Kubernetes", "CI/CD"], appliedDate: "Jun 14", avatar: "" },
  { id: "6", name: "Lisa Wang", email: "lisa@email.com", location: "Boston, MA", role: "UI/UX Developer", score: 85, status: "Screening", skills: ["React", "Figma", "CSS"], appliedDate: "Jun 13", avatar: "" },
  { id: "7", name: "James Brown", email: "james@email.com", location: "Chicago, IL", role: "Full Stack Engineer", score: 79, status: "Applied", skills: ["JavaScript", "Node.js", "MongoDB"], appliedDate: "Jun 12", avatar: "" },
  { id: "8", name: "Anna Lee", email: "anna@email.com", location: "Denver, CO", role: "Senior Frontend Dev", score: 92, status: "Interview", skills: ["React", "TypeScript", "GraphQL"], appliedDate: "Jun 11", avatar: "" },
];

const statusColors: Record<string, string> = {
  Applied: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  Screening: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
  Interview: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
  Offer: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  Rejected: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
  Hired: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300",
};

export default function CandidatesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = candidates.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.role.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || c.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="h-full flex flex-col p-4 lg:p-6 bg-white dark:bg-gray-950 my-12 rounded-2xl shadow-lg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-86 bg-purple-100/30 dark:bg-purple-900/10 rounded-full filter blur-3xl -z-10 transform translate-x-1/3 -translate-y-1/3" />

      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-purple-500 flex items-center justify-center text-white"><Users className="w-5 h-5" /></div>
          <div>
            <h1 className="text-xl font-bold text-purple-700 dark:text-purple-400">Candidates</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">{candidates.length} total candidates</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input placeholder="Search candidates..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-xl" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-[160px] bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-xl">
            <Filter className="w-4 h-4 mr-2" /><SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="applied">Applied</SelectItem>
            <SelectItem value="screening">Screening</SelectItem>
            <SelectItem value="interview">Interview</SelectItem>
            <SelectItem value="offer">Offer</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700">
              <TableHead className="text-xs font-semibold text-gray-600 dark:text-gray-400">Candidate</TableHead>
              <TableHead className="text-xs font-semibold text-gray-600 dark:text-gray-400">Role</TableHead>
              <TableHead className="text-xs font-semibold text-gray-600 dark:text-gray-400">Score</TableHead>
              <TableHead className="text-xs font-semibold text-gray-600 dark:text-gray-400">Status</TableHead>
              <TableHead className="text-xs font-semibold text-gray-600 dark:text-gray-400">Skills</TableHead>
              <TableHead className="text-xs font-semibold text-gray-600 dark:text-gray-400">Applied</TableHead>
              <TableHead className="text-xs font-semibold text-gray-600 dark:text-gray-400 text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((c, i) => (
              <motion.tr key={c.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9"><AvatarFallback className="bg-gradient-to-br from-purple-400 to-purple-600 text-white text-xs font-bold">{c.name.split(" ").map(n => n[0]).join("")}</AvatarFallback></Avatar>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{c.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1"><MapPin className="w-3 h-3" />{c.location}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell><p className="text-sm text-gray-700 dark:text-gray-300">{c.role}</p></TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-bold ${c.score >= 90 ? "text-green-600 dark:text-green-400" : c.score >= 80 ? "text-amber-600 dark:text-amber-400" : "text-gray-600 dark:text-gray-400"}`}>{c.score}%</span>
                    <Progress value={c.score} className="h-1.5 w-12 bg-gray-200 dark:bg-gray-800" />
                  </div>
                </TableCell>
                <TableCell><Badge className={`text-[10px] border-0 ${statusColors[c.status]}`}>{c.status}</Badge></TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">{c.skills.slice(0, 2).map(s => <Badge key={s} className="text-[10px] bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400 border-0">{s}</Badge>)}{c.skills.length > 2 && <Badge className="text-[10px] bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400 border-0">+{c.skills.length - 2}</Badge>}</div>
                </TableCell>
                <TableCell><span className="text-sm text-gray-500 dark:text-gray-400">{c.appliedDate}</span></TableCell>
                <TableCell className="text-right">
                  <Link href={`/h/candidates/${c.id}`}>
                    <Button variant="ghost" size="sm" className="gap-1 text-purple-600 dark:text-purple-400 hover:text-purple-700"><Eye className="w-4 h-4" />View</Button>
                  </Link>
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
