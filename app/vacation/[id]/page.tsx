"use client";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function VacationDetailPage() {
    return (
        <div className="max-w-5xl mx-auto pb-24 pt-8 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6">
                <Link
                    href="/vacation"
                    className="flex items-center gap-2 text-sm font-bold hover:opacity-80 transition-opacity"
                    style={{ color: "var(--text)" }}
                >
                    <ChevronLeft size={18} />
                    Back
                </Link>
                <Link
                    href="/vacation/add"
                    className="bg-[#0f2044] dark:bg-white dark:text-[#0f2044] hover:bg-[#0a152e] text-white px-6 py-2 rounded-md text-sm font-bold transition-colors shadow-sm"
                >
                    Edit
                </Link>
            </div>

            <div className="relative w-full h-[200px] sm:h-[280px] rounded-sm overflow-hidden mb-8 shadow-sm">
                <img
                    src="https://images.unsplash.com/photo-1542259009477-d625272157b7?auto=format&fit=crop&q=80&w=2669"
                    alt="Maldives Vacation"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                />
            </div>

            <div className="space-y-8" style={{ color: "var(--text)" }}>
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold mb-1">Maldives Retreat</h1>
                    <p className="text-sm font-semibold text-blue-400">
                        Maldives | 15 Total Spots
                    </p>
                </div>

                <div className="text-xs sm:text-sm font-medium leading-relaxed max-w-4xl space-y-5" style={{ color: "var(--text-sub)" }}>
                    <p>
                        Experience the ultimate relaxation with our exclusive Maldives Retreat. This package offers a serene escape to some of the most beautiful and pristine islands in the world. You'll stay in luxurious overwater bungalows with direct access to the crystal-clear ocean.
                    </p>
                    <p>
                        Enjoy daily excursions including snorkeling with manta rays, sunset dolphin cruises, and private island picnics. Our package includes all meals, featuring locally sourced seafood and international cuisine prepared by top chefs.
                    </p>
                    <p>
                        Relax at our award-winning spa with treatments designed to rejuvenate your mind and body. With limited spots available, this retreat ensures an intimate and personalized experience, making it the perfect getaway for couples and solo travelers alike.
                    </p>
                </div>

                <div>
                    <h2 className="text-lg font-extrabold mb-4">Tags</h2>
                    <div className="flex gap-2 flex-wrap">
                        <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full text-xs font-bold">#Maldives</span>
                        <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full text-xs font-bold">#Luxury</span>
                        <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full text-xs font-bold">#Beach</span>
                    </div>
                </div>

                <div className="pt-6">
                    <h2 className="text-lg sm:text-xl font-extrabold mb-6">Comments</h2>

                    <div className="space-y-6">
                        <div className="flex gap-4">
                            <img src="https://i.pravatar.cc/150?u=v" alt="User 1" className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover flex-shrink-0" />
                            <div>
                                <div className="flex items-center gap-3 mb-1">
                                    <span className="text-sm font-bold">Sarah Williams</span>
                                    <span className="text-[10px] sm:text-xs font-semibold" style={{ color: "var(--text-muted)" }}>5 days ago</span>
                                </div>
                                <p className="text-xs sm:text-sm font-medium leading-relaxed" style={{ color: "var(--text-sub)" }}>
                                    The most beautiful place I've ever visited. The service was impeccable.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
