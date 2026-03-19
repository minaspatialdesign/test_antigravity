"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { 
  ChevronLeft, 
  FileText, 
  MessageCircle, 
  FileDown, 
  ShieldCheck, 
  List, 
  LayoutTemplate, 
  AlertCircle,
  Plus,
  Calendar,
  ChevronRight,
  Archive,
  Save
} from "lucide-react";
import ReportTemplate from "@/components/ReportTemplate";

type PhotoData = {
    id: string;
    image_url: string;
    timestamp: string;
    lat_lng: { lat: number; lng: number } | null;
    zone_category: string;
    remarks: string;
};

type SavedReport = {
    id: string;
    title: string;
    date: string;
    photos: PhotoData[];
};

export default function ReportPage() {
    const router = useRouter();
    const [savedReports, setSavedReports] = useState<SavedReport[]>([]);
    const [activePhotos, setActivePhotos] = useState<PhotoData[]>([]);
    const [selectedReport, setSelectedReport] = useState<SavedReport | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [pdfHash, setPdfHash] = useState<string | null>(null);
    const [viewMode, setViewMode] = useState<"document" | "list">("document");
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        // Load saved reports
        const saved = localStorage.getItem("tenantguard_saved_reports");
        if (saved) {
            try { setSavedReports(JSON.parse(saved)); } catch (e) {}
        }
        // Load current active photos
        const current = localStorage.getItem("tenantguard_offline_photos");
        if (current) {
            try {
                const parsed = JSON.parse(current);
                const migrated = parsed.map((p: any) => ({
                    ...p,
                    remarks: p.remarks || p.memo || ""
                }));
                setActivePhotos(migrated);
            } catch (e) {}
        }
    }, []);

    const handleSaveReport = () => {
        if (activePhotos.length === 0) return;
        const newReport: SavedReport = {
            id: `report_${new Date().getTime()}`,
            title: `${new Date().toLocaleDateString()} 점검 리포트`,
            date: new Date().toLocaleString(),
            photos: activePhotos
        };
        const updated = [newReport, ...savedReports];
        setSavedReports(updated);
        localStorage.setItem("tenantguard_saved_reports", JSON.stringify(updated));
        
        // Clear active photos after saving
        localStorage.removeItem("tenantguard_offline_photos");
        setActivePhotos([]);
        alert("리포트가 보관함에 안전하게 저장되었습니다!");
    };

    const handleDeleteReport = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        if (confirm("이 리포트를 삭제하시겠습니까?")) {
            const updated = savedReports.filter(r => r.id !== id);
            setSavedReports(updated);
            localStorage.setItem("tenantguard_saved_reports", JSON.stringify(updated));
        }
    };

    const today = new Date();
    const currentReportData = useMemo(() => ({
        photos: selectedReport ? selectedReport.photos : activePhotos,
        tenantName: "김테넌 (테스트)",
        hostName: "이지주 (테스트)",
        tenantSignature: null,
        hostSignature: null,
        contractDate: "2024-01-01",
        reportDate: selectedReport ? selectedReport.date : `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')} ${String(today.getHours()).padStart(2, '0')}:${String(today.getMinutes()).padStart(2, '0')}`
    }), [selectedReport, activePhotos, today]);

    const handleCopyTemplate = () => {
        const text = `안녕하세요 임대인님! 😊\n\n원활하고 안전한 임대차 계약을 위해, 이삿짐이 들어오기 전 집 안의 주요 구역 상태를 [테넌트가드] 앱을 통해 꼼꼼하게 촬영해 두었습니다.\n\n나중에 서로 오해가 없도록 입주 전 상태를 시간/위치 데이터와 함께 안전하게 보관 중이며, 점검 결과 리포트(PDF)를 보내드립니다.\n\n확인 부탁드리며, 앞으로 깨끗하고 소중하게 잘 사용하겠습니다! 감사합니다.`;
        navigator.clipboard.writeText(text).then(() => {
            alert("공유 템플릿이 복사되었습니다!");
        });
    };

    const handlePdfDownload = async () => {
        setIsGenerating(true);
        setPdfHash(null);
        try {
            const response = await fetch("/api/generate-pdf", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(currentReportData),
            });
            if (!response.ok) throw new Error("PDF 생성 실패");
            const hash = response.headers.get("X-Report-Hash");
            if (hash) setPdfHash(hash);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `TenantGuard_Report_${new Date().getTime()}.pdf`;
            a.click();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            alert("PDF 생성 중 오류가 발생했습니다.");
        } finally {
            setIsGenerating(false);
        }
    };

    if (!isClient) return null;

    // List View
    if (!selectedReport && activePhotos.length === 0 && savedReports.length === 0) {
        return (
            <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-10 text-center">
                 <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mb-6">
                    <FileText className="w-10 h-10" />
                 </div>
                 <h2 className="text-xl font-black text-[#1A365D] mb-2">보관된 리포트가 없습니다</h2>
                 <p className="text-sm text-slate-400 font-bold mb-8">점검을 완료하고 리포트를 생성해보세요.</p>
                 <button onClick={() => router.push("/zone")} className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-blue-600/20">
                    점검 시작하기
                 </button>
            </main>
        );
    }

    if (!selectedReport) {
        return (
            <main className="min-h-screen bg-slate-50 pb-28">
                <header className="bg-[#1A365D] text-white px-6 pt-12 pb-8 rounded-b-[2.5rem] shadow-lg">
                    <h1 className="text-2xl font-black mb-2">리포트 보관함</h1>
                    <p className="text-blue-200 text-xs font-bold">작성된 모든 리포트를 여기서 확인하세요</p>
                </header>

                <div className="px-6 py-8 space-y-6">
                    {/* Active In-Progress Report */}
                    {activePhotos.length > 0 && (
                        <section className="space-y-4">
                            <h3 className="text-sm font-black text-orange-500 flex items-center gap-2 px-1 uppercase tracking-wider">
                                <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
                                현재 진행 중인 점검
                            </h3>
                            <div 
                                onClick={() => setSelectedReport(null)} // Dummy call to trigger detail for active
                                className="bg-white rounded-3xl p-6 border-2 border-orange-100 shadow-xl shadow-orange-900/5 flex items-center gap-4 group active:scale-95 transition-all"
                            >
                                <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center">
                                    <FileText className="w-7 h-7" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-black text-[#1A365D] text-lg">새로운 리포트</h4>
                                    <p className="text-xs text-slate-400 font-bold mt-1">사진 {activePhotos.length}장 촬영됨</p>
                                </div>
                                <button 
                                    onClick={(e) => { e.stopPropagation(); handleSaveReport(); }}
                                    className="bg-orange-500 text-white p-3 rounded-2xl shadow-lg shadow-orange-500/30"
                                >
                                    <Save className="w-5 h-5" />
                                </button>
                            </div>
                        </section>
                    )}

                    {/* Saved Reports List */}
                    <section className="space-y-4">
                        <h3 className="text-sm font-black text-slate-400 px-1 uppercase tracking-wider">보관된 리포트 ({savedReports.length})</h3>
                        <div className="space-y-3">
                            {savedReports.map((report) => (
                                <div 
                                    key={report.id}
                                    onClick={() => setSelectedReport(report)}
                                    className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm flex items-center gap-4 active:scale-98 transition-all hover:border-blue-200"
                                >
                                    <div className="w-12 h-12 bg-blue-50 text-blue-900 rounded-xl flex items-center justify-center">
                                        <Archive className="w-6 h-6" />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-black text-[#1A365D] text-sm">{report.title}</h4>
                                        <p className="text-[10px] text-slate-400 font-bold mt-0.5">{report.date} • 사진 {report.photos.length}장</p>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-slate-300" />
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>
        );
    }

    // Detail View (Selected Report or Active)
    const displayPhotos = selectedReport ? selectedReport.photos : activePhotos;

    return (
        <main className="min-h-screen bg-slate-50 flex flex-col pb-32">
            <header className="bg-white px-5 py-4 sticky top-0 z-20 flex items-center justify-between border-b border-slate-100">
                <button onClick={() => setSelectedReport(null)} className="p-2 -ml-2 text-slate-400">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <h1 className="text-base font-black text-[#1A365D] truncate max-w-[200px]">
                    {selectedReport ? selectedReport.title : "임시 리포트"}
                </h1>
                <div className="w-10"></div>
            </header>

            <div className="flex-1 p-5 space-y-6 max-w-lg mx-auto w-full">
                {/* Mode Toggle */}
                <div className="flex bg-slate-200 p-1 rounded-2xl">
                    <button
                        onClick={() => setViewMode("document")}
                        className={`flex-1 py-2.5 text-xs font-black rounded-xl flex items-center justify-center gap-2 transition-all ${viewMode === "document" ? "bg-white text-blue-600 shadow-sm" : "text-slate-500"}`}
                    >
                        <LayoutTemplate className="w-4 h-4" /> 문서 형태
                    </button>
                    <button
                        onClick={() => setViewMode("list")}
                        className={`flex-1 py-2.5 text-xs font-black rounded-xl flex items-center justify-center gap-2 transition-all ${viewMode === "list" ? "bg-white text-blue-600 shadow-sm" : "text-slate-500"}`}
                    >
                        <List className="w-4 h-4" /> 상세 리스트
                    </button>
                </div>

                {viewMode === "list" ? (
                    <div className="space-y-4">
                        {displayPhotos.map((photo, index) => (
                            <div key={photo.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
                                <div className="relative aspect-video bg-black">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={photo.image_url} alt={`No.${index + 1}`} className="w-full h-full object-contain" />
                                    <div className="absolute top-4 left-4 bg-blue-900/90 text-white px-3 py-1 text-[10px] font-black rounded-lg backdrop-blur-md">
                                        {photo.zone_category}
                                    </div>
                                </div>
                                <div className="p-5">
                                    <p className="text-[10px] text-slate-400 font-bold mb-2 flex items-center gap-1">
                                        <Calendar className="w-3 h-3" /> {photo.timestamp}
                                    </p>
                                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                                        <p className="text-xs text-[#1A365D] font-bold leading-relaxed">
                                            {photo.remarks || "메모가 없습니다."}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col gap-4">
                        <div className="bg-slate-300 p-2 rounded-[2rem] overflow-hidden shadow-inner flex justify-center">
                            <div className="relative bg-white shadow-2xl origin-top" style={{ width: "794px", minHeight: "1123px", transform: "scale(0.38)", transformOrigin: "top center", marginBottom: "-700px" }}>
                                <div className="pointer-events-none">
                                    <ReportTemplate data={currentReportData} />
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Float Actions */}
            <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 px-6 pt-4 pb-10 z-30 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
                <div className="max-w-md mx-auto flex flex-col gap-3">
                    <button
                        onClick={handleCopyTemplate}
                        className="w-full bg-[#FEE500] text-[#391B1B] py-4 rounded-2xl flex items-center justify-center gap-2 font-black text-sm transition-all active:scale-95"
                    >
                        <MessageCircle className="w-5 h-5" /> 집주인에게 카톡 공유하기
                    </button>
                    
                    <div className="flex gap-3">
                        <button
                            onClick={handlePdfDownload}
                            disabled={isGenerating}
                            className="flex-[2] bg-[#1A365D] text-white py-4 rounded-2xl flex items-center justify-center gap-2 font-black text-sm active:scale-95 disabled:opacity-50"
                        >
                            {isGenerating ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <FileDown className="w-5 h-5" />}
                            PDF 저장
                        </button>
                        {!selectedReport && (
                            <button
                                onClick={handleSaveReport}
                                className="flex-1 bg-white border-2 border-slate-200 text-[#1A365D] py-4 rounded-2xl flex items-center justify-center gap-2 font-black text-sm active:scale-95"
                            >
                                <Save className="w-5 h-5 text-orange-500" /> 보관
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
