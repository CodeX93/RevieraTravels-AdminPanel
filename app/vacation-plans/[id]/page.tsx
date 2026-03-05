"use client";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function VacationPlanDetailPage() {
    return (
        <div className="max-w-5xl mx-auto pb-24 pt-8 px-4 sm:px-6 lg:px-8">
            {/* ── Top Navigation ── */}
            <div className="flex items-center justify-between mb-6">
                <Link
                    href="/vacation-plans"
                    className="flex items-center gap-2 text-sm font-bold hover:opacity-80 transition-opacity"
                    style={{ color: "var(--text)" }}
                >
                    <ChevronLeft size={18} />
                    Back
                </Link>
                <Link
                    href="/vacation-plans/add"
                    className="bg-[#0f2044] dark:bg-white dark:text-[#0f2044] hover:bg-[#0a152e] text-white px-6 py-2 rounded-md text-sm font-bold transition-colors shadow-sm"
                >
                    Edit
                </Link>
            </div>

            {/* ── Hero Frame ── */}
            <div className="relative w-full h-[200px] sm:h-[280px] rounded-sm overflow-hidden mb-8 shadow-sm">
                <img
                    src="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=2620"
                    alt="Paris Vacation Plan"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                />
            </div>

            {/* ── Content ── */}
            <div className="space-y-8" style={{ color: "var(--text)" }}>

                {/* Title & Info */}
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold mb-1">Paris City Trip Package</h1>
                    <p className="text-sm font-semibold text-blue-400">
                        City Trip | $1,800
                    </p>
                </div>

                {/* Description */}
                <div className="text-xs sm:text-sm font-medium leading-relaxed max-w-4xl space-y-5" style={{ color: "var(--text-sub)" }}>
                    <p>
                        Experience the romance and history of Paris with our exclusive 5-day City Trip Package. Start your journey with a guided tour of the Louvre Museum, home to thousands of classic and modern masterpieces.
                    </p>
                    <p>
                        Take a relaxing evening cruise along the Seine River, enjoying the illuminated landmarks such as Notre-Dame Cathedral and the Eiffel Tower. Let the city's charm captivate you as you wander through the historic streets of Montmartre.
                    </p>
                    <p>
                        Indulge in an exquisite culinary experience with wine tasting and a traditional French dinner at a renowned local bistro. Our package includes premium accommodations, skip-the-line passes, and daily breakfast to ensure your Parisian adventure is memorable and hassle-free.
                    </p>
                </div>

                {/* Tags */}
                <div>
                    <h2 className="text-lg font-extrabold mb-4">Tags</h2>
                    <div className="flex gap-2 flex-wrap">
                        <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full text-xs font-bold">#Paris</span>
                        <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full text-xs font-bold">#Romantic</span>
                        <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full text-xs font-bold">#CityBreak</span>
                    </div>
                </div>

                {/* Comments Section */}
                <div className="pt-6">
                    <h2 className="text-lg sm:text-xl font-extrabold mb-6">Comments</h2>

                    <div className="space-y-6">
                        <div className="flex gap-4">
                            <img src="https://i.pravatar.cc/150?u=a" alt="User 1" className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover flex-shrink-0" />
                            <div>
                                <div className="flex items-center gap-3 mb-1">
                                    <span className="text-sm font-bold">John Doe</span>
                                    <span className="text-[10px] sm:text-xs font-semibold" style={{ color: "var(--text-muted)" }}>2 days ago</span>
                                </div>
                                <p className="text-xs sm:text-sm font-medium leading-relaxed" style={{ color: "var(--text-sub)" }}>
                                    Loved this trip! Everything was perfectly organized.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
