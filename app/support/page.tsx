"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { SUPPORT_MESSAGES } from "@/lib/support-data";

export default function SupportPage() {
    const [query, setQuery] = useState("");
    const router = useRouter();

    return (
        <div className="max-w-6xl mx-auto space-y-6 pb-12 pt-4 px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-extrabold" style={{ color: "var(--text)" }}>Support</h1>
                <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>Manage all Message from customer here</p>
            </div>

            {/* Toolbar */}
            <div className="space-y-4">
                <div className="relative border-blue-400 dark:border-blue-500 border-2 rounded-xl">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-400" />
                    <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search blogs"
                        className="w-full pl-11 pr-4 py-3 rounded-xl text-sm font-medium bg-transparent outline-none"
                        style={{ color: "var(--text)" }}
                    />
                </div>

                <div className="flex flex-wrap gap-3">
                    <button className="filter-btn">
                        Received Date <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />
                    </button>
                    <button className="filter-btn">
                        Status <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />
                    </button>
                    <button className="filter-btn">
                        Subject <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left align-middle">
                        <thead>
                            <tr className="border-b" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
                                {["Name", "Email", "Subject", "Message", "Received", "Status", "Actions"].map((h) => (
                                    <th key={h} className="px-5 py-5 text-[11px] font-bold" style={{ color: "var(--text)" }}>
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {SUPPORT_MESSAGES.map((msg, index) => (
                                <tr
                                    key={msg.id}
                                    className="row-hover transition-colors"
                                    style={{ borderBottom: index !== SUPPORT_MESSAGES.length - 1 ? "1px solid var(--border)" : "none" }}
                                >
                                    <td className="px-5 py-6 text-xs font-semibold w-[12%]" style={{ color: "var(--text)" }}>
                                        {msg.name.split(' ').map((n, i) => <div key={i}>{n}</div>)}
                                    </td>
                                    <td className="px-5 py-6 font-medium text-[11px]" style={{ color: "var(--text-sub)" }}>{msg.email}</td>
                                    <td className="px-5 py-6 font-medium text-xs w-[15%]" style={{ color: "var(--text-sub)" }}>{msg.subject}</td>
                                    <td className="px-5 py-6 font-medium text-xs max-w-xs" style={{ color: "var(--text-muted)" }}>
                                        <p className="line-clamp-3">{msg.message}</p>
                                    </td>
                                    <td className="px-5 py-6 font-medium text-[11px] w-[12%]" style={{ color: "var(--text-sub)" }}>
                                        {msg.received.split(' ').map((n, i) => <div key={i} className="whitespace-nowrap">{n}</div>)}
                                    </td>
                                    <td className="px-5 py-6 w-[12%]">
                                        <span className="px-4 py-1.5 rounded-xl font-bold text-[11px] bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300">
                                            {msg.status}
                                        </span>
                                    </td>
                                    <td className="px-5 py-6 font-bold text-xs" style={{ color: "var(--text)" }}>
                                        <button onClick={() => router.push(`/support/${msg.id}`)}>
                                            {msg.status === "Resolved" ? "View" : "Reply"}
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
                <button className="w-2 h-2 rounded-full" style={{ background: "var(--border)" }} />
                <button className="w-8 h-8 rounded flex items-center justify-center transition-colors text-white bg-[#0f2044] hover:bg-[#0a152e] dark:bg-white dark:text-[#0f2044]">
                    <ChevronRight size={16} />
                </button>
            </div>
        </div>
    );
}
