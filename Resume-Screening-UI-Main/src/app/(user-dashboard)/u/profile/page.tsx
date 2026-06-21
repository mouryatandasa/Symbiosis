"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  Award,
  Edit,
  ExternalLink,
  Github,
  Linkedin,
  Globe,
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
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/src/components/ui/dialog";
import { Input } from "@/src/components/ui/input";

const skills = [
  { name: "React", level: 90 },
  { name: "TypeScript", level: 85 },
  { name: "Node.js", level: 78 },
  { name: "Python", level: 72 },
  { name: "SQL", level: 80 },
  { name: "Docker", level: 65 },
  { name: "AWS", level: 60 },
  { name: "Git", level: 92 },
];

const experience = [
  {
    title: "Senior Frontend Developer",
    company: "TechCorp Solutions",
    period: "Jan 2024 – Present",
    description: "Leading frontend architecture for SaaS platform. Built reusable component library, improved performance by 40%.",
  },
  {
    title: "Frontend Developer",
    company: "StartupXYZ",
    period: "Jun 2022 – Dec 2023",
    description: "Developed customer-facing dashboards using React and TypeScript. Shipped 15+ features in 18 months.",
  },
  {
    title: "Junior Developer",
    company: "WebAgency Inc",
    period: "Jan 2021 – May 2022",
    description: "Built responsive websites and web apps for clients across e-commerce, education, and healthcare sectors.",
  },
];

const certifications = [
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", year: "2025" },
  { name: "Meta Frontend Developer Professional Certificate", issuer: "Meta / Coursera", year: "2024" },
  { name: "Google UX Design Certificate", issuer: "Google / Coursera", year: "2023" },
];

import api from "@/src/lib/api";

export default function ProfilePage() {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [profile, setProfile] = useState({
    name: "Loading...",
    email: "",
    phone: "",
    location: "",
    title: "",
    bio: "",
    github: "",
    linkedin: "",
    portfolio: "",
  });

  const [editForm, setEditForm] = useState(profile);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/users/me/profile");
        const data = response.data;
        const currentUser = JSON.parse(localStorage.getItem("smartHireCurrentUser") || "{}");
        
        const mappedProfile = {
          name: `${data.first_name || ""} ${data.last_name || ""}`.trim() || currentUser.fullName || "Candidate User",
          email: currentUser.email || "",
          phone: data.phone || "",
          location: data.location || "",
          title: data.headline || "",
          bio: data.summary || "",
          github: data.github_url || "",
          linkedin: data.linkedin_url || "",
          portfolio: data.portfolio_url || "",
        };
        setProfile(mappedProfile);
        setEditForm(mappedProfile);
      } catch (error) {
        console.error("Failed to fetch profile", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSave = async () => {
    try {
      const [firstName, ...lastNameParts] = editForm.name.trim().split(" ");
      const lastName = lastNameParts.join(" ");

      await api.put("/users/me/profile", {
        first_name: firstName || undefined,
        last_name: lastName || undefined,
        phone: editForm.phone || undefined,
        location: editForm.location || undefined,
        headline: editForm.title || undefined,
        summary: editForm.bio || undefined,
        github_url: editForm.github || undefined,
        linkedin_url: editForm.linkedin || undefined,
        portfolio_url: editForm.portfolio || undefined,
      });

      setProfile(editForm);
      setIsEditOpen(false);
    } catch (error) {
      console.error("Failed to update profile", error);
      alert("Failed to update profile. Please try again.");
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-gray-50 dark:from-[#0f1a1a] dark:to-[#0a1414] px-6 py-6 transition-colors">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center text-white">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">My Profile</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Manage your personal information</p>
          </div>
        </div>
        <Button onClick={() => { setEditForm(profile); setIsEditOpen(true); }} className="gap-2">
          <Edit className="w-4 h-4" />
          Edit Profile
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm overflow-hidden">
            <div className="h-24 bg-gradient-to-r from-green-400 to-emerald-500 dark:from-green-700 dark:to-emerald-800" />
            <CardContent className="relative pt-0 pb-6 px-6">
              <div className="-mt-12 mb-4">
                <Avatar className="h-20 w-20 border-4 border-white dark:border-[#111827] shadow-lg">
                  <AvatarImage src="" alt={profile.name} />
                  <AvatarFallback className="bg-gradient-to-br from-green-400 to-teal-500 text-white text-2xl font-bold">
                    {profile.name.split(" ").map((n) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
              </div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">{profile.name}</h2>
              <p className="text-sm text-green-600 dark:text-green-400 font-medium">{profile.title}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-3 leading-relaxed">{profile.bio}</p>

              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Mail className="w-4 h-4 text-green-600 dark:text-green-400" />
                  {profile.email}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Phone className="w-4 h-4 text-green-600 dark:text-green-400" />
                  {profile.phone}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <MapPin className="w-4 h-4 text-green-600 dark:text-green-400" />
                  {profile.location}
                </div>
              </div>

              <div className="mt-5 flex gap-2">
                <Button variant="outline" size="sm" className="gap-1.5 text-xs rounded-full" asChild>
                  <a href={`https://${profile.github}`} target="_blank" rel="noopener noreferrer">
                    <Github className="w-3.5 h-3.5" /> GitHub
                  </a>
                </Button>
                <Button variant="outline" size="sm" className="gap-1.5 text-xs rounded-full" asChild>
                  <a href={`https://${profile.linkedin}`} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-3.5 h-3.5" /> LinkedIn
                  </a>
                </Button>
                <Button variant="outline" size="sm" className="gap-1.5 text-xs rounded-full" asChild>
                  <a href={`https://${profile.portfolio}`} target="_blank" rel="noopener noreferrer">
                    <Globe className="w-3.5 h-3.5" /> Portfolio
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Award className="w-5 h-5 text-green-600 dark:text-green-400" />
                  Skills
                </CardTitle>
                <CardDescription>Your technical skill proficiency levels</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {skills.map((skill) => (
                    <div key={skill.name} className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{skill.name}</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-2 bg-gray-200 dark:bg-gray-800" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Briefcase className="w-5 h-5 text-green-600 dark:text-green-400" />
                  Experience
                </CardTitle>
                <CardDescription>Your professional work history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <div className="absolute left-4 top-3 bottom-3 w-px bg-green-200 dark:bg-green-800" />
                  <div className="space-y-6">
                    {experience.map((exp, i) => (
                      <div key={i} className="relative pl-10">
                        <div className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full bg-green-500 border-2 border-white dark:border-[#111827]" />
                        <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700/50">
                          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">{exp.title}</h3>
                          <p className="text-sm text-green-600 dark:text-green-400 font-medium">{exp.company}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{exp.period}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{exp.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <GraduationCap className="w-5 h-5 text-green-600 dark:text-green-400" />
                  Certifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {certifications.map((cert, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/50">
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{cert.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{cert.issuer}</p>
                      </div>
                      <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 border-0">{cert.year}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl max-w-md">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-gray-100">Edit Profile</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
              <Input value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
              <Input value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Phone</label>
              <Input value={editForm.phone} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Location</label>
              <Input value={editForm.location} onChange={(e) => setEditForm({ ...editForm, location: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Title</label>
              <Input value={editForm.title} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}