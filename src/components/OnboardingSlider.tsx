"use client";

import React, { useState } from "react";
import { 
  ShieldCheck, 
  ArrowRight, 
  TrendingUp, 
  Camera, 
  FileText,
  ChevronRight,
  CheckCircle2
} from "lucide-react";

type OnboardingSliderProps = {
  onComplete: () => void;
};

const slides = [
  {
    id: 1,
    title: "당신의 권리를 지키는\n가장 강력한 시작",
    desc: "이삿짐 들어오기 전 빈 집 상태 기록은\n원상복구 분쟁을 막는 유일한 방법입니다.",
    icon: <ShieldCheck className="w-20 h-20 text-white" />,
    color: "#1A365D",
    image: "/app_dashboard_mockup.png"
  },
  {
    id: 2,
    title: "연간 5만 건의\n임대차 분쟁 데이터",
    desc: "세입자 10명 중 4명이 보증금 갈등을 경험합니다.\n기록되지 않은 결함은 당신의 비용이 됩니다.",
    icon: <TrendingUp className="w-20 h-20 text-orange-400" />,
    color: "#C2410C", // bg-orange-700
    stats: "분쟁 상담 건수 2023년 대비 25% 증가"
  },
  {
    id: 3,
    title: "전문가가 설계한\n정밀 점검 시스템",
    desc: "GPS 좌표와 위변조 방지 타임스탬프로\n누구도 부정할 수 없는 법적 증거를 만듭니다.",
    icon: <Camera className="w-20 h-20 text-blue-300" />,
    color: "#1E40AF", // bg-blue-800
    features: ["위치 기반 자동 태깅", "실시간 서버 인증", "구역별 전문가 가이드"]
  },
  {
    id: 4,
    title: "법적 효력을 갖춘\n고품격 PDF 리포트",
    desc: "점검 직후 생성되는 암호화 리포트로\n임대인에게 정중하고 확고한 신뢰를 전하세요.",
    icon: <FileText className="w-20 h-20 text-white" />,
    color: "#0F172A", // bg-slate-900
    image: "/pdf_report_preview_sample.png"
  }
];

export default function OnboardingSlider({ onComplete }: OnboardingSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-white flex flex-col font-sans overflow-hidden select-none touch-none" onClick={nextSlide}>
      {/* Progress Bar */}
      <div className="absolute top-12 left-8 right-8 flex gap-2 z-10">
        {slides.map((_, idx) => (
          <div 
            key={idx} 
            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
              idx <= currentSlide ? "bg-white" : "bg-white/20"
            }`} 
          />
        ))}
      </div>

      <div className="relative flex-1 flex flex-col transition-all duration-700 ease-in-out" style={{ backgroundColor: slides[currentSlide].color }}>
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        {/* Content Area */}
        <div className="flex-1 flex flex-col items-center justify-center px-10 text-center text-white py-20 relative z-10">
          <div className="mb-12 animate-[bounce_2s_infinite]">
            {slides[currentSlide].icon}
          </div>

          <h2 className="text-3xl font-black mb-6 leading-tight whitespace-pre-line break-keep animate-[fadeIn_0.5s_ease-out]">
            {slides[currentSlide].title}
          </h2>
          <p className="text-lg font-medium opacity-80 leading-relaxed whitespace-pre-line break-keep mb-10 max-w-xs transition-opacity duration-300">
            {slides[currentSlide].desc}
          </p>

          {/* Special Visuals per Slide */}
          <div className="w-full max-w-xs aspect-square relative flex items-center justify-center">
            {slides[currentSlide].image && (
              <div className="relative w-full h-full transform transition-all duration-700 animate-[popIn_0.6s_ease-out]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={slides[currentSlide].image} 
                  alt="preview" 
                  className={`w-full h-full object-contain drop-shadow-2xl ${currentSlide === 0 ? "scale-110" : "rotate-3 scale-105"}`} 
                />
              </div>
            )}
            
            {slides[currentSlide].stats && (
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 animate-pulse">
                <p className="text-orange-400 font-black text-xl mb-2 italic tracking-tighter">DATA ANALYTICS</p>
                <p className="font-bold text-lg">{slides[currentSlide].stats}</p>
              </div>
            )}

            {slides[currentSlide].features && (
              <div className="space-y-4 w-full text-left">
                {slides[currentSlide].features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/10">
                    <CheckCircle2 className="w-5 h-5 text-blue-300" />
                    <span className="font-bold text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer Interaction */}
        <div className="pt-4 pb-16 px-10 flex flex-col items-center gap-4 relative z-10">
          <div className="flex items-center gap-2 text-white/50 animate-pulse">
             <span className="text-xs font-bold tracking-widest uppercase">Tap to Continue</span>
             <ChevronRight className="w-4 h-4" />
          </div>
          
          {currentSlide === slides.length - 1 && (
            <button 
              className="w-full bg-white text-[#1A365D] py-5 rounded-2xl font-black text-xl shadow-2xl animate-[slideUp_0.5s_ease-out]"
              onClick={(e) => {
                e.stopPropagation();
                onComplete();
              }}
            >
              테넌트가드 시작하기
            </button>
          )}
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
