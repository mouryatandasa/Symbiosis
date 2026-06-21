"use client";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Send, Search, Phone, Video, MoreVertical, Smile, Paperclip, Check, CheckCheck } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar";
import { Badge } from "@/src/components/ui/badge";

interface Message {
  id: number;
  text: string;
  sender: "user" | "other";
  time: string;
  read: boolean;
}

interface Conversation {
  id: number;
  name: string;
  role: string;
  company: string;
  avatar: string;
  lastMessage: string;
  lastTime: string;
  unread: number;
  online: boolean;
  messages: Message[];
}

const conversations: Conversation[] = [
  {
    id: 1, name: "Sarah Chen", role: "Senior Recruiter", company: "TechCorp Solutions", avatar: "", lastMessage: "Looking forward to your interview!", lastTime: "2m ago", unread: 2, online: true,
    messages: [
      { id: 1, text: "Hi Alex! Thank you for applying to the Senior Frontend Developer position.", sender: "other", time: "10:00 AM", read: true },
      { id: 2, text: "Hello Sarah! Thank you for reaching out. I'm very excited about this opportunity.", sender: "user", time: "10:05 AM", read: true },
      { id: 3, text: "We reviewed your resume and your profile looks great! Would you be available for a technical interview next week?", sender: "other", time: "10:15 AM", read: true },
      { id: 4, text: "Absolutely! I'm available Monday through Wednesday. What time works best?", sender: "user", time: "10:20 AM", read: true },
      { id: 5, text: "How about Tuesday at 10 AM PST?", sender: "other", time: "10:25 AM", read: true },
      { id: 6, text: "That works perfectly for me!", sender: "user", time: "10:30 AM", read: true },
      { id: 7, text: "Great! I'll send you a calendar invite. Looking forward to your interview!", sender: "other", time: "10:32 AM", read: false },
      { id: 8, text: "The interview will be with our lead engineer. It'll be about 45 minutes covering React, TypeScript, and system design.", sender: "other", time: "10:33 AM", read: false },
    ],
  },
  {
    id: 2, name: "Mike Rodriguez", role: "Hiring Manager", company: "StartupXYZ", avatar: "", lastMessage: "Can you share your portfolio?", lastTime: "1h ago", unread: 1, online: false,
    messages: [
      { id: 1, text: "Hi Alex, we noticed your application and would love to chat.", sender: "other", time: "Yesterday", read: true },
      { id: 2, text: "Hi Mike! I'd love to learn more about the Full Stack role.", sender: "user", time: "Yesterday", read: true },
      { id: 3, text: "Can you share your portfolio? We'd like to see some of your recent projects.", sender: "other", time: "1h ago", read: false },
    ],
  },
  {
    id: 3, name: "Emily Park", role: "Technical Recruiter", company: "DesignHub", avatar: "", lastMessage: "Thank you for your time!", lastTime: "2d ago", unread: 0, online: false,
    messages: [
      { id: 1, text: "Thanks for the great interview, Alex!", sender: "other", time: "2 days ago", read: true },
      { id: 2, text: "Thank you Emily! I really enjoyed learning about the team.", sender: "user", time: "2 days ago", read: true },
      { id: 3, text: "Thank you for your time! We'll get back to you within the week.", sender: "other", time: "2 days ago", read: true },
    ],
  },
  {
    id: 4, name: "David Kim", role: "Engineering Lead", company: "CloudNative Inc", avatar: "", lastMessage: "Welcome aboard the interview panel!", lastTime: "5d ago", unread: 0, online: true,
    messages: [
      { id: 1, text: "Welcome aboard the interview panel! We look forward to meeting you.", sender: "other", time: "5 days ago", read: true },
    ],
  },
];

