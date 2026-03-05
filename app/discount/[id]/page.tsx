"use client";
import Link from "next/link";
import { ChevronDown, ChevronLeft } from "lucide-react";

export default function DiscountDetailPage() {
    return (
        <div className="max-w-5xl mx-auto pb-12 pt-4 flex flex-col lg:flex-row gap-8 px-4 sm:px-6 lg:px-8">
            <div className="flex-1 space-y-10">
                <div>
                    <div className="flex items-center gap-2 text-xs font-semibold mb-2" style={{ color: "var(--text-sub)" }}>
                        <Link href="/discount" className="hover:text-blue-500 transition-colors">Discounts</Link>
                        <span>/</span>
                        <span style={{ color: "var(--text)" }}>Discount Detail</span>
                    </div>
                    <h1 className="text-3xl font-extrabold mb-1" style={{ color: "var(--text)" }}>Discount Detail</h1>
                    <p className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>View details and performance of a discount</p>
                </div>

                {/* Code Details */}
                <section className="space-y-6">
                    <h2 className="text-xl font-extrabold" style={{ color: "var(--text)" }}>Code Details</h2>
                    <div className="border-t border-b py-4" style={{ borderColor: "var(--border)" }}>
                        <div className="grid grid-cols-2 gap-y-6">
                            <div>
                                <p className="text-xs font-semibold mb-1" style={{ color: "var(--text-muted)" }}>Code</p>
                                <p className="text-sm font-bold" style={{ color: "var(--text)" }}>SUMMER20</p>
                            </div>
                            <div>
                                <p className="text-xs font-semibold mb-1" style={{ color: "var(--text-muted)" }}>Status</p>
                                <p className="text-sm font-bold" style={{ color: "var(--text)" }}>Active</p>
                            </div>

                            <div>
                                <p className="text-xs font-semibold mb-1" style={{ color: "var(--text-muted)" }}>Discount Type</p>
                                <p className="text-sm font-bold" style={{ color: "var(--text)" }}>Percentage</p>
                            </div>
                            <div>
                                <p className="text-xs font-semibold mb-1" style={{ color: "var(--text-muted)" }}>Discount Value</p>
                                <p className="text-sm font-bold" style={{ color: "var(--text)" }}>20%</p>
                            </div>

                            <div>
                                <p className="text-xs font-semibold mb-1" style={{ color: "var(--text-muted)" }}>Minimum Spend</p>
                                <p className="text-sm font-bold" style={{ color: "var(--text)" }}>$50</p>
                            </div>
                            <div>
                                <p className="text-xs font-semibold mb-1" style={{ color: "var(--text-muted)" }}>Maximum Discount</p>
                                <p className="text-sm font-bold" style={{ color: "var(--text)" }}>$200</p>
                            </div>

                            <div>
                                <p className="text-xs font-semibold mb-1" style={{ color: "var(--text-muted)" }}>Usage Limit</p>
                                <p className="text-sm font-bold" style={{ color: "var(--text)" }}>1000</p>
                            </div>
                            <div>
                                <p className="text-xs font-semibold mb-1" style={{ color: "var(--text-muted)" }}>Expiry Date</p>
                                <p className="text-sm font-bold" style={{ color: "var(--text)" }}>2024-09-01</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Performance */}
                <section className="space-y-6">
                    <h2 className="text-xl font-extrabold" style={{ color: "var(--text)" }}>Performance</h2>
                    <div className="border-t border-b py-4" style={{ borderColor: "var(--border)" }}>
                        <div className="grid grid-cols-2 gap-y-6">
                            <div>
                                <p className="text-xs font-semibold mb-1" style={{ color: "var(--text-muted)" }}>Total Redemptions</p>
                                <p className="text-sm font-bold" style={{ color: "var(--text)" }}>500</p>
                            </div>
                            <div>
                                <p className="text-xs font-semibold mb-1" style={{ color: "var(--text-muted)" }}>Revenue Impact</p>
                                <p className="text-sm font-bold" style={{ color: "var(--text)" }}>$10,000</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Linked Promotions */}
                <section className="space-y-6">
                    <h2 className="text-xl font-extrabold" style={{ color: "var(--text)" }}>Linked Promotions</h2>
                    <div className="card overflow-hidden border" style={{ borderColor: "var(--border)" }}>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead>
                                    <tr className="border-b" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
                                        <th className="px-5 py-4 text-xs font-bold" style={{ color: "var(--text)" }}>Promotion Name</th>
                                        <th className="px-5 py-4 text-xs font-bold" style={{ color: "var(--text)" }}>Status</th>
                                        <th className="px-5 py-4 text-xs font-bold" style={{ color: "var(--text)" }}>Start Date</th>
                                        <th className="px-5 py-4 text-xs font-bold" style={{ color: "var(--text)" }}>End Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-b" style={{ borderColor: "var(--border)" }}>
                                        <td className="px-5 py-5 text-sm font-semibold" style={{ color: "var(--text)" }}>Summer Sale</td>
                                        <td className="px-5 py-5">
                                            <span className="px-5 py-1.5 rounded-xl text-xs font-bold bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400">
                                                Active
                                            </span>
                                        </td>
                                        <td className="px-5 py-5 text-sm font-medium" style={{ color: "var(--text-sub)" }}>2024-06-01</td>
                                        <td className="px-5 py-5 text-sm font-medium" style={{ color: "var(--text-sub)" }}>2024-08-31</td>
                                    </tr>
                                    <tr>
                                        <td className="px-5 py-5 text-sm font-semibold" style={{ color: "var(--text)" }}>Winter Getaway</td>
                                        <td className="px-5 py-5">
                                            <span className="px-5 py-1.5 rounded-xl text-xs font-bold bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400">
                                                Inactive
                                            </span>
                                        </td>
                                        <td className="px-5 py-5 text-sm font-medium" style={{ color: "var(--text-sub)" }}>2024-12-01</td>
                                        <td className="px-5 py-5 text-sm font-medium" style={{ color: "var(--text-sub)" }}>2025-02-28</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>
            </div>

            {/* Sidebar Actions */}
            <div className="w-full lg:w-72 space-y-8 flex-shrink-0 lg:pt-20">
                <div className="card p-5 border-none shadow-none dark:border-white/[0.04]">
                    <h3 className="text-xs font-extrabold mb-4" style={{ color: "var(--text)" }}>Actions</h3>
                    <div className="space-y-2.5">
                        <button className="w-full py-2.5 bg-[#0f2044] hover:bg-[#0a152e] dark:bg-white dark:hover:bg-gray-100 dark:text-[#0f2044] text-white font-bold text-xs rounded-lg transition-colors">
                            Confirm Booking
                        </button>
                        <button className="w-full py-2.5 text-xs font-bold rounded-lg transition-colors" style={{ background: "var(--surface2)", color: "var(--text)" }}>
                            Cancel Booking
                        </button>
                        <button className="w-full py-2.5 text-xs font-bold rounded-lg transition-colors" style={{ background: "var(--surface2)", color: "var(--text)" }}>
                            Modify Booking
                        </button>
                    </div>
                </div>

                <div className="card p-5 border-none shadow-none dark:border-white/[0.04] pt-0">
                    <h3 className="text-xs font-extrabold mb-4" style={{ color: "var(--text)" }}>Status</h3>
                    <div className="relative">
                        <select className="input-themed w-full px-4 py-2.5 rounded-lg text-xs font-medium appearance-none cursor-pointer">
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                        <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--text-muted)" }} />
                    </div>
                </div>
            </div>
        </div>
    );
}
