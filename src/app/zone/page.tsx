"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, Info, Utensils, Bath, BedDouble, ChevronDown } from "lucide-react";

const ZONE_DATA = [
    {
        id: "kitchen",
        label: "주방",
        icon: <Utensils className="w-6 h-6" />,
        desc: "주방: 누수, 가전, 빌트인 수납장 집중 점검",
        items: [
            { id: "kitchen-sink", title: "싱크대 상/하판", desc: "상판의 스크래치와 변색 유무를 확인하세요.", tip: "전체 샷 1장, 오염 부위 근접샷 1장" },
            { id: "kitchen-stove", title: "가스/인덕션", desc: "화구 주변의 탄 자국이나 점화 상태를 찍어주세요.", tip: "불을 켠 상태에서 촬영하면 더 좋습니다." },
            { id: "kitchen-drain", title: "수전 및 배수구", desc: "물이 새는 곳은 없는지, 배수구 안쪽을 촬영하세요.", tip: "물을 틀어놓고 짧은 영상을 찍는 것도 방법입니다." },
            { id: "kitchen-builtin", title: "빌트인 가전", desc: "냉장고 내부 선반 파손이나 냄새 여부를 기록하세요.", tip: "옵션 가전의 모델명 라벨도 함께 찍어주세요." }
        ]
    },
    {
        id: "bathroom",
        label: "화장실",
        icon: <Bath className="w-6 h-6" />,
        desc: "화장실: 도기 파손, 타일 균열, 배수 상태 집중 점검",
        items: [
            { id: "bath-toilet", title: "도기 하부", desc: "변기 뒷면이나 바닥 접합부의 실금(누수)을 촬영하세요.", tip: "변기 흔들림 여부도 체크해보세요." },
            { id: "bath-tile", title: "바닥/벽 타일", desc: "타일 깨짐이나 실리콘 곰팡이를 촬영하세요.", tip: "구석진 곳의 물때도 확인하세요." }
        ]
    },
    {
        id: "bedroom",
        label: "거실/방",
        icon: <BedDouble className="w-6 h-6" />,
        desc: "거실/방: 벽지 오염, 바닥 찍힘, 창호 상태 집중 점검",
        items: [
            { id: "bed-wall", title: "벽지 훼손", desc: "못 자국이나 오염된 벽지를 가까이서 촬영해주세요.", tip: "햇빛이 잘 드는 곳의 변색도 확인하세요." },
            { id: "bed-floor", title: "바닥재 상태", desc: "장판 눌림이나 마루 스크래치를 촬영해주세요.", tip: "가구가 놓였던 자리 위주로 확인하세요." }
        ]
    }
];

