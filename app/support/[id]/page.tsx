"use client";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function SupportMessageDetailPage() {
    return (
        <div className="max-w-4xl mx-auto pb-12 pt-8 px-4 sm:px-6 lg:px-8">

            <Link
                href="/support"
                className="flex items-center gap-2 text-sm font-bold hover:opacity-80 transition-opacity mb-4"
                style={{ color: "var(--text)" }}
            >
                <ChevronLeft size={18} />
                Back
            </Link>

            <h1 className="text-3xl font-extrabold mb-6" style={{ color: "var(--text)" }}>Message Details</h1>

            <div className="space-y-6">

                {/* Sender Info */}
                <div>
                    <h2 className="text-[15px] font-extrabold mb-1" style={{ color: "var(--text)" }}>Sophia Clark</h2>
                    <p className="text-[13px] font-medium text-blue-400 mb-2 hover:underline cursor-pointer">
                        sophia.clark@email.com
                    </p>
                    <p className="text-[13px] font-semibold" style={{ color: "var(--text-muted)" }}>
                        Received: 2024-07-26 10:00 AM
                    </p>
                </div>

                {/* Subject */}
                <div>
                    <h3 className="text-[15px] font-extrabold mb-2" style={{ color: "var(--text)" }}>Subject</h3>
                    <p className="text-[13px] font-medium" style={{ color: "var(--text-sub)" }}>
                        Inquiry about family vacation
                    </p>
                </div>

                {/* Message */}
                <div>
                    <h3 className="text-[15px] font-extrabold mb-2" style={{ color: "var(--text)" }}>Message</h3>
                    <p className="text-[13px] font-medium mb-3" style={{ color: "var(--text-sub)" }}>
                        I'm interested in a family vacation package to the coast. Could you provide more details?
                    </p>

                    <form className="mt-4">
                        <textarea
                            rows={8}
                            className="input-themed w-full rounded-lg shadow-sm border p-4 resize-none mb-4"
                        />
                        <div className="flex justify-end">
                            <button
                                type="button"
                                className="bg-[#0f2044] hover:bg-[#0a152e] dark:bg-white dark:hover:bg-gray-100 dark:text-[#0f2044] text-white px-6 py-2.5 rounded-lg text-xs font-bold transition-colors shadow-sm"
                            >
                                Send Reply
                            </button>
                        </div>
                    </form>
                </div>

            </div>

        </div>
    );
}
