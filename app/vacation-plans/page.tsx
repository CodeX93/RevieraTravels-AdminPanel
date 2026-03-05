"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { VACATION_PLANS } from "@/lib/vacation-plan-data";

export default function VacationPlansPage() {
    const [query, setQuery] = useState("");
    const router = useRouter();

    return (
        <div className="max-w-6xl mx-auto space-y-6 pb-12 pt-4 px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-3xl font-extrabold" style={{ color: "var(--text)" }}>Vacation Plan</h1>
                    <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>Manage all the Vacation Plans</p>
                </div>
                <Link
                    href="/vacation-plans/add"
                    className="bg-[#0f2044] hover:bg-[#0a152e] dark:bg-white dark:hover:bg-gray-100 dark:text-[#0f2044] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm"
                >
                    Add Vacation Plan
                </Link>
            </div>

            {/* Toolbar */}
            <div className="space-y-4">
                <div className="relative">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }} />
                    <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search Vacation Plans"
                        className="input-themed w-full pl-11 pr-4 py-3 rounded-xl text-sm font-medium"
                    />
                </div>

                <div className="flex flex-wrap gap-3">
                    <button className="filter-btn">
                        Status <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />
                    </button>
                    <button className="filter-btn">
                        Type <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />
                    </button>
                    <button className="filter-btn">
                        Destination <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-center">
                        <thead>
                            <tr className="border-b" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
                                {["Plan", "Type", "Destination", "Availability", "Status", "Action"].map((h) => (
                                    <th key={h} className="px-5 py-4 text-[11px] font-bold" style={{ color: "var(--text)" }}>
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {VACATION_PLANS.map((vp) => (
                                <tr
                                    key={vp.id}
                                    onClick={() => router.push(`/vacation-plans/${vp.id}`)}
                                    className="row-hover transition-colors cursor-pointer"
                                    style={{ borderBottom: "1px solid var(--border)" }}
                                >
                                    <td className="px-5 py-4 flex justify-center">
                                        <div className={`w-10 h-10 rounded bg-gradient-to-br ${vp.imageFallback} shadow-sm`} />
                                    </td>
                                    <td className="px-5 py-4 text-xs font-semibold" style={{ color: "var(--text)" }}>{vp.type}</td>
                                    <td className="px-5 py-4 font-medium text-blue-400">{vp.destination}</td>
                                    <td className="px-5 py-4">
                                        <span className="px-3 py-1.5 rounded-xl font-bold text-[11px] bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400">{vp.availability}</span>
                                    </td>
                                    <td className="px-5 py-4">
                                        <span className={`px-3 py-1.5 rounded-xl font-bold text-[11px] ${vp.status === 'Available' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                                            {vp.status}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4">
                                        <button className="text-sm font-semibold" style={{ color: "var(--text)" }}>
                                            Edit
                                        </button>
                                    </td>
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
                <button className="w-8 h-8 rounded flex items-center justify-center transition-colors text-white bg-[#0f2044] hover:bg-[#0a152e] dark:bg-white dark:text-[#0f2044]">
                    <ChevronRight size={16} />
                </button>
            </div>
        </div>
    );
}
