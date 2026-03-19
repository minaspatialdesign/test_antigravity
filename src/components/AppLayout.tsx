"use client";

import React from "react";
import { useRouter, usePathname } from "next/navigation";
import { Home, History, FileText, User } from "lucide-react";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const navItems = [
    { icon: <Home className="w-6 h-6" />, label: "홈", path: "/" },
    { icon: <History className="w-6 h-6" />, label: "기록", path: "/history" },
    { icon: <FileText className="w-6 h-6" />, label: "리포트", path: "/report" },
    { icon: <User className="w-6 h-6" />, label: "내 정보", path: "/profile" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 font-sans text-[#1A365D]">
      {/* Main Content */}
      <div className="max-w-md mx-auto min-h-screen bg-white shadow-xl relative overflow-x-hidden">
        {children}
      </div>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-gray-100 px-6 py-3 z-50 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        <div className="max-w-md mx-auto flex justify-between items-center">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => router.push(item.path)}
                className={`flex flex-col items-center gap-1 transition-all ${
                  isActive ? "text-blue-600 scale-110" : "text-gray-400"
                }`}
              >
                <div className={`p-1 rounded-xl transition-colors ${isActive ? "bg-blue-50" : ""}`}>
                  {item.icon}
                </div>
                <span className={`text-[10px] font-bold ${isActive ? "text-blue-600" : "text-gray-400"}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
