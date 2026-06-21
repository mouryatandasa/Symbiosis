"use client";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Send, Search, Phone, Video, MoreVertical, Paperclip, Check, CheckCheck, Smile } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Avatar, AvatarFallback } from "@/src/components/ui/avatar";
import { Badge } from "@/src/components/ui/badge";

interface Message { id: number; text: string; sender: "user" | "other"; time: string; read: boolean; }
interface Conversation { id: number; name: string; role: string; job: string; avatar: string; lastMessage: string; lastTime: string; unread: number; online: boolean; messages: Message[]; }

const conversations: Conversation[] = [
  { id: 1, name: "Alex Johnson", role: "Candidate", job: "Senior Frontend Dev", avatar: "", lastMessage: "That works perfectly for me!", lastTime: "10m ago", unread: 0, online: true,
    messages: [
      { id: 1, text: "Hi Alex, thank you for applying to the Senior Frontend Developer role!", sender: "user", time: "10:00 AM", read: true },
      { id: 2, text: "Hi! Thank you for reaching out. I'm very excited about this opportunity.", sender: "other", time: "10:05 AM", read: true },
      { id: 3, text: "We'd love to schedule a technical interview. How's Tuesday at 10 AM PST?", sender: "user", time: "10:15 AM", read: true },
      { id: 4, text: "That works perfectly for me!", sender: "other", time: "10:20 AM", read: true },
    ]},
  { id: 2, name: "Sarah Chen", role: "Candidate", job: "Full Stack Engineer", avatar: "", lastMessage: "I'd love to learn more about the team.", lastTime: "1h ago", unread: 1, online: true,
    messages: [
      { id: 1, text: "Hi Sarah, your profile is impressive! We have a Full Stack role open.", sender: "user", time: "Yesterday", read: true },
      { id: 2, text: "Thank you! I'd love to learn more about the team.", sender: "other", time: "1h ago", read: false },
    ]},
  { id: 3, name: "Emily Park", role: "Candidate", job: "React Developer", avatar: "", lastMessage: "I accept the offer!", lastTime: "2d ago", unread: 0, online: false,
    messages: [
      { id: 1, text: "Emily, we're pleased to extend an offer for the React Developer position!", sender: "user", time: "3 days ago", read: true },
      { id: 2, text: "That's wonderful news! I accept the offer!", sender: "other", time: "2 days ago", read: true },
    ]},
  { id: 4, name: "David Kim", role: "Candidate", job: "DevOps Engineer", avatar: "", lastMessage: "Thank you for the update.", lastTime: "5d ago", unread: 0, online: false,
    messages: [
      { id: 1, text: "Hi David, we've decided to move forward with other candidates at this time.", sender: "user", time: "5 days ago", read: true },
      { id: 2, text: "Thank you for the update. I appreciate the opportunity.", sender: "other", time: "5 days ago", read: true },
    ]},
];

const quickReplies = [
  "Thank you for your application!",
  "We'd like to schedule an interview.",
  "Could you share your portfolio?",
  "We'll get back to you shortly.",
];