export default function MessagesPage() {
  const [activeConvId, setActiveConvId] = useState(1);
  const [convData, setConvData] = useState(conversations);
  const [inputValue, setInputValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeConv = convData.find((c) => c.id === activeConvId)!;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConv.messages]);

  const sendMessage = () => {
    if (!inputValue.trim()) return;
    const newMsg: Message = {
      id: Date.now(),
      text: inputValue,
      sender: "user",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      read: false,
    };
    setConvData((prev) =>
      prev.map((c) =>
        c.id === activeConvId ? { ...c, messages: [...c.messages, newMsg], lastMessage: inputValue, lastTime: "Just now" } : c
      )
    );
    setInputValue("");
  };

  const filtered = convData.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-[calc(100vh-120px)] w-full bg-gradient-to-b from-white to-gray-50 dark:from-[#0f1a1a] dark:to-[#0a1414] px-6 py-6 transition-colors">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200 dark:border-gray-800">
        <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center text-white">
          <MessageSquare className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">Messages</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Chat with recruiters and hiring managers</p>
        </div>
      </div>

      <Card className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm overflow-hidden">
        <div className="flex h-[calc(100vh-280px)] min-h-[500px]">
          {/* Conversation List */}
          <div className="w-80 border-r border-gray-200 dark:border-gray-700 flex flex-col flex-shrink-0">
            <div className="p-3 border-b border-gray-200 dark:border-gray-700">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-lg h-9 text-sm"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {filtered.map((conv) => (
                <div
                  key={conv.id}
                  onClick={() => setActiveConvId(conv.id)}
                  className={`flex items-center gap-3 p-3 cursor-pointer transition-colors border-b border-gray-100 dark:border-gray-800 ${
                    conv.id === activeConvId
                      ? "bg-green-50 dark:bg-green-950/20 border-l-2 border-l-green-500"
                      : "hover:bg-gray-50 dark:hover:bg-gray-800/50"
                  }`}
                >
                  <div className="relative">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={conv.avatar} />
                      <AvatarFallback className="bg-gradient-to-br from-green-400 to-teal-500 text-white text-sm font-bold">
                        {conv.name.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    {conv.online && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white dark:border-[#111827]" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">{conv.name}</p>
                      <span className="text-[10px] text-gray-400 dark:text-gray-500 whitespace-nowrap">{conv.lastTime}</span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{conv.company}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">{conv.lastMessage}</p>
                  </div>
                  {conv.unread > 0 && (
                    <Badge className="bg-green-500 text-white border-0 text-[10px] h-5 w-5 p-0 flex items-center justify-center rounded-full">
                      {conv.unread}
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {/* Chat Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <Avatar className="h-9 w-9">
                  <AvatarFallback className="bg-gradient-to-br from-green-400 to-teal-500 text-white text-sm font-bold">
                    {activeConv.name.split(" ").map((n) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{activeConv.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {activeConv.role} at {activeConv.company}
                    {activeConv.online && <span className="ml-2 text-green-500">● Online</span>}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full"><Phone className="w-4 h-4 text-gray-500" /></Button>
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full"><Video className="w-4 h-4 text-gray-500" /></Button>
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full"><MoreVertical className="w-4 h-4 text-gray-500" /></Button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {activeConv.messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[70%] rounded-2xl px-4 py-2.5 ${
                      msg.sender === "user"
                        ? "bg-green-600 text-white rounded-br-md"
                        : "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-bl-md"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                    <div className={`flex items-center justify-end gap-1 mt-1 ${msg.sender === "user" ? "text-green-100" : "text-gray-400 dark:text-gray-500"}`}>
                      <span className="text-[10px]">{msg.time}</span>
                      {msg.sender === "user" && (msg.read ? <CheckCheck className="w-3 h-3" /> : <Check className="w-3 h-3" />)}
                    </div>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full flex-shrink-0">
                  <Paperclip className="w-4 h-4 text-gray-500" />
                </Button>
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") sendMessage(); }}
                  placeholder="Type a message..."
                  className="bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-xl"
                />
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full flex-shrink-0">
                  <Smile className="w-4 h-4 text-gray-500" />
                </Button>
                <Button onClick={sendMessage} size="icon" className="h-9 w-9 rounded-full flex-shrink-0">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
