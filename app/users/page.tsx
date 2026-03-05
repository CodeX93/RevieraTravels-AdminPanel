"use client";
import { useState } from "react";
import { Search, ChevronDown, ChevronLeft, ChevronRight, UserCircle } from "lucide-react";

const USERS = [
    { id: 1, name: "Alice Smith", email: "alice@example.com", role: "Admin", status: "Active" },
    { id: 2, name: "Bob Johnson", email: "bob@example.com", role: "Manager", status: "Active" },
    { id: 3, name: "Charlie Davis", email: "charlie@example.com", role: "User", status: "Inactive" },
];

export default function UsersPage() {
    const [query, setQuery] = useState("");

    return (
        <div className="max-w-6xl mx-auto space-y-6 pb-12 pt-4 px-4 sm:px-6 lg:px-8">
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-3xl font-extrabold" style={{ color: "var(--text)" }}>Users</h1>
                    <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>Manage system users and roles</p>
                </div>
                <button
                    className="bg-[#0f2044] hover:bg-[#0a152e] dark:bg-white dark:hover:bg-gray-100 dark:text-[#0f2044] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm"
                >
                    Add User
                </button>
            </div>

            <div className="space-y-4">
                <div className="relative">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }} />
                    <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search users..."
                        className="input-themed w-full pl-11 pr-4 py-3 rounded-xl text-sm font-medium"
                    />
                </div>
                <div className="flex gap-3">
                    <button className="filter-btn">
                        Role <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />
                    </button>
                    <button className="filter-btn">
                        Status <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />
                    </button>
                </div>
            </div>

            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-center">
                        <thead>
                            <tr className="border-b" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
                                {["User", "Email", "Role", "Status", "Action"].map((h) => (
                                    <th key={h} className="px-5 py-4 text-xs font-bold text-left ml-4" style={{ color: "var(--text)" }}>
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {USERS.map((u) => (
                                <tr key={u.id} className="row-hover transition-colors" style={{ borderBottom: "1px solid var(--border)" }}>
                                    <td className="px-5 py-4 flex items-center gap-3 text-left">
                                        <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-500 flex items-center justify-center">
                                            <UserCircle size={18} />
                                        </div>
                                        <span className="font-semibold text-sm" style={{ color: "var(--text)" }}>{u.name}</span>
                                    </td>
                                    <td className="px-5 py-4 text-left font-medium" style={{ color: "var(--text-sub)" }}>{u.email}</td>
                                    <td className="px-5 py-4 text-left font-bold" style={{ color: "var(--text)" }}>{u.role}</td>
                                    <td className="px-5 py-4 text-left">
                                        <span className={`px-4 py-1.5 rounded-md text-[11px] font-bold ${u.status === 'Active' ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400' : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'}`}>
                                            {u.status}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4 text-left text-sm font-bold text-blue-500 cursor-pointer">Edit</td>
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
