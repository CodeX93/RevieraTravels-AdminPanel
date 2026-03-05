"use client";
import { useState } from "react";
import { Search, ChevronDown, ChevronLeft, ChevronRight, Eye } from "lucide-react";

export default function BookingsPage() {
    const [query, setQuery] = useState("");

    const bookings = [
        { id: "BKG-1001", customer: "John Doe", date: "2024-08-15", package: "Paris City Trip", amount: "$1,800", status: "Confirmed" },
        { id: "BKG-1002", customer: "Jane Smith", date: "2024-08-20", package: "Maldives Retreat", amount: "$2,500", status: "Pending" },
        { id: "BKG-1003", customer: "Alice Johnson", date: "2024-09-05", package: "Aspen Skiing", amount: "$3,000", status: "Cancelled" },
    ];

    return (
        <div className="max-w-6xl mx-auto space-y-6 pb-12 pt-4 px-4 sm:px-6 lg:px-8">
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-3xl font-extrabold" style={{ color: "var(--text)" }}>Bookings</h1>
                    <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>Manage customer bookings</p>
                </div>
            </div>

            <div className="space-y-4">
                <div className="relative">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }} />
                    <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search bookings..."
                        className="input-themed w-full pl-11 pr-4 py-3 rounded-xl text-sm font-medium"
                    />
                </div>
                <div className="flex gap-3">
                    <button className="filter-btn">
                        Status <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />
                    </button>
                    <button className="filter-btn">
                        Date <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />
                    </button>
                </div>
            </div>

            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-center">
                        <thead>
                            <tr className="border-b" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
                                {["Booking ID", "Customer", "Date", "Package", "Amount", "Status", "Action"].map((h) => (
                                    <th key={h} className="px-5 py-4 text-xs font-bold text-left" style={{ color: "var(--text)" }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map((b) => (
                                <tr key={b.id} className="row-hover transition-colors" style={{ borderBottom: "1px solid var(--border)" }}>
                                    <td className="px-5 py-5 font-bold text-left" style={{ color: "var(--text)" }}>{b.id}</td>
                                    <td className="px-5 py-5 font-semibold text-left" style={{ color: "var(--text-sub)" }}>{b.customer}</td>
                                    <td className="px-5 py-5 font-semibold text-left" style={{ color: "var(--text-muted)" }}>{b.date}</td>
                                    <td className="px-5 py-5 font-semibold text-left" style={{ color: "var(--text-sub)" }}>{b.package}</td>
                                    <td className="px-5 py-5 font-bold text-left">{b.amount}</td>
                                    <td className="px-5 py-5 text-left">
                                        <span className={`px-3 py-1.5 rounded-md text-[11px] font-bold ${b.status === 'Confirmed' ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400' :
                                            b.status === 'Pending' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400' :
                                                'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400'
                                            }`}>
                                            {b.status}
                                        </span>
                                    </td>
                                    <td className="px-5 py-5 text-left text-blue-500 cursor-pointer flex justify-center">
                                        <Eye size={18} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="flex items-center justify-center gap-2 pt-4">
                <button className="w-8 h-8 rounded flex items-center justify-center cursor-not-allowed" style={{ background: "var(--surface2)", color: "var(--text-muted)" }}><ChevronLeft size={16} /></button>
                <button className="w-2 h-2 rounded-full bg-[#0f2044] dark:bg-white" />
                <button className="w-8 h-8 rounded flex items-center justify-center transition-colors text-white bg-[#0f2044] hover:bg-[#0a152e] dark:bg-white dark:text-[#0f2044]"><ChevronRight size={16} /></button>
            </div>
        </div>
    );
}