export default function ZoneSelectionPage() {
    const router = useRouter();
    const [expandedZone, setExpandedZone] = useState<string | null>(null);
    const [isTransitioning, setIsTransitioning] = useState(false);

    // Store completion percentage per zone (0 to 1)
    const [completionRates, setCompletionRates] = useState<Record<string, number>>({});

    useEffect(() => {
        // Read photos to calculate completion
        const existing = localStorage.getItem("tenantguard_offline_photos");
        if (existing) {
            try {
                const photos = JSON.parse(existing);
                // Photos only store the localized "zone_category" strings (e.g. "주방", "화장실"), 
                // so we need to map our english IDs to those strings to count correctly.
                const zoneNames = {
                    kitchen: "주방",
                    bathroom: "화장실",
                    bedroom: "거실/방"
                };

                const rates: Record<string, number> = {};

                ZONE_DATA.forEach(zone => {
                    const koreanName = zoneNames[zone.id as keyof typeof zoneNames];
                    // Find all unique item names the user captured for this zone
                    // We only have zone_category right now. For a full accurate count, 
                    // we'd need to store the specific `item` in the photo data too.
                    // But for now, let's just use raw photo count vs total required items.
                    // To avoid over 100%, we clamp it.
                    const photosInZone = photos.filter((p: { zone_category: string }) => p.zone_category === koreanName).length;
                    const totalItems = zone.items.length;

                    const rate = Math.min(photosInZone / totalItems, 1);
                    rates[zone.id] = rate;
                });

                // eslint-disable-next-line react-hooks/set-state-in-effect
                setCompletionRates(rates);

            } catch { }
        }
    }, [isTransitioning]);

    const toggleZone = (zoneId: string) => {
        if (expandedZone === zoneId) {
            setExpandedZone(null);
        } else {
            setExpandedZone(zoneId);
        }
    };

    const handleStartCamera = (zoneId: string, itemId: string) => {
        setIsTransitioning(true);
        setTimeout(() => {
            router.push(`/camera?zone=${zoneId}&item=${itemId}`);
        }, 800);
    };

    return (
        <main className="min-h-screen bg-gray-50 flex flex-col font-sans">
            {/* Header Area */}
            <header className="bg-white text-blue-900 px-5 py-4 sticky top-0 z-20 flex items-center justify-between border-b border-gray-100 shadow-sm">
                <button onClick={() => router.back()} className="p-1.5 -ml-1.5 hover:bg-gray-100 rounded-full transition-colors focus:outline-none">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <h1 className="text-lg font-bold tracking-tight">구역 선택</h1>
                <button className="p-1.5 -mr-1.5 hover:bg-gray-100 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-100">
                    <Info className="w-5 h-5 text-gray-500" />
                </button>
            </header>

            <div className="flex-1 px-5 py-6 max-w-lg mx-auto w-full flex flex-col">
                {/* Intro */}
                <div className="space-y-4 mb-10 mt-4">
                    <h2 className="text-[22px] font-bold text-gray-900 leading-[1.4] tracking-tight whitespace-pre-line">
                        성공적인 퇴거를 위한 입주 점검,{"\n"}지금 시작합니다.
                    </h2>
                    <p className="text-[15px] text-gray-600 font-medium leading-relaxed">
                        놓치기 쉬운 결함까지 포착할 수 있도록 구역별 정밀 가이드를 준비했습니다. 확인이 필요한 구역을 선택해 주세요.
                    </p>
                </div>

                {/* Extensible Zone Cards */}
                <div className="space-y-4 pb-10">
                    {ZONE_DATA.map((zone) => {
                        const isExpanded = expandedZone === zone.id;
                        return (
                            <div key={zone.id} className={`bg-white border transition-all rounded-3xl overflow-hidden shadow-sm ${isExpanded ? 'border-blue-300 ring-4 ring-blue-50' : 'border-gray-200'}`}>
                                <button
                                    onClick={() => toggleZone(zone.id)}
                                    className="w-full p-5 flex items-start gap-4 focus:outline-none text-left"
                                >
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-colors duration-300 ${isExpanded ? 'bg-blue-900 text-white shadow-md' : 'bg-gray-100 text-blue-900 border border-gray-200'}`}>
                                        {zone.icon}
                                    </div>
                                    <div className="flex flex-col justify-center flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="text-[18px] font-bold text-gray-900">
                                                {zone.label}
                                            </h3>
                                            {(() => {
                                                const rate = completionRates[zone.id] || 0;
                                                const totalItems = zone.items.length;
                                                const completedItems = Math.floor(rate * totalItems);

                                                if (rate === 0) {
                                                    return <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-500 border border-gray-200">점검 전</span>;
                                                } else if (rate >= 1) {
                                                    return <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 border border-blue-200">기록 완료</span>;
                                                } else {
                                                    return <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-600 border border-orange-200">진행 중 ({completedItems}/{totalItems})</span>;
                                                }
                                            })()}
                                        </div>
                                        <p className="text-[13px] text-gray-500 leading-snug font-medium pr-2">
                                            {zone.desc}
                                        </p>
                                    </div>
                                    <div className="shrink-0 mt-3 text-gray-400">
                                        <ChevronDown className={`w-6 h-6 transition-transform duration-300 ${isExpanded ? 'rotate-180 text-blue-900' : ''}`} />
                                    </div>
                                </button>

                                <div className={`transition-all duration-500 ease-in-out bg-slate-50 border-t border-gray-100 overflow-hidden ${isExpanded ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
                                    <div className="p-4 space-y-3 bg-white border-t border-gray-100">
                                        <p className="text-xs font-bold text-gray-500 px-2 tracking-wide mb-1">상세 점검 항목</p>
                                        {zone.items.map((item) => (
                                            <button
                                                key={item.id}
                                                onClick={() => handleStartCamera(zone.id, item.id)}
                                                className="w-full bg-white border border-gray-200 p-4 rounded-2xl flex flex-col text-left hover:border-blue-900 hover:shadow-md transition-all active:scale-95 group"
                                            >
                                                <div className="flex justify-between items-center w-full mb-1.5">
                                                    <h4 className="font-bold text-gray-900 text-base group-hover:text-blue-900 transition-colors">{item.title}</h4>
                                                    <div className="bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full group-hover:bg-blue-900 group-hover:text-white transition-colors text-xs font-bold flex items-center gap-1">
                                                        <span>점검하기</span>
                                                        <ChevronLeft className="w-3 h-3 rotate-180" />
                                                    </div>
                                                </div>
                                                <p className="text-[13px] font-medium text-gray-600 mb-2 leading-relaxed">{item.desc}</p>
                                                <div className="bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 mt-1">
                                                    <p className="text-[11px] font-semibold text-gray-500 flex items-start gap-1">
                                                        <span className="shrink-0">💡</span>
                                                        <span>{item.tip}</span>
                                                    </p>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>

            {/* Transition Loading Overlay */}
            {isTransitioning && (
                <div className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center animate-[fadeIn_0.2s_ease-out]">
                    <div className="w-16 h-16 border-4 border-gray-100 border-t-blue-900 rounded-full animate-spin mb-6 shadow-sm" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2 tracking-tight">전문 가이드를 불러오는 중입니다...</h3>
                    <p className="text-sm font-medium text-gray-500">카메라와 정밀 점검 도구를 준비합니다.</p>
                </div>
            )}
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
            `}} />
        </main>
    );
}
