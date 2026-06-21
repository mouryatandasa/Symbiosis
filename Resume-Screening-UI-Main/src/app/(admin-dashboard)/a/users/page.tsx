"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Search,
  Filter,
  MoreVertical,
  CheckCircle,
  XCircle,
  UserX,
  UserCheck,
  Shield,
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

const initialUsers = [
  { id: 1, name: "John Doe", email: "john@example.com", role: "Candidate", status: "Active", joined: "Jun 10, 2026" },
  { id: 2, name: "Sarah Chen", email: "sarah.c@skillsage.com", role: "Recruiter", status: "Active", joined: "May 24, 2026" },
  { id: 3, name: "Harshit Srivastava", email: "harshitsrivastava2004h@outlook.com", role: "Recruiter", status: "Active", joined: "Jun 1, 2026" },
  { id: 4, name: "Alice Johnson", email: "alice@example.com", role: "Candidate", status: "Suspended", joined: "Apr 15, 2026" },
  { id: 5, name: "Bob Smith", email: "bob@example.com", role: "Candidate", status: "Active", joined: "Feb 18, 2026" },
];

export default function AdminUsersPage() {
  const [users, setUsers] = useState(initialUsers);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");

  const toggleStatus = (id: number) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id
          ? { ...user, status: user.status === "Active" ? "Suspended" : "Active" }
          : user
      )
    );
  };

  const deleteUser = (id: number) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  const filteredUsers = users.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === "All" || user.role === roleFilter;
    return matchesSearch && matchesRole;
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
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-indigo-700 dark:text-indigo-400">User Management</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Monitor platform roles, status, and account activity</p>
          </div>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-indigo-500 h-4.5 w-4.5" />
          <Input
            placeholder="Search users by name or email..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {["All", "Candidate", "Recruiter"].map((role) => (
            <Button
              key={role}
              variant={roleFilter === role ? "default" : "outline"}
              onClick={() => setRoleFilter(role)}
              className={`rounded-full h-10 px-4 font-semibold ${roleFilter === role ? "bg-indigo-600 hover:bg-indigo-700 text-white" : "border-indigo-200 text-indigo-700 dark:border-indigo-800 dark:text-indigo-300"}`}
            >
              {role}s
            </Button>
          ))}
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-3xl overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-gray-50 dark:bg-gray-800/40">
            <TableRow>
              <TableHead className="w-[200px]">User</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Joined Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                  No users found matching search criteria.
                </TableCell>
              </TableRow>
            ) : (
              filteredUsers.map((user) => (
                <TableRow key={user.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20">
                  <TableCell className="font-medium">
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-200">{user.name}</p>
                      <p className="text-xs text-gray-400">{user.email}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={user.role === "Recruiter" ? "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300 border-0" : "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300 border-0"}>
                      {user.role}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={user.status === "Active" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 border-0" : "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300 border-0"}>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-600 dark:text-gray-400 text-sm">
                    {user.joined}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="w-4 h-4 text-gray-500" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700">
                        <DropdownMenuItem onClick={() => toggleStatus(user.id)} className="flex gap-2 items-center cursor-pointer">
                          {user.status === "Active" ? (
                            <>
                              <UserX className="w-4 h-4 text-amber-500" /> Suspend Account
                            </>
                          ) : (
                            <>
                              <UserCheck className="w-4 h-4 text-green-600" /> Activate Account
                            </>
                          )}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => deleteUser(user.id)} className="flex gap-2 items-center cursor-pointer text-red-600 focus:bg-red-50 dark:focus:bg-red-950">
                          Delete Account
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
