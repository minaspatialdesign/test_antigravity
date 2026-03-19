"use client";

import { useRouter } from "next/navigation";
import { CheckCircle } from "lucide-react";

export default function CompletePage() {
    const router = useRouter();

    return (
        <main className="min-h-screen bg-blue-900 flex flex-col items-center justify-center p-6 font-sans">
            <div className="flex flex-col items-center justify-center space-y-8 max-w-sm text-center">

                {/* Success Icon */}
                <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-14 h-14 text-orange-500 animate-[bounce_1s_ease-in-out]" />
                </div>

                {/* Text area */}
                <div className="space-y-3">
                    <h1 className="text-3xl font-extrabold text-white tracking-tight">수고하셨습니다!</h1>
                    <p className="text-gray-300 font-medium leading-relaxed">
                        모든 구역 점검 사진 촬영이 완료되었습니다.<br />
                        기록된 데이터는 안전하게 보관됩니다.
                    </p>
                </div>

                {/* Home Button */}
                <button
                    onClick={() => router.push("/")}
                    className="w-full mt-10 bg-white hover:bg-gray-100 text-blue-900 py-4 px-6 rounded-2xl shadow-xl flex items-center justify-center font-bold text-lg transition-transform active:scale-95 focus:outline-none"
                >
                    처음으로 돌아가기
                </button>

            </div>
        </main>
    );
}
