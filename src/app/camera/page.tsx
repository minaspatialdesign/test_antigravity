"use client";

import { useState, useRef, useEffect, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, MapPin, AlertCircle, Edit3, X, Check, Droplets, LayoutTemplate, Search, Bath, MessageSquarePlus, MapPinOff, Image as ImageIcon, Flame, Refrigerator, LucideIcon } from "lucide-react";

type PhotoData = {
  id: string;
  image_url: string;
  timestamp: string;
  lat_lng: { lat: number; lng: number } | null;
  manual_address?: string;
  zone_category: string;
  remarks: string;
};

const inspectionGuides: Record<string, { id: string; item: string; copy: string; illustration: LucideIcon; animSvg?: React.ReactNode }[]> = {
  kitchen: [
    {
      id: "kitchen-sink",
      item: "싱크대 상/하판",
      copy: "상판의 스크래치와 변색 유무를 확인하세요.",
      illustration: LayoutTemplate,
      animSvg: (
        <svg viewBox="0 0 100 100" className="w-40 h-40 overflow-visible drop-shadow-2xl">
          <ellipse cx="50" cy="50" rx="40" ry="20" fill="#2d3748" stroke="#cbd5e1" strokeWidth="3" />
          <g className="animate-[zoomInspect_2s_ease-in-out_infinite] origin-[50px_50px]">
            <circle cx="50" cy="50" r="15" fill="none" stroke="#3b82f6" strokeWidth="3" />
            <line x1="60" y1="60" x2="75" y2="75" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
          </g>
          <path d="M 30 50 L 40 45" stroke="#ef4444" strokeWidth="2" className="animate-[crackAppear_2s_ease-in-out_infinite]" strokeDasharray="10" />
        </svg>
      )
    },
    {
      id: "kitchen-stove",
      item: "가스/인덕션",
      copy: "화구 주변의 탄 자국이나 점화 상태를 찍어주세요.",
      illustration: Flame,
      animSvg: (
        <svg viewBox="0 0 100 100" className="w-40 h-40 overflow-visible drop-shadow-2xl">
          <circle cx="50" cy="60" r="30" fill="none" stroke="#94a3b8" strokeWidth="4" />
          <circle cx="50" cy="60" r="10" fill="#475569" />
          <g className="animate-[flickerFlame_0.5s_ease-in-out_infinite] origin-[50px_60px]">
            <path d="M 50 20 C 65 40 70 60 50 60 C 30 60 35 40 50 20 Z" fill="#ef4444" opacity="0.8" />
            <path d="M 50 30 C 58 45 60 60 50 60 C 40 60 42 45 50 30 Z" fill="#f97316" opacity="0.9" />
            <path d="M 50 40 C 54 50 55 60 50 60 C 45 60 46 50 50 40 Z" fill="#fcd34d" opacity="0.9" />
          </g>
        </svg>
      )
    },
    {
      id: "kitchen-drain",
      item: "수전 및 배수구",
      copy: "물이 새는 곳은 없는지, 배수구 안쪽을 촬영하세요.",
      illustration: Droplets,
      animSvg: (
        <svg viewBox="0 0 100 100" className="w-40 h-40 overflow-visible drop-shadow-2xl">
          {/* Sink Basin */}
          <ellipse cx="50" cy="50" rx="40" ry="20" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="3" />

          {/* Drain Hole */}
          <circle cx="50" cy="54" r="10" fill="#334155" />

          {/* Strainer Basket (Lifting Up) */}
          <g className="animate-[liftStrainer_2s_ease-in-out_infinite]">
            <ellipse cx="50" cy="54" rx="10" ry="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
            <path d="M 45 54 L 45 44 C 45 40 55 40 55 44 L 55 54" fill="none" stroke="#64748b" strokeWidth="2" />
            <circle cx="48" cy="53" r="1" fill="#475569" />
            <circle cx="52" cy="53" r="1" fill="#475569" />
            <circle cx="50" cy="55" r="1" fill="#475569" />
          </g>

          {/* Water/Sludge Warning (Pulsing inside drain) */}
          <circle cx="50" cy="56" r="6" fill="#ef4444" className="animate-[pulseSludge_1s_ease-in-out_infinite] opacity-0" />
        </svg>
      )
    },
    {
      id: "kitchen-builtin",
      item: "빌트인 가전",
      copy: "냉장고 내부 선반 파손이나 냄새 여부를 기록하세요.",
      illustration: Refrigerator,
      animSvg: (
        <svg viewBox="0 0 100 100" className="w-40 h-40 overflow-visible drop-shadow-2xl">
          <rect x="30" y="10" width="40" height="80" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="3" rx="4" />
          <line x1="30" y1="40" x2="70" y2="40" stroke="#cbd5e1" strokeWidth="3" />
          <rect x="25" y="10" width="20" height="30" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" className="origin-[30px_10px] animate-[swingAndShakeDoor_3s_ease-in-out_infinite]" />
          <rect x="25" y="40" width="20" height="50" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" className="origin-[30px_40px] animate-[swingAndShakeDoor_3s_ease-in-out_infinite_0.5s]" />
        </svg>
      )
    }
  ],
  bathroom: [
    {
      id: "bath-toilet",
      item: "도기 하부",
      copy: "변기 뒷면이나 바닥 접합부의 실금(누수)을 촬영하세요.",
      illustration: Bath,
      animSvg: (
        <svg viewBox="0 0 100 100" className="w-40 h-40 overflow-visible drop-shadow-2xl">
          {/* Toilet Tank */}
          <rect x="35" y="10" width="30" height="35" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="3" rx="3" />
          <rect x="32" y="8" width="36" height="5" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2" rx="1" />

          {/* Toilet Bowl */}
          <ellipse cx="50" cy="55" rx="20" ry="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" />

          {/* Toilet Base */}
          <path d="M 40 65 L 35 90 L 65 90 L 60 65 Z" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="3" strokeLinejoin="round" />

          {/* Floor Joint (Silicone Line) */}
          <ellipse cx="50" cy="90" rx="16" ry="4" fill="none" stroke="#94a3b8" strokeWidth="2" />

          {/* Crack appearing & Water leaking animation */}
          <path d="M 42 75 L 45 80 L 43 85 L 47 90" fill="none" stroke="#ef4444" strokeWidth="2" className="animate-[crackAppear_2s_ease-in-out_infinite]" strokeDasharray="20" strokeDashoffset="20" />

          {/* Water Droplets pulsing on the floor */}
          <ellipse cx="63" cy="92" rx="6" ry="2" fill="#3b82f6" className="animate-[waterLeak_2s_ease-in-out_infinite]" />
          <ellipse cx="37" cy="93" rx="4" ry="1.5" fill="#3b82f6" className="animate-[waterLeak_2s_ease-in-out_infinite_0.5s]" />

          {/* Arrow pointing to base */}
          <path d="M 85 70 Q 75 70 70 80" fill="none" stroke="#f97316" strokeWidth="3" strokeLinecap="round" className="animate-[bounceRight_1s_infinite]" />
          <polygon points="70,80 75,75 72,73" fill="#f97316" className="animate-[bounceRight_1s_infinite]" />
        </svg>
      )
    }
  ]
};

