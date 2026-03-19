"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { 
  ShieldCheck, 
  Camera, 
  FileText, 
  MapPin, 
  ArrowRight, 
  AlertTriangle, 
  CheckCircle2, 
  TrendingUp,
  ChevronDown
} from "lucide-react";

const RevealOnScroll = ({ children }: { children: React.ReactNode }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      {children}
    </div>
  );
};

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white text-[#1A365D] overflow-x-hidden font-sans">
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-6 pt-20 pb-32 bg-gradient-to-b from-[#f8fafc] to-white">
        <div className="max-w-4xl mx-auto text-center z-10">
          <RevealOnScroll>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A365D]/5 border border-[#1A365D]/10 text-[#1A365D] text-sm font-bold mb-8 animate-bounce">
              <ShieldCheck className="w-4 h-4" />
              <span>임차인의 가장 강력한 법적 방어막</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-8 leading-[1.1]">
              이삿짐 들어오기 전,<br />
              <span className="text-blue-600">지금 이 순간</span>이<br /> 가장 중요합니다.
            </h1>
            <p className="text-xl md:text-2xl text-slate-500 font-medium mb-12 max-w-2xl mx-auto leading-relaxed">
              퇴거 시 원상복구 분쟁, 집주인과의 갈등.<br />
              증거 없는 말싸움 대신 <span className="text-[#1A365D] font-bold">테넌트가드</span>로 증명하세요.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => router.push("/zone")}
                className="group relative px-10 py-5 bg-[#1A365D] text-white rounded-2xl font-bold text-xl shadow-2xl shadow-[#1A365D]/30 transition-all hover:scale-105 active:scale-95 flex items-center gap-3"
              >
                무료로 점검 시작하기
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-10 py-5 bg-white text-[#1A365D] border-2 border-slate-200 rounded-2xl font-bold text-xl hover:bg-slate-50 transition-colors">
                리포트 샘플 보기
              </button>
            </div>
          </RevealOnScroll>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
          <ChevronDown className="w-8 h-8" />
        </div>
      </section>

      {/* 2. Statistics Section */}
      <section className="py-24 bg-[#1A365D] text-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <RevealOnScroll>
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
                임대차 분쟁 상담<br />
                <span className="text-orange-400">연간 5만 건 돌파</span>
              </h2>
              <p className="text-lg text-slate-300 font-medium mb-8">
                대부분의 분쟁은 "원상복구 책임"에서 시작됩니다.<br />
                입주 전 빈 집 상태를 기록하지 않았다면, 파손의 책임을 당신이 떠안을 수 있습니다.
              </p>
              <div className="space-y-4">
                {[
                  "세입자 10명 중 4명이 퇴거 시 보증금 갈등 경험",
                  "원상복구 수리비 평균 150만원 발생",
                  "합법적 증거 부재 시 80% 이상 임차인 패소"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-orange-400 shrink-0" />
                    <span className="font-bold">{item}</span>
                  </div>
                ))}
              </div>
            </RevealOnScroll>
            
            <RevealOnScroll>
              <div className="relative p-8 bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-sm">
                <div className="flex items-end gap-3 mb-8">
                  <div className="flex-1 bg-white/20 rounded-t-xl h-24"></div>
                  <div className="flex-1 bg-white/40 rounded-t-xl h-40"></div>
                  <div className="flex-1 bg-orange-500 rounded-t-xl h-64 relative">
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 font-black text-2xl">UP</div>
                  </div>
                </div>
                <div className="flex justify-between text-sm font-bold text-slate-400">
                  <span>2022</span>
                  <span>2023</span>
                  <span className="text-orange-400 tracking-widest animate-pulse">2024 NOW</span>
                </div>
                <div className="mt-8 flex items-center gap-4 p-4 bg-orange-500/10 border border-orange-500/20 rounded-2xl text-orange-400 italic font-medium">
                  <AlertTriangle className="w-6 h-6 shrink-0" />
                  "기록되지 않은 결함은 곧 당신의 비용이 됩니다."
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 3. Feature Cards Section */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <RevealOnScroll>
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
                전문적인 기술로<br />당신의 권리를 보호합니다.
              </h2>
              <p className="text-xl text-slate-500 font-medium">단 5분의 점검으로 수천만 원의 보증금을 지키세요.</p>
            </div>
          </RevealOnScroll>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Camera className="w-10 h-10" />,
                title: "정밀 점검 가이드",
                desc: "놓치기 쉬운 싱크대 내부, 벽지 이음새, 창호 틈새까지 전문가가 설계한 50가지 항목으로 완벽하게 촬영합니다."
              },
              {
                icon: <MapPin className="w-10 h-10" />,
                title: "메타데이터 보안 인증",
                desc: "모든 사진에는 GPS 좌표와 서버 인가 타임스탬프가 하드코딩되어 위·변조가 불가능한 법적 증거가 됩니다."
              },
              {
                icon: <FileText className="w-10 h-10" />,
                title: "법적 효력 리포트",
                desc: "SHA-256 암호화 기술이 적용된 PDF 리포트를 즉시 생성합니다. 임대인에게 품격 있게 공유하세요."
              }
            ].map((feature, idx) => (
              <RevealOnScroll key={idx}>
                <div className="h-full p-10 rounded-[2.5rem] bg-[#f8fafc] border border-slate-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all group overflow-hidden relative">
                  <div className="mb-8 p-4 bg-white rounded-2xl inline-block shadow-sm text-blue-600 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-black mb-4">{feature.title}</h3>
                  <p className="text-slate-500 font-medium leading-relaxed">{feature.desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Mockup Section */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <RevealOnScroll>
              <div className="relative">
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-orange-100 rounded-full blur-3xl opacity-50"></div>
                <div className="relative z-10 flex flex-col sm:flex-row gap-6 items-center justify-center">
                  <div className="w-64 aspect-[9/19] bg-[#1A365D] rounded-[3rem] p-3 shadow-[0_40px_100px_rgba(26,54,93,0.3)] border-[8px] border-slate-800 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/app_mockup_preview.png" alt="App Mockup" className="w-full h-full object-cover rounded-[2.2rem]" />
                  </div>
                  
                  <div className="w-64 aspect-[1/1.4] bg-white rounded-xl shadow-2xl overflow-hidden transform translate-y-12 border border-slate-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/pdf_report_preview_sample.png" alt="PDF Sample" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll>
              <h2 className="text-4xl font-black mb-8 leading-tight">
                직관적인 앱 경험,<br />
                강력한 결과물.
              </h2>
              <div className="space-y-6">
                {[
                  { title: "누구나 쉬운 단계별 가이드", text: "앱에서 알려주는 대로 찍기만 하세요." },
                  { title: "자동화된 리포트 생성", text: "점검 종료 즉시 PDF 리포트가 완성됩니다." },
                  { title: "공신력 있는 인증", text: "데이터 위변조 방지 기술로 법적 효력을 갖습니다." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm shrink-0">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="font-black text-lg mb-1">{item.title}</h4>
                      <p className="text-slate-500 font-medium">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 5. Footer / CTA Section */}
      <section className="py-32 bg-white px-6">
        <div className="max-w-4xl mx-auto rounded-[3rem] bg-[#1A365D] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-[0_50px_100px_rgba(26,54,93,0.4)]">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-400 rounded-full blur-[120px] opacity-20 translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-400 rounded-full blur-[120px] opacity-20 -translate-x-1/2 translate-y-1/2"></div>
          
          <RevealOnScroll>
            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-[1.2]">
              더 이상 불안해하지 마세요.<br />
              오늘부터 당신의 권리는<br />
              <span className="text-orange-400">테넌트가드</span>가 지킵니다.
            </h2>
            <button
              onClick={() => router.push("/zone")}
              className="px-12 py-6 bg-white text-[#1A365D] rounded-[2rem] font-black text-2xl shadow-xl hover:scale-105 active:scale-95 transition-all"
            >
              지금 무료로 시작하기
            </button>
            <p className="mt-8 text-slate-400 font-medium tracking-wide flex items-center justify-center gap-2">
              <ShieldCheck className="w-5 h-5" /> Verified Tenant Protection System
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-slate-100 text-center text-slate-400 text-sm font-medium">
        <div className="max-w-6xl mx-auto">
          <p>© 2024 TenantGuard. All Rights Reserved.</p>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .text-shadow-md {
          text-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
      `}</style>
    </div>
  );
}
