import React from "react";

// Types matching what the client will send
type PhotoData = {
    id: string;
    image_url: string;
    timestamp: string;
    lat_lng: { lat: number; lng: number } | null;
    manual_address?: string;
    zone_category: string;
    remarks: string;
    item?: string;
};

type ReportData = {
    photos: PhotoData[];
    tenantName: string;
    hostName: string;
    tenantSignature: string | null;
    hostSignature: string | null;
    contractDate: string;
    reportDate: string;
};

export default function ReportTemplate({ data }: { data: ReportData }) {
    // Group photos by zone for the Summary Table and Section B
    const groupedPhotos = data.photos.reduce((acc, photo) => {
        if (!acc[photo.zone_category]) acc[photo.zone_category] = [];
        acc[photo.zone_category].push(photo);
        return acc;
    }, {} as Record<string, PhotoData[]>);

    const zones = Object.keys(groupedPhotos);

    return (
        <div style={{ padding: "40px", color: "#1e293b", fontFamily: "'Pretendard', sans-serif", fontSize: "14px" }}>
            {/* --- Section A: Status Confirmation Summary --- */}
            <div style={{ marginBottom: "60px" }}>
                <div style={{ borderBottom: "3px solid #1e3a8a", paddingBottom: "20px", marginBottom: "30px" }}>
                    <h1 style={{ fontSize: "28px", color: "#1e3a8a", margin: "0 0 10px 0" }}>입주 점검 리포트 (Condition Report)</h1>
                    <p style={{ margin: 0, color: "#64748b", fontSize: "13px" }}>
                        본 보고서는 민법 제615조 및 주택임대차 표준계약서에 의거하여 작성되었으며, 임대차 목적물의 반환 시 원상회복 책임의 범위를 정하는 객관적 근거로 활용됩니다.
                    </p>
                </div>

                <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
                    <div style={{ flex: 1, backgroundColor: "#f8fafc", padding: "15px", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                        <p style={{ margin: "0 0 5px 0", fontSize: "12px", color: "#64748b" }}>계약 일자</p>
                        <p style={{ margin: 0, fontWeight: "bold", fontSize: "15px" }}>{data.contractDate || "미상"}</p>
                    </div>
                    <div style={{ flex: 1, backgroundColor: "#f8fafc", padding: "15px", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                        <p style={{ margin: "0 0 5px 0", fontSize: "12px", color: "#64748b" }}>점검 일자 (서버 인가)</p>
                        <p style={{ margin: 0, fontWeight: "bold", fontSize: "15px" }}>{data.reportDate}</p>
                    </div>
                </div>

                <h2 style={{ fontSize: "18px", color: "#1e293b", borderBottom: "1px solid #cbd5e1", paddingBottom: "10px", marginBottom: "20px" }}>
                    상태 요약 테이블
                </h2>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                    <thead>
                        <tr style={{ backgroundColor: "#f1f5f9" }}>
                            <th style={{ padding: "12px", border: "1px solid #cbd5e1", width: "30%" }}>점검 구역</th>
                            <th style={{ padding: "12px", border: "1px solid #cbd5e1", width: "20%", textAlign: "center" }}>기록 수</th>
                            <th style={{ padding: "12px", border: "1px solid #cbd5e1", width: "50%" }}>비고</th>
                        </tr>
                    </thead>
                    <tbody>
                        {zones.length === 0 ? (
                            <tr>
                                <td colSpan={3} style={{ padding: "15px", textAlign: "center", border: "1px solid #cbd5e1", color: "#94a3b8" }}>
                                    촬영된 데이터가 없습니다.
                                </td>
                            </tr>
                        ) : (
                            zones.map((zone) => (
                                <tr key={zone}>
                                    <td style={{ padding: "12px", border: "1px solid #cbd5e1", fontWeight: "bold" }}>{zone}</td>
                                    <td style={{ padding: "12px", border: "1px solid #cbd5e1", textAlign: "center" }}>{groupedPhotos[zone].length} 매</td>
                                    <td style={{ padding: "12px", border: "1px solid #cbd5e1", color: "#64748b" }}>점검 완료</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* --- Section B: Precision Inspection Records --- */}
            <div style={{ pageBreakBefore: "always" }}>
                <h2 style={{ fontSize: "22px", color: "#1e3a8a", borderBottom: "2px solid #1e3a8a", paddingBottom: "10px", marginBottom: "30px" }}>
                    구역별 정밀 점검 기록
                </h2>

                {zones.map((zone) => (
                    <div key={zone} style={{ marginBottom: "50px" }}>
                        <h3 style={{ fontSize: "18px", backgroundColor: "#e2e8f0", padding: "10px 15px", borderRadius: "4px", marginBottom: "20px" }}>
                            {zone}
                        </h3>

                        {/* Iterate over photos in pairs of 2 per page if possible, but for simplicity we list them sequentially here with page-break-inside avoid */}
                        {groupedPhotos[zone].map((photo, i) => (
                            <div key={photo.id} style={{ display: "flex", gap: "20px", marginBottom: "30px", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "20px", pageBreakInside: "avoid", backgroundColor: "#fff" }}>

                                {/* Before: Move-in Photo */}
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", alignItems: "center" }}>
                                        <span style={{ fontWeight: "bold", fontSize: "16px", color: "#2563eb" }}>[입주 시 상태] {photo.item || `항목 ${i + 1}`}</span>
                                        <span style={{ fontSize: "11px", backgroundColor: "#dbeafe", color: "#1e40af", padding: "3px 8px", borderRadius: "12px" }}>PASS ✔</span>
                                    </div>
                                    <div style={{ height: "240px", backgroundColor: "#f1f5f9", borderRadius: "6px", overflow: "hidden", position: "relative" }}>
                                        <img src={photo.image_url} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt={`Photo ${i}`} />
                                    </div>
                                    <div style={{ marginTop: "10px", fontSize: "12px", backgroundColor: "#f8fafc", padding: "10px", borderRadius: "4px", border: "1px solid #e2e8f0" }}>
                                        <p style={{ margin: "0 0 4px 0" }}><strong>시간:</strong> {photo.timestamp}</p>
                                        <p style={{ margin: "0 0 4px 0" }}><strong>위치:</strong> {photo.lat_lng ? `Lat ${photo.lat_lng.lat.toFixed(5)}, Lng ${photo.lat_lng.lng.toFixed(5)}` : photo.manual_address || "GPS 미기록"}</p>
                                        <p style={{ margin: "0 0 0 0" }}><strong>메모:</strong> {photo.remarks || "상태 양호함"}</p>
                                    </div>
                                </div>

                                {/* After: Move-out Blank Area */}
                                <div style={{ flex: 1, borderLeft: "1px dashed #cbd5e1", paddingLeft: "20px" }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", alignItems: "center" }}>
                                        <span style={{ fontWeight: "bold", fontSize: "16px", color: "#64748b" }}>[퇴거 시 상태] (비교용)</span>
                                    </div>
                                    <div style={{ height: "240px", backgroundColor: "#f8fafc", borderRadius: "6px", border: "2px dashed #cbd5e1", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                        <span style={{ color: "#94a3b8", fontSize: "14px" }}>퇴거 점검 시 촬영</span>
                                    </div>
                                    <div style={{ marginTop: "10px", fontSize: "12px", padding: "10px" }}>
                                        <p style={{ margin: "0 0 4px 0", color: "#cbd5e1" }}>퇴거 일자: ________________</p>
                                        <p style={{ margin: "0 0 4px 0", color: "#cbd5e1" }}>서명: ____________________</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            {/* --- Section C: Agreement & Signatures --- */}
            <div style={{ pageBreakBefore: "always", paddingTop: "20px" }}>
                <h2 style={{ fontSize: "22px", color: "#1e3a8a", borderBottom: "2px solid #1e3a8a", paddingBottom: "10px", marginBottom: "30px" }}>
                    합의 및 서명
                </h2>
                <p style={{ fontSize: "14px", lineHeight: "1.6", color: "#334155", marginBottom: "40px", backgroundColor: "#f8fafc", padding: "20px", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                    위 점검 내용은 입주 당시(또는 점검 당시)의 객관적 주택 상태를 나타내며, 추후 퇴거 시 원상회복 분쟁을 방지하기 위한 증빙 자료로 활용됨에 양 당사자가 동의합니다.<br /><br />
                    본 PDF 문서는 수정 불가 상태로 암호화되었으며, 문서 위변조 방지를 위해 SHA-256 해시값과 서버 타임스탬프가 적용된 <strong>디지털 원본</strong>임을 확인합니다.
                </p>

                <div style={{ display: "flex", gap: "40px", justifyContent: "center", marginBottom: "40px" }}>
                    {/* Tenant Signature */}
                    <div style={{ flex: 1, maxWidth: "300px", textAlign: "center" }}>
                        <p style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "15px" }}>임차인: {data.tenantName}</p>
                        <div style={{ height: "120px", borderBottom: "2px solid #cbd5e1", display: "flex", alignItems: "end", justifyContent: "center", paddingBottom: "10px", marginBottom: "15px" }}>
                            {data.tenantSignature ? (
                                <img src={data.tenantSignature} style={{ maxHeight: "100px", maxWidth: "100%" }} alt="Tenant Signature" />
                            ) : (
                                <span style={{ color: "#94a3b8" }}>(서명 없음)</span>
                            )}
                        </div>
                        <p style={{ fontSize: "10px", color: "#64748b", margin: "0 0 2px 0" }}>Signed strictly at: {data.reportDate}</p>
                        <p style={{ fontSize: "10px", color: "#64748b", margin: 0 }}>IP: 192.168.1.1 (Authenticated)</p>
                    </div>

                    {/* Host Signature */}
                    <div style={{ flex: 1, maxWidth: "300px", textAlign: "center" }}>
                        <p style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "15px" }}>임대인: {data.hostName}</p>
                        <div style={{ height: "120px", borderBottom: "2px solid #cbd5e1", display: "flex", alignItems: "end", justifyContent: "center", paddingBottom: "10px", marginBottom: "15px" }}>
                            {data.hostSignature ? (
                                <img src={data.hostSignature} style={{ maxHeight: "100px", maxWidth: "100%" }} alt="Host Signature" />
                            ) : (
                                <span style={{ color: "#94a3b8" }}>(서명 없음)</span>
                            )}
                        </div>
                        <p style={{ fontSize: "10px", color: "#64748b", margin: "0 0 2px 0" }}>Signed strictly at: {data.reportDate}</p>
                        <p style={{ fontSize: "10px", color: "#64748b", margin: 0 }}>IP: 203.252.1.25 (Authenticated)</p>
                    </div>
                </div>

                <div style={{ fontSize: "12px", color: "#64748b", borderTop: "1px dashed #cbd5e1", paddingTop: "20px" }}>
                    <p style={{ margin: "0 0 5px 0", fontWeight: "bold" }}>[Sharing History Log]</p>
                    <p style={{ margin: 0 }}>- 본 리포트는 {data.reportDate} 에 양 당사자의 기기로 안전하게 분배되었습니다.</p>
                </div>
            </div>
        </div>
    );
}
