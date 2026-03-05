"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { VACATIONS } from "@/lib/vacation-data";

export default function VacationPage() {
    const [query, setQuery] = useState("");
    const router = useRouter();

    return (
        <div className="max-w-6xl mx-auto space-y-6 pb-12 pt-4 px-4 sm:px-6 lg:px-8">
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-3xl font-extrabold" style={{ color: "var(--text)" }}>Vacation</h1>
                    <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>Manage all the Vacations here</p>
                </div>
                <Link
                    href="/vacation/add"
                    className="bg-[#0f2044] hover:bg-[#0a152e] dark:bg-white dark:hover:bg-gray-100 dark:text-[#0f2044] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm"
                >
                    Add Vacation
                </Link>
            </div>

            <div className="space-y-4">
                <div className="relative border-blue-400 dark:border-blue-500 border-2 rounded-xl">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-400" />
                    <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search blogs" // Keeping placeholder as per screenshot
                        className="w-full pl-11 pr-4 py-3 rounded-xl text-sm font-medium bg-transparent outline-none"
                        style={{ color: "var(--text)" }}
                    />
                </div>

                <div className="flex flex-wrap gap-3">
                    <button className="filter-btn">
                        Author <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />
                    </button>
                    <button className="filter-btn">
                        Status <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />
                    </button>
                    <button className="filter-btn">
                        Category <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />
                    </button>
                </div>
            </div>

            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left align-middle">
                        <thead>
                            <tr className="border-b" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
                                {["Thumbnail", "Title", "Location", "Destination", "Status", "Total Spots", "Action"].map((h) => (
                                    <th key={h} className="px-5 py-5 text-[11px] font-bold" style={{ color: "var(--text)" }}>
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {VACATIONS.map((v, index) => (
                                <tr
                                    key={v.id}
                                    className="row-hover transition-colors cursor-pointer"
                                    onClick={() => router.push(`/vacation/${v.id}`)}
                                    style={{ borderBottom: index !== VACATIONS.length - 1 ? "1px solid var(--border)" : "none" }}
                                >
                                    <td className="px-5 py-4 w-[12%]">
                                        <div className={`w-12 h-10 rounded bg-gradient-to-br ${v.thumbnailFallback} shadow-sm`} />
                                    </td>
                                    <td className="px-5 py-4 text-xs font-semibold max-w-[140px]" style={{ color: "var(--text)" }}>
                                        {v.title.split(' ').map((n, i) => <div key={i}>{n}</div>)}
                                    </td>
                                    <td className="px-5 py-4 font-medium text-[11px] w-[15%]" style={{ color: "var(--text-sub)" }}>{v.type}</td>
                                    <td className="px-5 py-4 font-bold text-xs w-[15%]" style={{ color: "var(--text)" }}>{v.destination}</td>
                                    <td className="px-5 py-4 w-[12%]">
                                        <span className={`px-4 py-1.5 rounded-xl font-bold text-[11px] ${v.status === 'Available' ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400' : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'}`}>
                                            {v.status}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4 font-medium text-[11px] w-[12%]" style={{ color: "var(--text-muted)" }}>{v.totalSpots}</td>
                                    <td className="px-5 py-4 font-bold text-xs" style={{ color: "var(--text)" }}>
                                        <button>Edit</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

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