const ZONE_NAMES: Record<string, string> = {
  kitchen: "주방",
  bathroom: "화장실",
};

function CameraContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const zoneParam = searchParams.get("zone")?.toLowerCase() || "kitchen";
  const itemParam = searchParams.get("item");
  const fullGuideSteps = inspectionGuides[zoneParam] || inspectionGuides["kitchen"];
  const guideSteps = itemParam ? fullGuideSteps.filter(step => step.id === itemParam) : fullGuideSteps;
  const zoneName = ZONE_NAMES[zoneParam] || "주방";

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [photoQueue, setPhotoQueue] = useState<PhotoData[]>([]);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [manualAddress, setManualAddress] = useState("");
  const [showAddressInput, setShowAddressInput] = useState(false);

  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [isFlashActive, setIsFlashActive] = useState(false);
  const [showCompletionPopup, setShowCompletionPopup] = useState(false);

  // Memo Modal State
  const [showMemoModal, setShowMemoModal] = useState(false);
  const [currentPhotoId, setCurrentPhotoId] = useState<string | null>(null);
  const [memoText, setMemoText] = useState("");

  const currentStep = guideSteps[currentStepIndex] || guideSteps[0];
  const GuideIcon = currentStep?.illustration || Search;
  const AnimSvg = currentStep?.animSvg;

  const [showAnimOverlay, setShowAnimOverlay] = useState(false);

  useEffect(() => {
    if (AnimSvg) {
      setShowAnimOverlay(true);
    } else {
      setShowAnimOverlay(false);
    }
  }, [currentStepIndex, AnimSvg]);

  // 1. Initialize Camera
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 1920 }, height: { ideal: 1080 } },
        audio: false,
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access denied", err);
      setErrorMsg("카메라 권한을 허용해주세요.");
    }
  };

  // 2. Initialize Location
  const getLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          setShowAddressInput(false);
          setErrorMsg("");
        },
        (err) => {
          console.error("Location access denied", err);
          setErrorMsg("GPS 권한 거부됨: 증거력이 떨어질 수 있습니다.");
          setShowAddressInput(true);
        },
        { enableHighAccuracy: true }
      );
    }
  };

  useEffect(() => {
    startCamera();
    getLocation();

    const existing = localStorage.getItem("tenantguard_offline_photos");
    if (existing) {
      try {
        setPhotoQueue(JSON.parse(existing));
      } catch (_e) { }
    }

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    const hh = String(date.getHours()).padStart(2, "0");
    const min = String(date.getMinutes()).padStart(2, "0");
    const ss = String(date.getSeconds()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleCapture = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const timestampStr = formatDate(new Date());
    let gpsStr = "GPS Offline";
    if (location) {
      gpsStr = `Lat: ${location.lat.toFixed(6)}, Lng: ${location.lng.toFixed(6)}`;
    } else if (manualAddress) {
      gpsStr = `주소: ${manualAddress}`;
    }

    ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
    const textPadding = 20;
    const fontSize = Math.max(24, Math.floor(canvas.width * 0.025));
    ctx.font = `bold ${fontSize}px sans-serif`;

    const timeWidth = ctx.measureText(timestampStr).width;
    const gpsWidth = ctx.measureText(gpsStr).width;
    const boxWidth = Math.max(timeWidth, gpsWidth) + textPadding * 2;
    const boxHeight = fontSize * 2.5 + textPadding;

    const boxX = canvas.width - boxWidth - 30;
    const boxY = canvas.height - boxHeight - 30;

    ctx.fillRect(boxX, boxY, boxWidth, boxHeight);

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "left";
    ctx.fillText(timestampStr, boxX + textPadding, boxY + fontSize + textPadding / 2);

    ctx.fillStyle = "#f97316"; // orange-500
    ctx.fillText(gpsStr, boxX + textPadding, boxY + fontSize * 2.2 + textPadding / 2);

    const imageUrl = canvas.toDataURL("image/jpeg", 0.8);

    setIsFlashActive(true);
    setTimeout(() => setIsFlashActive(false), 150);

    const newId = crypto.randomUUID();
    const newPhoto: PhotoData = {
      id: newId,
      image_url: imageUrl,
      timestamp: timestampStr,
      lat_lng: location,
      manual_address: manualAddress,
      zone_category: zoneName,
      remarks: "",
    };

    setPhotoQueue(prev => {
      const updated = [...prev, newPhoto];
      localStorage.setItem("tenantguard_offline_photos", JSON.stringify(updated));
      return updated;
    });

    // Advance guide immediately upon capture, but delay slightly for UX
    setTimeout(() => {
      if (currentStepIndex < guideSteps.length - 1) {
        setCurrentStepIndex(prev => prev + 1);
      } else {
        setShowCompletionPopup(true);
      }
    }, 400);

  }, [location, manualAddress, zoneName, formatDate, currentStepIndex, guideSteps.length]);

  const handleOpenMemo = () => {
    if (photoQueue.length === 0) return;
    const lastPhoto = photoQueue[photoQueue.length - 1];
    setCurrentPhotoId(lastPhoto.id);
    setMemoText(lastPhoto.remarks || "");
    setShowMemoModal(true);
  };

  const handleSaveMemo = () => {
    setPhotoQueue(prev => {
      const updated = prev.map(p => p.id === currentPhotoId ? { ...p, remarks: memoText } : p);
      localStorage.setItem("tenantguard_offline_photos", JSON.stringify(updated));
      return updated;
    });
    setShowMemoModal(false);
  };

  const handleFinishZone = () => {
    if (itemParam) {
      router.push("/zone");
    } else {
      router.push("/report");
    }
  };

  return (
    <div className="fixed inset-0 bg-black flex flex-col font-sans z-50">
      {/* 1. Header Area with ProgressIndicator */}
      <header className="absolute top-0 w-full z-30 pt-safe pb-6 px-4">
        {/* Glassmorphism background effect */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[10px] drop-shadow-md -z-10" />
        <div className="flex items-center justify-between text-white mt-4">
          <button
            onClick={() => router.back()}
            className="p-2 bg-white/10 rounded-full active:scale-95 transition-transform border border-white/20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="flex flex-col items-center">
            {/* ProgressIndicator */}
            <div className="bg-white/10 border border-white/20 px-5 py-1.5 rounded-full text-sm font-bold flex items-center gap-2">
              <span className="text-orange-400">{zoneName}</span>
              <span className="text-gray-300">|</span>
              <span className="text-white">{currentStepIndex + 1} / {guideSteps.length}</span>
            </div>
          </div>

          <div className="w-10" />
        </div>
      </header>

      {/* Error & Fallback Banner */}
      {errorMsg && (
        <div className="absolute top-24 left-4 right-4 z-40 bg-red-600/90 backdrop-blur-md border border-red-500 text-white p-3 rounded-xl text-sm shadow-xl animate-fade-in-down flex flex-col gap-2">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <p className="font-semibold">{errorMsg}</p>
          </div>
          {showAddressInput && (
            <input
              type="text"
              placeholder="수동 주소를 입력해주세요 (예: 서울시 강남구...)"
              className="w-full bg-white/20 border border-white/30 rounded-lg px-3 py-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
              value={manualAddress}
              onChange={(e) => setManualAddress(e.target.value)}
            />
          )}
        </div>
      )}

      {/* 3. Camera Viewport */}
      <div className="relative flex-1 bg-zinc-900 overflow-hidden flex items-center justify-center">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="absolute inset-0 w-full h-full object-cover"
        />

        <canvas ref={canvasRef} className="hidden" />

        <div className={`absolute inset-0 bg-white z-40 pointer-events-none transition-opacity duration-150 ${isFlashActive ? 'opacity-100' : 'opacity-0'}`} />

        {/* GuideOverlay: Semi-transparent illustration overlay */}
        <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
          <div className="relative w-64 h-64 border-2 border-white/30 border-dashed rounded-3xl flex items-center justify-center bg-black/10 transition-all duration-500 animate-pulse">
            <GuideIcon className="w-24 h-24 text-white/40" strokeWidth={1.5} />
            <div className="absolute -bottom-10 bg-black/60 backdrop-blur-sm px-4 py-1.5 rounded-full text-white/80 text-sm font-medium">
              피사체를 가이드에 맞추세요
            </div>
          </div>
        </div>

        {/* 1-Second Animation Overlay Popup (Manual Dismiss) */}
        {showAnimOverlay && AnimSvg && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm pointer-events-auto">
            <div className="bg-white/10 p-8 rounded-3xl border border-white/20 shadow-2xl animate-[popInAndShake_0.6s_ease-out] flex flex-col items-center">
              {AnimSvg}
              <p className="text-white text-center mt-6 mb-8 font-bold text-lg animate-pulse text-shadow-md">
                {currentStep.item === "배수구 상태" ? "거름망을 빼고 오염을 확인하세요!" : currentStep.item === "도기 하부" ? "바닥 접합부의 실금이나 누수를 확인하세요!" : "경첩을 흔들어 확인하세요!"}
              </p>
              <button
                onClick={() => setShowAnimOverlay(false)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-colors shadow-lg active:scale-95 flex items-center gap-2"
              >
                <Check className="w-5 h-5" /> 확인헸습니다
              </button>
            </div>
          </div>
        )}

        {/* MetadataBanner: Real-time Metadata Status (Bottom-Right) */}
        <div className="absolute bottom-32 right-6 z-20 bg-black/50 backdrop-blur-md text-white p-3 rounded-xl border border-white/10 text-right font-mono flex flex-col items-end shadow-lg">
          <p className="text-[10px] font-bold text-gray-300 mb-0.5 tracking-wider uppercase">Metadata</p>
          <p className="text-sm font-semibold tracking-wider text-white">
            {formatDate(currentTime)}
          </p>
          <div className="flex flex-col items-end mt-1">
            {location ? (
              <>
                <p className="text-[11px] text-green-400 flex items-center gap-1 font-bold">
                  <MapPin className="w-3 h-3" /> GPS ON
                </p>
                <p className="text-[9px] text-gray-400 mt-0.5">
                  {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                </p>
              </>
            ) : manualAddress ? (
              <p className="text-[11px] text-orange-400 flex items-center gap-1 font-bold">
                MANUAL ADDRESS
              </p>
            ) : (
              <p className="text-[11px] text-red-400 flex items-center gap-1 font-bold">
                <MapPinOff className="w-3 h-3" /> NO LOCATION
              </p>
            )}
          </div>
        </div>

        {/* InstructionCard: Sliding Banner (Top-ish) */}
        <div className="absolute top-36 left-0 w-full px-5 z-20">
          <div key={currentStepIndex} className="bg-black/60 backdrop-blur-[12px] border border-white/20 rounded-2xl p-5 text-center shadow-2xl animate-[fadeIn_0.5s_ease-out]">
            <h2 className="text-white text-xl font-extrabold mb-1 tracking-tight">{currentStep?.item}</h2>
            <p className="text-gray-300 text-sm font-medium leading-relaxed">{currentStep?.copy}</p>
          </div>
        </div>
      </div>

      {/* 4. Bottom Controls: ControlBar */}
      <footer className="bg-black/90 pb-safe pt-6 pb-10 px-8 flex items-center justify-between z-30 relative border-t border-white/10">

        {/* ThumbnailPreview */}
        <button
          onClick={() => router.push("/report")}
          className="w-14 h-14 flex flex-col items-center justify-center rounded-xl bg-zinc-800 border border-zinc-700 relative active:scale-95 transition-transform overflow-hidden shadow-inner"
        >
          {photoQueue.length > 0 ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photoQueue[photoQueue.length - 1].image_url} alt="최근 사진" className="w-full h-full object-cover opacity-90" />
              <div className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border border-black shadow-sm">
                {photoQueue.length}
              </div>
            </>
          ) : (
            <ImageIcon className="w-6 h-6 text-gray-500" />
          )}
        </button>

        {/* ShutterButton */}
        <div className="flex items-center justify-center">
          <button
            onClick={handleCapture}
            className="w-[84px] h-[84px] rounded-full border-[5px] border-gray-300 flex items-center justify-center active:scale-95 transition-all p-1.5 outline-none group hover:border-gray-100"
          >
            <div className="w-full h-full bg-white rounded-full group-hover:bg-gray-100 transition-colors shadow-inner" />
          </button>
        </div>

        {/* RemarkButton */}
        <button
          onClick={handleOpenMemo}
          className={`w-14 h-14 flex items-center justify-center rounded-full active:scale-95 transition-colors outline-none shadow-md ${photoQueue.length > 0 ? 'bg-zinc-800 text-orange-400 hover:bg-zinc-700 border border-orange-500/30' : 'bg-zinc-900 text-gray-600 cursor-not-allowed border border-transparent'}`}
          disabled={photoQueue.length === 0}
        >
          <Edit3 className="w-6 h-6" />
        </button>
      </footer>

      {/* Completion Popup */}
      {showCompletionPopup && (
        <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 pb-20">
          <div className="bg-white p-8 rounded-3xl w-full max-w-sm text-center animate-[popIn_0.4s_cubic-bezier(0.175,0.885,0.32,1.275)] shadow-2xl">
            <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10" strokeWidth={3} />
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-2">항목 점검 완료!</h3>
            <p className="text-gray-500 mb-8 font-medium">
              해당 구역 항목의 촬영을 성공적으로 마쳤습니다.
            </p>
            <button
              onClick={handleFinishZone}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-2xl transition-colors text-lg shadow-lg shadow-blue-600/30 mb-3"
            >
              {itemParam ? "목록으로 돌아가기" : "다음 단계로 이동"}
            </button>
            {itemParam && (
              <button
                onClick={() => router.push("/report")}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-4 px-6 rounded-2xl transition-colors text-lg"
              >
                리포트 작성으로 넘어가기
              </button>
            )}
          </div>
        </div>
      )}

      {/* Memo Overlay Modal */}
      {showMemoModal && (
        <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col justify-end">
          <div className="bg-white w-full rounded-t-3xl p-6 flex flex-col gap-4 animate-[slideUp_0.3s_ease-out]">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-blue-900 flex items-center gap-2">
                <MessageSquarePlus className="w-6 h-6 text-orange-500" />
                이상 징후 메모 (선택)
              </h3>
              <button onClick={() => setShowMemoModal(false)} className="p-2 text-gray-400 hover:text-gray-600 bg-gray-100 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-gray-500 font-medium leading-relaxed">
              파손, 오염, 스크래치 등 발견된 이상 징후를 상세히 기록하세요. 증빙 자료로 첨부됩니다.
            </p>
            <textarea
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none h-32 text-base placeholder:text-gray-400 transition-shadow"
              placeholder="예: 오른쪽 상단 모서리에 5cm 가량의 스크래치가 있음"
              value={memoText}
              onChange={(e) => setMemoText(e.target.value)}
            />
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setShowMemoModal(false)}
                className="flex-1 py-4 font-bold text-gray-600 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
              >
                닫기
              </button>
              <button
                onClick={handleSaveMemo}
                className="flex-[2] py-4 font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
              >
                <Check className="w-5 h-5" /> 메모 저장
              </button>
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes fade-in-down {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes swingAndShakeDoor {
          0%, 100% { transform: perspective(400px) rotateY(0deg); }
          20% { transform: perspective(400px) rotateY(-60deg); }
          30% { transform: perspective(400px) rotateY(-50deg); }
          40% { transform: perspective(400px) rotateY(-65deg); }
          50% { transform: perspective(400px) rotateY(-55deg); }
          80% { transform: perspective(400px) rotateY(-60deg); }
        }
        @keyframes wiggleHinge {
          0%, 100% { transform: translateX(0); fill: #f97316; r: 4; }
          25% { transform: translateX(-2px); fill: #ef4444; r: 5; }
          75% { transform: translateX(2px); fill: #ef4444; r: 5; }
        }
        @keyframes bounceLeft {
          0%, 100% { transform: translateX(0); opacity: 0.5; }
          50% { transform: translateX(-5px); opacity: 1; }
        }
        @keyframes bounceRight {
          0%, 100% { transform: translateX(0) translateY(0); opacity: 0.5; }
          50% { transform: translateX(-5px) translateY(5px); opacity: 1; }
        }
        @keyframes popInAndShake {
          0% { opacity: 0; transform: scale(0.8); }
          70% { opacity: 1; transform: scale(1.1); }
          85% { transform: scale(0.95); }
          100% { transform: scale(1); }
        }
        @keyframes liftStrainer {
          0%, 100% { transform: translateY(0); }
          30%, 70% { transform: translateY(-30px); }
        }
        @keyframes zoomInspect {
          0%, 100% { transform: scale(1) translate(0, 0); }
          30%, 70% { transform: scale(1.3) translate(-10px, -10px); }
        }
        @keyframes pulseSludge {
          0%, 100% { opacity: 0; transform: scale(0.5); }
          40%, 60% { opacity: 0.8; transform: scale(1.2); }
        }
        @keyframes crackAppear {
          0%, 20% { stroke-dashoffset: 20; opacity: 0; stroke: #cbd5e1; }
          40% { stroke-dashoffset: 0; opacity: 1; stroke: #ef4444; }
          80% { stroke-dashoffset: 0; opacity: 1; stroke: #ef4444; }
          100% { stroke-dashoffset: 20; opacity: 0; stroke: #cbd5e1; }
        }
        @keyframes waterLeak {
          0%, 40% { opacity: 0; transform: scale(0.8); }
          50% { opacity: 0.8; transform: scale(1.2); }
          80% { opacity: 0.4; transform: scale(1.5); }
          100% { opacity: 0; transform: scale(1); }
        }
        @keyframes flickerFlame {
          0%, 100% { transform: scale(1) translateY(0); opacity: 0.9; }
          50% { transform: scale(1.1) translateY(-2px); opacity: 1; }
          75% { transform: scale(0.95) translateY(1px); opacity: 0.85; }
        }
      `}} />
    </div>
  );
}

export default function CameraPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <CameraContent />
    </Suspense>
  );
}
