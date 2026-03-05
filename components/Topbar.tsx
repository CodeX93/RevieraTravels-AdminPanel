import { Bell } from "lucide-react";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

const TITLES: Record<string, string> = {
    "/": "Dashboard",
    "/bookings": "Bookings",
    "/users": "User",
    "/vacation": "Vacations",
    "/vacation-plans": "Vacation Plans",
    "/discount": "Discount",
    "/subscribers": "Subscribers",
    "/blogs": "Blogs",
    "/settings": "Settings",
    "/support": "Support",
};

export default function Topbar() {
    const pathname = usePathname();
    const title = TITLES[pathname] ?? "Admin";

    const now = new Date();
    const dateStr = now.toLocaleDateString("en-US", {
        weekday: "short", month: "short", day: "numeric", year: "numeric",
    });

    return (
        <header
            className="sticky top-0 z-40 h-16 flex items-center justify-between px-6 border-b transition-colors duration-300"
            style={{ background: "var(--surface)", borderColor: "var(--border)" }}
        >
            <h1 className="text-[17px] font-bold" style={{ color: "var(--text)" }}>
                {title}
            </h1>

            <div className="flex items-center gap-2">
                {/* Date */}
                <span
                    className="text-xs hidden sm:block mr-2"
                    style={{ color: "var(--text-muted)" }}
                >
                    {dateStr}
                </span>

                {/* ── Theme Toggle ── */}
                <ThemeToggle />

                {/* Notification bell */}
                <button
                    className="relative p-2 rounded-lg transition-colors"
                    style={{ color: "var(--text-muted)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface2)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                    <Bell size={17} />
                    <span
                        className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500"
                        style={{ boxShadow: "0 0 0 2px var(--surface)" }}
                    />
                </button>
            </div>
        </header>
    );
}