export default function HRMessagesPage() {
  const [activeConvId, setActiveConvId] = useState(1);
  const [convData, setConvData] = useState(conversations);
  const [inputValue, setInputValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const activeConv = convData.find((c) => c.id === activeConvId)!;

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [activeConv.messages]);

  const sendMessage = (text?: string) => {
    const msgText = text || inputValue;
    if (!msgText.trim()) return;
    const newMsg: Message = { id: Date.now(), text: msgText, sender: "user", time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), read: false };
    setConvData(prev => prev.map(c => c.id === activeConvId ? { ...c, messages: [...c.messages, newMsg], lastMessage: msgText, lastTime: "Just now" } : c));
    setInputValue("");
  };

  const filtered = convData.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.job.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="h-full flex flex-col p-4 lg:p-6 bg-white dark:bg-gray-950 my-12 rounded-2xl shadow-lg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-86 bg-purple-100/30 dark:bg-purple-900/10 rounded-full filter blur-3xl -z-10 transform translate-x-1/3 -translate-y-1/3" />

      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-200 dark:border-gray-800">
        <div className="w-10 h-10 rounded-lg bg-purple-500 flex items-center justify-center text-white"><MessageSquare className="w-5 h-5" /></div>
        <div><h1 className="text-xl font-bold text-purple-700 dark:text-purple-400">Messages</h1><p className="text-sm text-gray-600 dark:text-gray-400">Communicate with candidates</p></div>
      </div>

      <Card className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden flex-1">
        <div className="flex h-[calc(100vh-340px)] min-h-[450px]">
          {/* Sidebar */}
          <div className="w-80 border-r border-gray-200 dark:border-gray-700 flex flex-col flex-shrink-0">
            <div className="p-3 border-b border-gray-200 dark:border-gray-700">
              <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><Input placeholder="Search..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-9 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-lg h-9 text-sm" /></div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {filtered.map(conv => (
                <div key={conv.id} onClick={() => setActiveConvId(conv.id)} className={`flex items-center gap-3 p-3 cursor-pointer transition-colors border-b border-gray-100 dark:border-gray-800 ${conv.id === activeConvId ? "bg-purple-50 dark:bg-purple-950/20 border-l-2 border-l-purple-500" : "hover:bg-gray-50 dark:hover:bg-gray-800/50"}`}>
                  <div className="relative">
                    <Avatar className="h-10 w-10"><AvatarFallback className="bg-gradient-to-br from-purple-400 to-purple-600 text-white text-sm font-bold">{conv.name.split(" ").map(n => n[0]).join("")}</AvatarFallback></Avatar>
                    {conv.online && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white dark:border-gray-900" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between"><p className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">{conv.name}</p><span className="text-[10px] text-gray-400">{conv.lastTime}</span></div>
                    <p className="text-[10px] text-purple-600 dark:text-purple-400">{conv.job}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{conv.lastMessage}</p>
                  </div>
                  {conv.unread > 0 && <Badge className="bg-purple-500 text-white border-0 text-[10px] h-5 w-5 p-0 flex items-center justify-center rounded-full">{conv.unread}</Badge>}
                </div>
              ))}
            </div>
          </div>

          {/* Chat */}
          <div className="flex-1 flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <Avatar className="h-9 w-9"><AvatarFallback className="bg-gradient-to-br from-purple-400 to-purple-600 text-white text-sm font-bold">{activeConv.name.split(" ").map(n => n[0]).join("")}</AvatarFallback></Avatar>
                <div><p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{activeConv.name}</p><p className="text-xs text-gray-500 dark:text-gray-400">{activeConv.job}{activeConv.online && <span className="ml-2 text-green-500">● Online</span>}</p></div>
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full"><Phone className="w-4 h-4 text-gray-500" /></Button>
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full"><Video className="w-4 h-4 text-gray-500" /></Button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {activeConv.messages.map(msg => (
                <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[70%] rounded-2xl px-4 py-2.5 ${msg.sender === "user" ? "bg-purple-600 text-white rounded-br-md" : "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-bl-md"}`}>
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                    <div className={`flex items-center justify-end gap-1 mt-1 ${msg.sender === "user" ? "text-purple-200" : "text-gray-400"}`}><span className="text-[10px]">{msg.time}</span>{msg.sender === "user" && (msg.read ? <CheckCheck className="w-3 h-3" /> : <Check className="w-3 h-3" />)}</div>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            <div className="px-4 pt-2 flex gap-2 flex-wrap">
              {quickReplies.map(q => <button key={q} onClick={() => sendMessage(q)} className="text-[10px] px-3 py-1.5 rounded-full border border-purple-200 dark:border-purple-800 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/30 transition-colors">{q}</button>)}
            </div>

            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full flex-shrink-0"><Paperclip className="w-4 h-4 text-gray-500" /></Button>
                <Input value={inputValue} onChange={e => setInputValue(e.target.value)} onKeyDown={e => { if (e.key === "Enter") sendMessage(); }} placeholder="Type a message..." className="bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-xl" />
                <Button onClick={() => sendMessage()} size="icon" className="h-9 w-9 rounded-full flex-shrink-0 bg-purple-600 hover:bg-purple-700"><Send className="w-4 h-4" /></Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
