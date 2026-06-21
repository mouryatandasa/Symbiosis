"use client";
import { useState, useEffect } from "react";
import api from "@/src/lib/api";
import { motion } from "framer-motion";
import {
  Building2,
  Mail,
  Phone,
  MapPin,
  Globe,
  Users,
  Award,
  Edit,
  ExternalLink,
  Linkedin,
  Twitter,
  Plus,
  Briefcase,
  ShieldCheck,
  UserCheck,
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
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/src/components/ui/dialog";
import { Input } from "@/src/components/ui/input";

const initialTeam = [
  {
    name: "Palla Teja Sri",
    role: "Frontend Developer",
    email: "tejasri@skillsage.com",
    avatar: "",
    status: "Active",
  },
  {
    name: "Palukuri Mounica",
    role: "UI/UX Designer",
    email: "mounica@skillsage.com",
    avatar: "",
    status: "Active",
  },
  {
    name: "P.N. Jagruthi",
    role: "AI Skill Extraction",
    email: "jagruthi@skillsage.com",
    avatar: "",
    status: "Active",
  },
  {
    name: "Keerthi Lathika Yeluri",
    role: "Database Developer",
    email: "keerthi@skillsage.com",
    avatar: "",
    status: "Active",
  },
  {
    name: "Dasari Lavanya",
    role: "AI Job Matching",
    email: "lavanya@skillsage.com",
    avatar: "",
    status: "Active",
  },
  {
    name: "Mourya Tandasa",
    role: "Backend Developer",
    email: "mourya@skillsage.com",
    avatar: "",
    status: "Active",
  },
];

export default function HRProfilePage() {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [profile, setProfile] = useState({
    recruiterName: "Sudheer Babu Damodara Patruni",
    role: "Lead Recruiter & Talent Partner",
    email: "sudheer.babu@skillsage.com",
    phone: "+91 9876543210",
    companyName: "SkillSage Corporate",
    website: "skillsage.com",
    location: "Visakhapatnam, India",
    industry: "HR Tech / AI Recruiting",
    employees: "150-200 employees",
    bio: "Experienced Talent Acquisition Specialist focused on building high-performing teams, connecting industry leaders with top technical talent worldwide.",
    linkedin: "linkedin.com/in/sudheer-babu-damodara-patruni-54401a23",
    twitter: "twitter.com/sudheer_recruit",
  });

  const [editForm, setEditForm] = useState(profile);
  const [team, setTeam] = useState(initialTeam);
  const [newMemberName, setNewMemberName] = useState("");
  const [newMemberRole, setNewMemberRole] = useState("");
  const [newMemberEmail, setNewMemberEmail] = useState("");
  const [isAddTeamOpen, setIsAddTeamOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/users/me/profile");
        const data = response.data;
        const currentUser = JSON.parse(localStorage.getItem("smartHireCurrentUser") || "{}");
        
        const mappedProfile = {
          recruiterName: `${data.first_name || ""} ${data.last_name || ""}`.trim() || currentUser.fullName || "Recruiter",
          role: data.headline || "Lead Recruiter",
          email: currentUser.email || "",
          phone: data.phone || "",
          companyName: data.company_name || "SkillSage Corporate",
          website: data.portfolio_url || "skillsage.com",
          location: data.location || "Visakhapatnam, India",
          industry: data.industry || "HR Tech",
          employees: data.company_size || "150-200 employees",
          bio: data.summary || "",
          linkedin: data.linkedin_url || "",
          twitter: data.github_url || "",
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
      const [firstName, ...lastNameParts] = editForm.recruiterName.trim().split(" ");
      const lastName = lastNameParts.join(" ");

      await api.put("/users/me/profile", {
        first_name: firstName || undefined,
        last_name: lastName || undefined,
        phone: editForm.phone || undefined,
        location: editForm.location || undefined,
        headline: editForm.role || undefined,
        summary: editForm.bio || undefined,
        company_name: editForm.companyName || undefined,
        industry: editForm.industry || undefined,
        company_size: editForm.employees || undefined,
        portfolio_url: editForm.website || undefined,
        linkedin_url: editForm.linkedin || undefined,
        github_url: editForm.twitter || undefined,
      });

      setProfile(editForm);
      setIsEditOpen(false);
    } catch (error) {
      console.error("Failed to update profile", error);
      alert("Failed to update profile. Please try again.");
    }
  };

  const handleAddTeamMember = () => {
    if (newMemberName && newMemberRole && newMemberEmail) {
      setTeam([
        ...team,
        {
          name: newMemberName,
          role: newMemberRole,
          email: newMemberEmail,
          avatar: "",
          status: "Active",
        },
      ]);
      setNewMemberName("");
      setNewMemberRole("");
      setNewMemberEmail("");
      setIsAddTeamOpen(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-gray-50 dark:from-[#0b0c10] dark:to-[#0f0f12] px-6 py-6 transition-colors my-12">
      {/* Decorative Blurs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-purple-100/40 dark:bg-purple-900/10 rounded-full filter blur-3xl -z-10" />
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-green-100/30 dark:bg-green-900/10 rounded-full filter blur-3xl -z-10" />

      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-purple-600 flex items-center justify-center text-white">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-purple-700 dark:text-purple-400">Recruiter Profile</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Manage your company and recruiter details</p>
          </div>
        </div>
        <Button onClick={() => { setEditForm(profile); setIsEditOpen(true); }} className="bg-purple-600 hover:bg-purple-700 text-white gap-2 rounded-full">
          <Edit className="w-4 h-4" />
          Edit Details
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recruiter Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-6"
        >
          <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm overflow-hidden">
            <div className="h-24 bg-gradient-to-r from-purple-500 to-purple-700 dark:from-purple-800 dark:to-purple-950" />
            <CardContent className="relative pt-0 pb-6 px-6">
              <div className="-mt-12 mb-4 flex justify-between items-end">
                <Avatar className="h-20 w-20 border-4 border-white dark:border-[#111827] shadow-lg">
                  <AvatarFallback className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white text-2xl font-bold">
                    {profile.recruiterName.split(" ").map((n) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300 border-0 flex gap-1 mb-2 items-center">
                  <ShieldCheck className="w-3.5 h-3.5" /> Verified Recruiter
                </Badge>
              </div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">{profile.recruiterName}</h2>
              <p className="text-sm text-purple-600 dark:text-purple-400 font-medium">{profile.role}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-3 leading-relaxed">{profile.bio}</p>

              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Mail className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  {profile.email}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Phone className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  {profile.phone}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <MapPin className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  {profile.location}
                </div>
              </div>

              <div className="mt-5 flex gap-2">
                <Button variant="outline" size="sm" className="gap-1.5 text-xs rounded-full border-purple-200 hover:bg-purple-50 hover:text-purple-700 dark:border-purple-800 dark:hover:bg-purple-950" asChild>
                  <a href={`https://${profile.linkedin}`} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-3.5 h-3.5" /> LinkedIn
                  </a>
                </Button>
                <Button variant="outline" size="sm" className="gap-1.5 text-xs rounded-full border-purple-200 hover:bg-purple-50 hover:text-purple-700 dark:border-purple-800 dark:hover:bg-purple-950" asChild>
                  <a href={`https://${profile.twitter}`} target="_blank" rel="noopener noreferrer">
                    <Twitter className="w-3.5 h-3.5" /> Twitter
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Company Card */}
          <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
            <CardHeader>
              <CardTitle className="text-md font-bold flex items-center gap-2">
                <Building2 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                Company Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <span className="text-xs text-gray-400 uppercase tracking-wider">Company Name</span>
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{profile.companyName}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-xs text-gray-400 uppercase tracking-wider">Industry</span>
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{profile.industry}</p>
                </div>
                <div>
                  <span className="text-xs text-gray-400 uppercase tracking-wider">Company Size</span>
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{profile.employees}</p>
                </div>
              </div>
              <div>
                <span className="text-xs text-gray-400 uppercase tracking-wider">Website</span>
                <a href={`https://${profile.website}`} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-purple-600 dark:text-purple-400 flex items-center gap-1 hover:underline">
                  {profile.website} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Team Members List */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-bold flex items-center gap-2">
                    <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    Team Members
                  </CardTitle>
                  <CardDescription>Collaborate with fellow recruiters in your company</CardDescription>
                </div>
                <Button onClick={() => setIsAddTeamOpen(true)} className="bg-purple-600 hover:bg-purple-700 text-white rounded-full gap-1.5" size="sm">
                  <Plus className="w-4 h-4" /> Add Member
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {team.map((member, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-700/50 hover:shadow-sm transition">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 font-semibold text-sm">
                          {member.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{member.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{member.role}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-gray-400 dark:text-gray-500 hidden sm:inline">{member.email}</span>
                      <Badge className={`border-0 ${member.status === "Active" ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300" : "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300"}`}>
                        {member.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Hiring Overview Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  Your Recruitment Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-purple-50/50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-900/20 p-4 rounded-2xl text-center">
                  <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wider">Active Jobs</span>
                  <p className="text-3xl font-bold text-gray-800 dark:text-gray-200 mt-1">12</p>
                </div>
                <div className="bg-green-50/50 dark:bg-green-900/10 border border-green-100 dark:border-green-900/20 p-4 rounded-2xl text-center">
                  <span className="text-xs font-semibold text-green-600 dark:text-green-400 uppercase tracking-wider">Candidates Screened</span>
                  <p className="text-3xl font-bold text-gray-800 dark:text-gray-200 mt-1">340</p>
                </div>
                <div className="bg-indigo-50/50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/20 p-4 rounded-2xl text-center">
                  <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">Interviews Scheduled</span>
                  <p className="text-3xl font-bold text-gray-800 dark:text-gray-200 mt-1">28</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Edit Details Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl max-w-md">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-gray-100">Edit Details</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Recruiter Name</label>
              <Input value={editForm.recruiterName} onChange={(e) => setEditForm({ ...editForm, recruiterName: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</label>
              <Input value={editForm.role} onChange={(e) => setEditForm({ ...editForm, role: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Company Name</label>
              <Input value={editForm.companyName} onChange={(e) => setEditForm({ ...editForm, companyName: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Phone</label>
              <Input value={editForm.phone} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Website</label>
              <Input value={editForm.website} onChange={(e) => setEditForm({ ...editForm, website: e.target.value })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} className="bg-purple-600 hover:bg-purple-700 text-white">Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Team Member Dialog */}
      <Dialog open={isAddTeamOpen} onOpenChange={setIsAddTeamOpen}>
        <DialogContent className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-gray-100">Add Team Member</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
              <Input placeholder="John Doe" value={newMemberName} onChange={(e) => setNewMemberName(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</label>
              <Input placeholder="HR Manager" value={newMemberRole} onChange={(e) => setNewMemberRole(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
              <Input placeholder="john.doe@skillsage.com" type="email" value={newMemberEmail} onChange={(e) => setNewMemberEmail(e.target.value)} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddTeamOpen(false)}>Cancel</Button>
            <Button onClick={handleAddTeamMember} className="bg-purple-600 hover:bg-purple-700 text-white">Add Member</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
