"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Plus, 
  ChevronRight, 
  Camera, 
  FileText, 
  ShieldCheck, 
  Utensils, 
  Bath, 
  BedDouble,
  Bell
} from "lucide-react";

import OnboardingSlider from "@/components/OnboardingSlider";

export default function Home() {
  const router = useRouter();
  const [photoCount, setPhotoCount] = useState(0);
  const [showOnboarding, setShowOnboarding] = useState<boolean | null>(null);

  useEffect(() => {
    // Check onboarding status
    const hasSeen = localStorage.getItem("tenantguard_onboarding_seen");
    if (!hasSeen) {
      setShowOnboarding(true);
    } else {
      setShowOnboarding(false);
    }

    // Load photo data
    const saved = localStorage.getItem("tenantguard_offline_photos");
    if (saved) {
      try {
        setPhotoCount(JSON.parse(saved).length);
      } catch (e) {}
    }
  }, []);

  const handleOnboardingComplete = () => {
    localStorage.setItem("tenantguard_onboarding_seen", "true");
    setShowOnboarding(false);
  };

  if (showOnboarding === null) return <div className="min-h-screen bg-[#1A365D]" />;

  if (showOnboarding) {
    return <OnboardingSlider onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="flex flex-col bg-slate-50 min-h-screen">
      {/* 1. Dashboard Header */}
      <header className="bg-[#1A365D] text-white px-6 pt-12 pb-20 rounded-b-[2.5rem] shadow-lg relative">
        <div className="flex justify-between items-center mb-8">
          <div>
            <p className="text-blue-200 text-sm font-medium mb-1 tracking-tight">반갑습니다, 테넌트님!</p>
            <h1 className="text-2xl font-black tracking-tight">함께 안전하게 지켜요 👋</h1>
          </div>
          <button className="p-2 bg-white/10 rounded-full border border-white/20">
            <Bell className="w-6 h-6" />
          </button>
        </div>

        {/* Hero Card Summary */}
        <div className="absolute -bottom-10 left-6 right-6 flex gap-3">
          <div 
            className="flex-[2] bg-white rounded-3xl p-5 shadow-xl shadow-blue-900/10 border border-blue-50 flex items-center gap-4 transition-transform active:scale-95 cursor-pointer hover:border-blue-200" 
            onClick={() => router.push("/zone")}
          >
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/30">
              <Plus className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-[#1A365D] font-black text-sm mb-0.5">새 점검</h3>
              <p className="text-slate-400 text-[10px] font-bold">전문가 가이드 촬영</p>
            </div>
          </div>

          <div 
            className="flex-1 bg-white rounded-3xl p-5 shadow-xl shadow-blue-900/10 border border-blue-50 flex flex-col items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer hover:border-blue-200"
            onClick={() => setShowOnboarding(true)}
          >
            <div className="w-10 h-10 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <p className="text-[#1A365D] text-[10px] font-black">앱 가이드</p>
          </div>
        </div>
      </header>

      {/* 2. Main Content Space */}
      <main className="px-6 pt-16 pb-12 space-y-8">
        
        {/* Statistics / Summary Section */}
        <section>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
              <div className="w-10 h-10 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center mb-3">
                <Camera className="w-5 h-5" />
              </div>
              <p className="text-slate-400 text-xs font-bold mb-1">총 촬영본</p>
              <h4 className="text-2xl font-black text-[#1A365D]">{photoCount} <span className="text-sm">매</span></h4>
            </div>
            <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm" onClick={() => router.push("/report")}>
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-3">
                <FileText className="w-5 h-5" />
              </div>
              <p className="text-slate-400 text-xs font-bold mb-1">완성된 리포트</p>
              <h4 className="text-2xl font-black text-[#1A365D]">{photoCount > 0 ? 1 : 0} <span className="text-sm">건</span></h4>
            </div>
          </div>
        </section>

        {/* Quick Inspection Cards */}
        <section className="space-y-4">
          <div className="flex justify-between items-end px-1">
            <h3 className="text-lg font-black text-[#1A365D]">구역별 바로가기</h3>
            <button className="text-xs font-bold text-slate-400">전체보기</button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
            {[
              { id: "kitchen", label: "주방", icon: <Utensils /> , color: "bg-blue-900" },
              { id: "bathroom", label: "화장실", icon: <Bath />, color: "bg-orange-500" },
              { id: "bedroom", label: "거실/방", icon: <BedDouble />, color: "bg-blue-600" },
            ].map((zone) => (
              <button
                key={zone.id}
                onClick={() => router.push(`/zone?id=${zone.id}`)}
                className="flex-shrink-0 w-32 bg-white rounded-3xl border border-slate-100 p-5 shadow-sm active:scale-95 transition-all text-left"
              >
                <div className={`w-10 h-10 ${zone.color} text-white rounded-xl flex items-center justify-center mb-4 shadow-md`}>
                  {zone.icon}
                </div>
                <h4 className="font-black text-[#1A365D] text-base">{zone.label}</h4>
                <p className="text-[10px] text-slate-400 font-bold mt-1">상태 체크하기</p>
              </button>
            ))}
          </div>
        </section>

        {/* Tip / Banner Slide */}
        <section className="bg-gradient-to-br from-[#1A365D] to-blue-800 rounded-[2rem] p-6 text-white overflow-hidden relative shadow-lg shadow-blue-900/20">
          <div className="relative z-10 pr-20">
            <p className="text-blue-300 text-[10px] font-black tracking-widest uppercase mb-1">Safety Tip</p>
            <h4 className="text-lg font-black mb-2 leading-tight">입주 전 체크,<br />보증금을 지킵니다.</h4>
            <p className="text-xs text-blue-100/70 leading-relaxed font-medium">분쟁 발생 시 테넌트가드 리포트가 <br />강력한 법적 증거가 됩니다.</p>
          </div>
          <ShieldCheck className="absolute -right-6 top-1/2 -translate-y-1/2 w-40 h-40 text-white opacity-10" />
        </section>

        {/* Recently Logged Activities Placeholder */}
        <section className="pb-10">
          <h3 className="text-lg font-black text-[#1A365D] mb-4">최근 점검 활동</h3>
          {photoCount === 0 ? (
            <div className="bg-white/50 border-2 border-dashed border-slate-200 rounded-3xl p-10 text-center">
              <p className="text-slate-400 font-bold text-sm">최근 활동 내역이 없습니다.</p>
              <button
                onClick={() => router.push("/zone")}
                className="mt-3 text-blue-600 text-xs font-black underline underline-offset-4"
              >
                첫 점검 시작하기
              </button>
            </div>
          ) : (
             <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-4 flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-blue-900 border border-slate-200">
                  <Camera className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h4 className="font-black text-[#1A365D] text-sm">최신 점검 사진 {photoCount}매</h4>
                  <p className="text-[10px] text-slate-400 font-bold">마지막 기록: 방금 전</p>
                </div>
                <button 
                  onClick={() => router.push("/report")}
                  className="bg-slate-50 p-2 rounded-full"
                >
                  <ChevronRight className="w-5 h-5 text-slate-300" />
                </button>
             </div>
          )}
        </section>
      </main>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
