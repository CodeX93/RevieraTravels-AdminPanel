"use client";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function BlogDetailPage() {
    return (
        <div className="max-w-5xl mx-auto pb-24 pt-8 px-4 sm:px-6 lg:px-8">

            <div className="flex items-center justify-between mb-6">
                <Link
                    href="/blogs"
                    className="flex items-center gap-2 text-sm font-bold hover:opacity-80 transition-opacity"
                    style={{ color: "var(--text)" }}
                >
                    <ChevronLeft size={18} />
                    Back
                </Link>
                <Link
                    href="/blogs/add"
                    className="bg-[#0f2044] dark:bg-white dark:text-[#0f2044] hover:bg-[#0a152e] text-white px-6 py-2 rounded-md text-sm font-bold transition-colors shadow-sm"
                >
                    Edit
                </Link>
            </div>

            <div className="relative w-full h-[200px] sm:h-[280px] rounded-sm overflow-hidden mb-8 shadow-sm">
                <img
                    src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=2620"
                    alt="Blog Cover"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                />
            </div>

            <div className="space-y-8" style={{ color: "var(--text)" }}>
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold mb-2">10 Tips for Budget Travel</h1>
                    <p className="text-xs sm:text-sm font-semibold flex gap-2 items-center" style={{ color: "var(--text-sub)" }}>
                        <span>Travel Tips</span>
                        <span>•</span>
                        <span>John Doe</span>
                        <span>•</span>
                        <span>2024-08-01</span>
                    </p>
                </div>

                <div className="text-xs sm:text-sm font-medium leading-relaxed max-w-4xl space-y-5" style={{ color: "var(--text-sub)" }}>
                    <p>
                        Traveling on a budget doesn't mean you have to miss out on amazing experiences. It simply requires a bit more planning, flexibility, and a willingness to explore alternative options. Here are ten practical tips to help you see the world without breaking the bank.
                    </p>
                    <p>
                        First, consider traveling during the shoulder season or off-peak times. Not only will you find cheaper flights and accommodations, but you'll also avoid the dense crowds of peak tourist seasons. Second, embrace public transportation and walking. It's often the cheapest way to navigate a new city and offers a more authentic perspective on local life.
                    </p>
                    <p>
                        When it comes to food, skip the expensive restaurants targeting tourists. Instead, seek out local markets, street food vendors, and small eateries where locals dine. You'll often find more delicious and authentic meals at a fraction of the cost. Lastly, always keep an eye out for free activities. Many cities offer free walking tours, museum days, and beautiful public parks that provide endless entertainment at no cost.
                    </p>
                </div>

                <div>
                    <h2 className="text-lg font-extrabold mb-4">Tags</h2>
                    <div className="flex gap-2 flex-wrap">
                        <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full text-xs font-bold">#Travel</span>
                        <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full text-xs font-bold">#Budget</span>
                        <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full text-xs font-bold">#Tips</span>
                    </div>
                </div>

                <div className="pt-6">
                    <h2 className="text-lg sm:text-xl font-extrabold mb-6">Comments</h2>

                    <div className="space-y-6">
                        <div className="flex gap-4">
                            <img src="https://i.pravatar.cc/150?u=b" alt="User 2" className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover flex-shrink-0" />
                            <div>
                                <div className="flex items-center gap-3 mb-1">
                                    <span className="text-sm font-bold">Jane Smith</span>
                                    <span className="text-[10px] sm:text-xs font-semibold" style={{ color: "var(--text-muted)" }}>1 day ago</span>
                                </div>
                                <p className="text-xs sm:text-sm font-medium leading-relaxed" style={{ color: "var(--text-sub)" }}>
                                    Great tips! Definitely going to use these on my next trip.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
