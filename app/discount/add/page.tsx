"use client";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export default function AddDiscountPage() {
    return (
        <div className="max-w-4xl mx-auto pb-12 pt-4 px-4 sm:px-6 lg:px-8">

            {/* Header */}
            <div className="flex items-start justify-between mb-8">
                <div>
                    <div className="flex items-center gap-2 text-xs font-semibold mb-2" style={{ color: "var(--text-sub)" }}>
                        <Link href="/discount" className="hover:text-blue-500 transition-colors">Discounts</Link>
                        <span>/</span>
                        <span style={{ color: "var(--text)" }}>Add Discount</span>
                    </div>
                    <h1 className="text-2xl font-extrabold" style={{ color: "var(--text)" }}>Add New Discount</h1>
                </div>
                <button className="bg-[#0f2044] hover:bg-[#0a152e] dark:bg-white dark:hover:bg-gray-100 dark:text-[#0f2044] text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm">
                    Preview
                </button>
            </div>

            {/* Form */}
            <form className="space-y-6">

                <div className="space-y-6">
                    <div>
                        <label className="block text-xs font-bold mb-2" style={{ color: "var(--text)" }}>Discount Code</label>
                        <input
                            type="text"
                            placeholder="Enter vacation title"
                            className="input-themed w-full px-4 py-3 rounded-lg text-sm shadow-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold mb-2" style={{ color: "var(--text)" }}>Discount Value</label>
                        <div className="relative">
                            <select className="input-themed w-full px-4 py-3 rounded-lg text-sm shadow-sm appearance-none cursor-pointer text-blue-400">
                                <option value="" disabled selected hidden>Select</option>
                                <option value="10">10</option>
                                <option value="20">20</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold mb-2" style={{ color: "var(--text)" }}>Discount Type</label>
                        <div className="relative">
                            <select className="input-themed w-full px-4 py-3 rounded-lg text-sm shadow-sm appearance-none cursor-pointer text-blue-400">
                                <option value="" disabled selected hidden>Select</option>
                                <option value="percentage">Percentage</option>
                                <option value="fixed">Fixed</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold mb-2" style={{ color: "var(--text)" }}>Applicability</label>
                        <div className="relative">
                            <select className="input-themed w-full px-4 py-3 rounded-lg text-sm shadow-sm appearance-none cursor-pointer text-blue-400">
                                <option value="" disabled selected hidden>Select</option>
                                <option value="all">All Vacations</option>
                                <option value="specific">Specific Vacations</option>
                            </select>
                            <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--text-muted)" }} />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold mb-2" style={{ color: "var(--text)" }}>Usage Limit</label>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Enter duration"
                                className="input-themed w-full px-4 py-3 rounded-lg text-sm shadow-sm text-blue-400"
                            />
                            <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--text-muted)" }} />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold mb-2" style={{ color: "var(--text)" }}>Price Limit</label>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Enter price limit"
                                className="input-themed w-full px-4 py-3 rounded-lg text-sm shadow-sm text-blue-400"
                            />
                            <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--text-muted)" }} />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold mb-2" style={{ color: "var(--text)" }}>Start Date</label>
                            <input
                                type="text"
                                placeholder="Select date range"
                                className="input-themed w-full px-4 py-3 rounded-lg text-sm shadow-sm text-blue-400"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold mb-2" style={{ color: "var(--text)" }}>End Date</label>
                            <input
                                type="text"
                                placeholder="Enter slots"
                                className="input-themed w-full px-4 py-3 rounded-lg text-sm shadow-sm text-blue-400"
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between py-6 border-b" style={{ borderColor: "var(--border)" }}>
                        <div>
                            <p className="text-xs font-bold" style={{ color: "var(--text)" }}>Featured</p>
                            <p className="text-[10px] text-indigo-500 font-medium pt-1">Enable to feature this vacation on the homepage</p>
                        </div>
                        <button
                            type="button"
                            className="relative w-10 h-5 rounded-full flex-shrink-0 bg-[#0f2044] transition-colors"
                        >
                            <span className="absolute top-[1px] right-[1px] w-4 h-4 rounded-full bg-white shadow-sm" />
                        </button>
                    </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4">
                    <Link
                        href="/discount"
                        className="px-6 py-2.5 font-bold text-xs rounded-lg transition-colors"
                        style={{ background: "var(--surface2)", color: "var(--text)" }}
                    >
                        Cancel
                    </Link>
                    <button
                        type="submit"
                        className="px-6 py-2.5 bg-[#0f2044] hover:bg-[#0a152e] dark:bg-white dark:hover:bg-gray-100 dark:text-[#0f2044] text-white font-bold text-xs rounded-lg transition-colors shadow-sm"
                    >
                        Save & Publish
                    </button>
                </div>
            </form>
        </div>
    );
}
