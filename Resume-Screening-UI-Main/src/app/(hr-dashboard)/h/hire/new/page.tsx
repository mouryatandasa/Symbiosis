"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Briefcase, Building, MapPin, Target, Send, Plus, X } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import api from "@/src/lib/api";

export default function NewJobPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    title: "",
    company_name: "",
    location: "",
    job_type: "Full-Time",
    experience_level: "Mid",
    required_experience_years: 0,
    description: "",
  });

  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");

  const handleAddSkill = () => {
    if (skillInput.trim() && !skills.includes(skillInput.trim())) {
      setSkills([...skills, skillInput.trim()]);
      setSkillInput("");
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await api.post("/jobs", {
        ...formData,
        required_skills: skills,
        required_experience_years: Number(formData.required_experience_years),
      });
      router.push("/h/dashboard");
    } catch (error) {
      console.error("Failed to post job:", error);
      alert("Failed to post job. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col p-6 max-w-4xl mx-auto my-12 w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2 text-gray-800 dark:text-gray-200">Post a New Job</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Create a new job posting to start matching candidates using the ATS.
        </p>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-purple-100 dark:border-purple-900/20 p-6 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-100/30 dark:bg-purple-900/10 rounded-full filter blur-3xl -z-10 transform translate-x-1/2 -translate-y-1/2" />
        
        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-purple-600" /> Job Title
              </label>
              <Input
                required
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Senior Frontend Engineer"
                className="bg-gray-50 dark:bg-gray-800/50"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <Building className="w-4 h-4 text-purple-600" /> Company Name
              </label>
              <Input
                required
                value={formData.company_name}
                onChange={e => setFormData({ ...formData, company_name: e.target.value })}
                placeholder="e.g. SkillSage Inc."
                className="bg-gray-50 dark:bg-gray-800/50"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-purple-600" /> Location
              </label>
              <Input
                required
                value={formData.location}
                onChange={e => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g. Remote, San Francisco"
                className="bg-gray-50 dark:bg-gray-800/50"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <Target className="w-4 h-4 text-purple-600" /> Experience (Years)
              </label>
              <Input
                type="number"
                min="0"
                required
                value={formData.required_experience_years}
                onChange={e => setFormData({ ...formData, required_experience_years: parseInt(e.target.value) || 0 })}
                className="bg-gray-50 dark:bg-gray-800/50"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Required Skills</label>
            <div className="flex gap-2">
              <Input
                value={skillInput}
                onChange={e => setSkillInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                placeholder="e.g. React, Python, PostgreSQL"
                className="bg-gray-50 dark:bg-gray-800/50 flex-1"
              />
              <Button type="button" onClick={handleAddSkill} variant="outline" className="shrink-0 gap-1 border-purple-200 text-purple-700 hover:bg-purple-50 dark:border-purple-800 dark:text-purple-400 dark:hover:bg-purple-950/50">
                <Plus className="w-4 h-4" /> Add
              </Button>
            </div>
            {skills.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {skills.map(skill => (
                  <div key={skill} className="flex items-center gap-1.5 px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium">
                    {skill}
                    <button type="button" onClick={() => handleRemoveSkill(skill)} className="hover:text-purple-900 dark:hover:text-purple-100 focus:outline-none">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Job Description</label>
            <Textarea
              required
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe the responsibilities, requirements, and benefits..."
              className="min-h-[200px] bg-gray-50 dark:bg-gray-800/50 resize-y"
            />
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-gray-100 dark:border-gray-800/50">
            <Button type="button" variant="ghost" onClick={() => router.back()}>Cancel</Button>
            <Button type="submit" disabled={isLoading} className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white gap-2 shadow-md">
              <Send className="w-4 h-4" />
              {isLoading ? "Posting..." : "Publish Job"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
