"use client";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function SendNewsletterPage() {
    return (
        <div className="max-w-4xl mx-auto pb-12 pt-4 px-4 sm:px-6 lg:px-8">

            <Link
                href="/subscribers"
                className="flex items-center gap-2 text-sm font-bold hover:opacity-80 transition-opacity mb-4"
                style={{ color: "var(--text)" }}
            >
                <ChevronLeft size={18} />
                Back
            </Link>

            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-extrabold" style={{ color: "var(--text)" }}>Send Newsletter</h1>
                <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>Send message to all your subscribers</p>
            </div>

            {/* Form */}
            <form className="space-y-6">
                <div>
                    <label className="block text-xs font-bold mb-2" style={{ color: "var(--text)" }}>Subject</label>
                    <input
                        type="text"
                        placeholder="Enter Subject For Email"
                        className="input-themed w-full px-4 py-3 rounded-lg text-sm shadow-sm font-semibold"
                    />
                </div>

                <div>
                    <label className="block text-xs font-bold mb-2" style={{ color: "var(--text)" }}>Message</label>
                    <div className="relative">
                        <textarea
                            rows={8}
                            placeholder="Write a Message..."
                            className="input-themed w-full px-4 py-3 rounded-lg text-sm shadow-sm resize-none font-medium"
                        />
                    </div>
                </div>

                {/* Actions */}
                <div className="pt-6 flex justify-end">
                    <button
                        type="submit"
                        className="bg-[#0f2044] hover:bg-[#0a152e] dark:bg-white dark:hover:bg-gray-100 dark:text-[#0f2044] text-white px-8 py-2.5 rounded-lg text-xs font-bold transition-colors shadow-sm"
                    >
                        Send Newsletter
                    </button>
                </div>

            </form>
        </div>
    );
}
