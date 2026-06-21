"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings,
  Mail,
  Key,
  Shield,
  Server,
  Save,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Switch } from "@/src/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";

export default function AdminSettingsPage() {
  const [config, setConfig] = useState({
    systemName: "SkillSage Corporate",
    adminEmail: "admin@skillsage.com",
    requireApproval: true,
    enableNotifications: true,
    openaiApiKey: "sk-proj-••••••••••••••••",
    kindeDomain: "skillsage.kinde.com",
  });

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-gray-50 dark:from-[#0b0c10] dark:to-[#0f0f12] px-6 py-6 transition-colors my-12">
      {/* Decorative Blurs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-indigo-100/40 dark:bg-indigo-900/10 rounded-full filter blur-3xl -z-10" />
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-green-100/30 dark:bg-green-900/10 rounded-full filter blur-3xl -z-10" />

      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-indigo-700 dark:text-indigo-400">System Settings</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Configure global rules, mail systems, and third-party APIs</p>
          </div>
        </div>
        
        {saved && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-1 text-green-600 text-sm font-semibold">
            <CheckCircle2 className="w-4 h-4" /> Settings Saved!
          </motion.div>
        )}
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="bg-gray-100 dark:bg-gray-800 mb-6">
          <TabsTrigger value="general" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700">General Config</TabsTrigger>
          <TabsTrigger value="integrations" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700">API & Keys</TabsTrigger>
          <TabsTrigger value="security" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
            <CardHeader>
              <CardTitle className="text-md font-bold flex items-center gap-2">
                <Server className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /> Platform Configuration
              </CardTitle>
              <CardDescription>Adjust system-wide platform naming and email setups.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label>Platform name</Label>
                <Input value={config.systemName} onChange={(e) => setConfig({ ...config, systemName: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>System Admin Email Address</Label>
                <Input value={config.adminEmail} onChange={(e) => setConfig({ ...config, adminEmail: e.target.value })} />
              </div>
              
              <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-700/50">
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-200">Require Recruiter Approval</p>
                  <p className="text-xs text-gray-500">Require admin verification before a recruiter can post jobs</p>
                </div>
                <Switch checked={config.requireApproval} onCheckedChange={(val) => setConfig({ ...config, requireApproval: val })} />
              </div>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-700/50">
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-200">System Notifications</p>
                  <p className="text-xs text-gray-500">Send platform analytics reports and error updates automatically</p>
                </div>
                <Switch checked={config.enableNotifications} onCheckedChange={(val) => setConfig({ ...config, enableNotifications: val })} />
              </div>

              <Button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full gap-1.5 mt-4">
                <Save className="w-4 h-4" /> Save General Configuration
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-6">
          <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
            <CardHeader>
              <CardTitle className="text-md font-bold flex items-center gap-2">
                <Key className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /> API Integrations
              </CardTitle>
              <CardDescription>Configure external AI and Authentication providers settings.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label>OpenAI API Key (AI Resume Screening engine)</Label>
                <Input value={config.openaiApiKey} type="password" onChange={(e) => setConfig({ ...config, openaiApiKey: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Kinde Domain (Authentication service)</Label>
                <Input value={config.kindeDomain} onChange={(e) => setConfig({ ...config, kindeDomain: e.target.value })} />
              </div>

              <Button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full gap-1.5 mt-4">
                <Save className="w-4 h-4" /> Save API credentials
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm">
            <CardHeader>
              <CardTitle className="text-md font-bold flex items-center gap-2">
                <Shield className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /> Platform Security Policy
              </CardTitle>
              <CardDescription>Regulate data privacy and system authentication restrictions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-700/50">
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-200">Force Two-Factor Authentication</p>
                  <p className="text-xs text-gray-500">Require all admins and recruiters to login using 2FA token verify</p>
                </div>
                <Switch defaultChecked={false} />
              </div>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-700/50">
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-200">Strict IP Access Filtering</p>
                  <p className="text-xs text-gray-500">Only allow admin dashboards accesses from office subnet IPs</p>
                </div>
                <Switch defaultChecked={false} />
              </div>

              <Button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full gap-1.5 mt-4">
                <Save className="w-4 h-4" /> Save Security Policies
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
