"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { SUBSCRIBERS } from "@/lib/subscriber-data";

export default function SubscriberPage() {
    const [query, setQuery] = useState("");

    return (
        <div className="max-w-6xl mx-auto space-y-6 pb-12 pt-4 px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-extrabold" style={{ color: "var(--text)" }}>Subscribers</h1>
                <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>Manage all the Subscribers</p>
            </div>

            {/* Toolbar */}
            <div className="space-y-4">
                <div className="relative">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }} />
                    <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search Subscriber"
                        className="input-themed w-full pl-11 pr-4 py-3 rounded-xl text-sm font-medium"
                    />
                </div>

                <div className="flex items-center justify-between">
                    <div className="filter-btn cursor-pointer">
                        Date <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />
                    </div>
                    <Link
                        href="/subscribers/send"
                        className="bg-[#0f2044] hover:bg-[#0a152e] dark:bg-white dark:hover:bg-gray-100 dark:text-[#0f2044] text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm"
                    >
                        Send Newsletter
                    </Link>
                </div>
            </div>

            {/* Table */}
            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead>
                            <tr className="border-2 border-blue-400 dark:border-blue-500" style={{ background: "var(--surface)" }}>
                                <th className="px-5 py-4 text-xs font-bold" style={{ color: "var(--text)" }}>Emails</th>
                                <th className="px-5 py-4 text-xs font-bold" style={{ color: "var(--text)" }}>Subscribe Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {SUBSCRIBERS.map((s, index) => (
                                <tr
                                    key={s.id}
                                    className="row-hover transition-colors"
                                    style={{ borderBottom: index !== SUBSCRIBERS.length - 1 ? "1px solid var(--border)" : "none" }}
                                >
                                    <td className="px-5 py-5 text-sm font-medium" style={{ color: "var(--text-sub)" }}>{s.email}</td>
                                    <td className="px-5 py-5 text-sm font-medium" style={{ color: "var(--text-muted)" }}>{s.subscribeDate}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 pt-4">
                <button
                    className="w-8 h-8 rounded flex items-center justify-center cursor-not-allowed"
                    style={{ background: "var(--surface2)", color: "var(--text-muted)" }}
                >
                    <ChevronLeft size={16} />
                </button>
                <button className="w-2 h-2 rounded-full bg-[#0f2044] dark:bg-white" />
                <button className="w-2 h-2 rounded-full" style={{ background: "var(--border)" }} />
                <button className="w-2 h-2 rounded-full" style={{ background: "var(--border)" }} />
                <button className="w-2 h-2 rounded-full" style={{ background: "var(--border)" }} />
                <button className="w-8 h-8 rounded flex items-center justify-center transition-colors text-white bg-[#0f2044] hover:bg-[#0a152e] dark:bg-white dark:text-[#0f2044]">
                    <ChevronRight size={16} />
                </button>
            </div>
        </div>
    );
}
