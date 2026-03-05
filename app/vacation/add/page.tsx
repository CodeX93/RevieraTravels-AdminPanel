"use client";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export default function AddVacationPage() {
    return (
        <div className="max-w-5xl mx-auto pb-12 pt-4 flex flex-col lg:flex-row gap-8 px-4 sm:px-6 lg:px-8">

            {/* ── Left Column (Form) ── */}
            <div className="flex-1 space-y-8">
                <div>
                    <div className="flex items-center gap-2 text-xs font-semibold mb-2" style={{ color: "var(--text-sub)" }}>
                        <Link href="/vacation" className="hover:text-blue-500 transition-colors">Vacation</Link>
                        <span>/</span>
                        <span style={{ color: "var(--text)" }}>Add Vacation</span>
                    </div>
                    <h1 className="text-2xl font-extrabold" style={{ color: "var(--text)" }}>Add New Vacation</h1>
                </div>

                <form className="space-y-6">
                    <div>
                        <label className="block text-xs font-bold mb-2" style={{ color: "var(--text)" }}>Title</label>
                        <input
                            type="text"
                            placeholder="Enter vacation title"
                            className="input-themed w-full px-4 py-3 rounded-lg text-sm shadow-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold mb-2" style={{ color: "var(--text)" }}>Description</label>
                        <div className="relative">
                            <textarea
                                rows={6}
                                placeholder="Write a brief description..."
                                className="input-themed w-full px-4 py-3 rounded-lg text-sm shadow-sm resize-none"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold mb-2" style={{ color: "var(--text)" }}>Location</label>
                        <div className="relative">
                            <select className="input-themed w-full px-4 py-3 rounded-lg text-sm shadow-sm appearance-none cursor-pointer text-blue-400">
                                <option value="" disabled selected hidden>Select</option>
                                <option value="maldives">Maldives</option>
                                <option value="paris">Paris</option>
                                <option value="aspen">Aspen</option>
                            </select>
                            <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--text-muted)" }} />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold mb-2" style={{ color: "var(--text)" }}>Duration</label>
                            <input
                                type="text"
                                placeholder="Enter duration"
                                className="input-themed w-full px-4 py-3 rounded-lg text-sm shadow-sm text-blue-400"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold mb-2" style={{ color: "var(--text)" }}>Total Spots</label>
                            <input
                                type="text"
                                placeholder="Enter slots"
                                className="input-themed w-full px-4 py-3 rounded-lg text-sm shadow-sm text-blue-400"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold mb-2" style={{ color: "var(--text)" }}>Tags / Category</label>
                        <input
                            type="text"
                            placeholder="Enter tags (comma separated)"
                            className="input-themed w-full px-4 py-3 rounded-lg text-sm shadow-sm text-blue-400"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold mb-2" style={{ color: "var(--text)" }}>Featured Image</label>
                        <div
                            className="border-2 border-dashed rounded-xl py-12 flex flex-col items-center justify-center text-center cursor-pointer transition-colors"
                            style={{ borderColor: "var(--border)", background: "var(--surface)" }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface2)")}
                            onMouseLeave={(e) => (e.currentTarget.style.background = "var(--surface)")}
                        >
                            <p className="text-sm font-bold mb-1" style={{ color: "var(--text)" }}>Drag and drop images here</p>
                            <p className="text-xs" style={{ color: "var(--text-muted)" }}>or click to browse</p>
                        </div>
                    </div>

                    <div className="flex items-center justify-between pb-6 pt-4">
                        <div>
                            <p className="text-xs font-bold" style={{ color: "var(--text)" }}>Featured</p>
                            <p className="text-[10px] text-indigo-500 font-medium pt-1">Enable to feature this vacation on the homepage</p>
                        </div>
                        <button
                            type="button"
                            className="relative w-10 h-5 rounded-full flex-shrink-0 focus:outline-none bg-[#0f2044] transition-colors"
                        >
                            <span className="absolute top-[1px] right-[1px] w-4 h-4 rounded-full bg-white shadow-sm" />
                        </button>
                    </div>

                </form>
            </div>

            {/* ── Right Column (Sidebar Actions) ── */}
            <div className="w-full lg:w-72 space-y-8 flex-shrink-0 lg:pt-20">

                <div className="card p-5 border-none shadow-none dark:border-white/[0.04]">
                    <h3 className="text-xs font-extrabold mb-4" style={{ color: "var(--text)" }}>Actions</h3>
                    <div className="space-y-2.5">
                        <button className="w-full py-2.5 bg-[#0f2044] hover:bg-[#0a152e] dark:bg-white dark:hover:bg-gray-100 dark:text-[#0f2044] text-white text-xs font-bold rounded-lg transition-colors">
                            Save & Publish
                        </button>
                        <Link href="/vacation" className="w-full py-2.5 block text-center text-xs font-bold rounded-lg transition-colors" style={{ background: "var(--surface2)", color: "var(--text)" }}>
                            Discard
                        </Link>
                    </div>
                </div>

                <div className="card p-5 border-none shadow-none dark:border-white/[0.04] pt-0">
                    <h3 className="text-xs font-extrabold mb-4" style={{ color: "var(--text)" }}>Status</h3>
                    <div className="relative">
                        <select className="input-themed w-full px-4 py-2.5 rounded-lg text-xs font-medium appearance-none cursor-pointer">
                            <option value="draft">Draft</option>
                            <option value="published">Published</option>
                        </select>
                        <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--text-muted)" }} />
                    </div>
                </div>

            </div>
        </div>
    );
}
