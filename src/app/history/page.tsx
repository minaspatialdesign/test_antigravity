"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { 
  History as HistoryIcon, 
  MapPin, 
  Calendar, 
  ChevronLeft, 
  Filter, 
  Image as ImageIcon,
  MoreVertical,
  Trash2
} from "lucide-react";

type PhotoData = {
  id: string;
  url: string;
  zone: string;
  timestamp: string;
  location?: { latitude: number; longitude: number };
  remarks: string;
};

export default function HistoryPage() {
  const router = useRouter();
  const [photos, setPhotos] = useState<PhotoData[]>([]);
  const [filteredPhotos, setFilteredPhotos] = useState<PhotoData[]>([]);
  const [selectedZone, setSelectedZone] = useState("전체");
  const [isLoading, setIsLoading] = useState(true);

  const zones = ["전체", "주방", "화장실", "거실/방", "기타"];

  useEffect(() => {
    const loadPhotos = () => {
      const saved = localStorage.getItem("tenantguard_offline_photos");
      if (saved) {
        try {
          const parsed = JSON.parse(saved) as PhotoData[];
          // Sort by latest first
          const sorted = [...parsed].sort((a, b) => 
            new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
          );
          setPhotos(sorted);
          setFilteredPhotos(sorted);
        } catch (e) {
          console.error("Failed to parse photos", e);
        }
      }
      setIsLoading(false);
    };

    loadPhotos();
  }, []);

  useEffect(() => {
    if (selectedZone === "전체") {
      setFilteredPhotos(photos);
    } else {
      setFilteredPhotos(photos.filter(p => p.zone === selectedZone));
    }
  }, [selectedZone, photos]);

  const handleDelete = (id: string) => {
    if (confirm("이 기록을 삭제하시겠습니까? (삭제된 사진은 복구할 수 없습니다)")) {
      const updated = photos.filter(p => p.id !== id);
      setPhotos(updated);
      localStorage.setItem("tenantguard_offline_photos", JSON.stringify(updated));
    }
  };

  if (isLoading) return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  );

  return (
    <div className="flex flex-col bg-slate-50 min-h-screen">
      {/* Header */}
      <header className="bg-white px-6 pt-12 pb-6 sticky top-0 z-20 shadow-sm border-b border-slate-100">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => router.push("/")} className="p-2 -ml-2 text-slate-400">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-black text-[#1A365D]">점검 기록</h1>
          <div className="w-10"></div>
        </div>

        {/* Zone Filter Chips */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {zones.map(zone => (
            <button
              key={zone}
              onClick={() => setSelectedZone(zone)}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-bold transition-all ${
                selectedZone === zone 
                ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" 
                : "bg-slate-100 text-slate-500 hover:bg-slate-200"
              }`}
            >
              {zone}
            </button>
          ))}
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 px-4 py-6">
        {filteredPhotos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center mb-6">
              <ImageIcon className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-lg font-black text-slate-400 mb-2">기록된 점검이 없습니다</h3>
            <p className="text-sm text-slate-400 font-medium mb-8">새로운 점검을 시작하여 기록을 남겨보세요.</p>
            <button
              onClick={() => router.push("/zone")}
              className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-blue-600/20 active:scale-95 transition-all"
            >
              지금 점검 시작하기
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <p className="px-2 text-xs font-bold text-slate-400">총 {filteredPhotos.length}개의 기록이 있습니다.</p>
            {filteredPhotos.map((photo) => (
              <div 
                key={photo.id} 
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 group animate-in fade-in slide-in-from-bottom-4"
              >
                {/* Image Area */}
                <div className="relative aspect-[4/3] bg-slate-200 overflow-hidden">
                   {/* eslint-disable-next-line @next/next/no-img-element */}
                   <img src={photo.url} alt={photo.zone} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                   <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold rounded-lg border border-white/20">
                        {photo.zone}
                      </span>
                   </div>
                   <button 
                     onClick={(e) => { e.stopPropagation(); handleDelete(photo.id); }}
                     className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md text-white rounded-full hover:bg-red-500 transition-colors border border-white/20"
                   >
                     <Trash2 className="w-4 h-4" />
                   </button>
                </div>

                {/* Info Area */}
                <div className="p-5">
                   <div className="flex items-center gap-4 text-slate-400 mb-4">
                      <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-50 rounded-lg">
                        <Calendar className="w-3 h-3" />
                        <span className="text-[10px] font-bold">
                          {new Date(photo.timestamp).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      {photo.location && (
                        <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-50 rounded-lg">
                          <MapPin className="w-3 h-3" />
                          <span className="text-[10px] font-bold">인증 위치</span>
                        </div>
                      )}
                   </div>
                   
                   <p className="text-[#1A365D] text-sm font-bold leading-relaxed line-clamp-2">
                     {photo.remarks || "기록된 메모가 없습니다."}
                   </p>
                </div>
              </div>
            ))}
          </div>
        )}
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
