import React, { useState, useEffect } from "react";
import { Bell, Search, Moon, Sun } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";
import { Input } from "@/src/components/ui/input";
import Image from "next/image";
import Link from "next/link";

interface HeaderProps {
  isSidebarOpen: boolean;
  sidebarWidth: number;
  givenName: string;
  familyName: string;
  picture: string;
}

export function AdminHeader({
  isSidebarOpen,
  sidebarWidth,
  givenName,
  familyName,
  picture,
}: HeaderProps) {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <header
      className="fixed top-0 left-0 z-50 flex items-center justify-between h-16 px-6 shadow-md transition-all duration-300 border-b 
        bg-[#f0f2ff] dark:bg-[#0c0d12] 
        border-indigo-200 dark:border-indigo-950"
      style={{
        width: `calc(100% - ${isSidebarOpen ? sidebarWidth : 72}px)`,
        marginLeft: isSidebarOpen ? sidebarWidth : 72,
      }}
    >
      {/* Left Section: Welcome Message */}
      <div className="flex flex-col">
        <span className="text-sm text-indigo-700 dark:text-indigo-400">System Admin,</span>
        <span className="text-lg font-semibold text-indigo-900 dark:text-indigo-100">
          {givenName} {familyName}
        </span>
      </div>

      {/* Middle Section: Search Bar */}
      <div className="flex-1 flex justify-center px-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-indigo-500 dark:text-indigo-400 h-5 w-5" />
          <Input
            type="text"
            placeholder="Search users, jobs, logs..."
            className="pl-10 pr-4 py-2 w-full border border-indigo-200 dark:border-indigo-800 
              rounded-full focus:ring-2 focus:ring-indigo-400 
              bg-white dark:bg-[#15161f] 
              text-indigo-800 dark:text-indigo-100 transition"
          />
        </div>
      </div>

      {/* Right Section: Dark Mode Toggle & User Menu */}
      <div className="flex items-center space-x-4">
        {/* Dark Mode Toggle */}
        <div
          onClick={() => setDarkMode(!darkMode)}
          className="relative w-14 h-8 flex items-center bg-indigo-100 dark:bg-indigo-950 rounded-full p-1 cursor-pointer transition-all duration-300"
        >
          <div
            className={`absolute w-6 h-6 bg-white dark:bg-indigo-500 rounded-full flex items-center justify-center shadow-md transition-all duration-300 ${
              darkMode ? "translate-x-6" : "translate-x-0"
            }`}
          >
            {darkMode ? (
              <Moon size={14} className="text-indigo-950" />
            ) : (
              <Sun size={14} className="text-yellow-500" />
            )}
          </div>
        </div>

        {/* System Notifications Button */}
        <Link href="/a/dashboard">
          <Button
            variant="ghost"
            size="icon"
            className="hover:bg-indigo-200 dark:hover:bg-indigo-900 rounded-full transition-all"
          >
            <Bell className="h-6 w-6 text-indigo-800 dark:text-indigo-200" />
          </Button>
        </Link>

        {/* User Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-indigo-200 dark:hover:bg-indigo-900/50 rounded-full transition-all"
            >
              <Image
                src={picture || "/assets/avatar.png"}
                alt="User Avatar"
                width={36}
                height={36}
                className="rounded-full object-cover border-2 border-indigo-300 dark:border-indigo-800"
              />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="bg-white dark:bg-[#15161f] shadow-lg rounded-lg w-40 border border-indigo-200 dark:border-indigo-800"
          >
            <DropdownMenuItem className="text-indigo-800 dark:text-indigo-200 hover:bg-indigo-100 dark:hover:bg-indigo-950">
              <Link href={"/a/settings"}>Settings</Link>
            </DropdownMenuItem>
            <DropdownMenuItem className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-950">
              <button type="button" className="w-full text-left" onClick={() => {}}>
                Sign out
              </button>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
