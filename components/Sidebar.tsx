"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    CalendarDays,
    Users,
    Palmtree,
    Umbrella,
    BadgePercent,
    BellRing,
    LayoutTemplate,
    Headphones,
    Settings,
    LogOut,
} from "lucide-react";

const MAIN_NAV = [
    { href: "/", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/bookings", icon: CalendarDays, label: "Bookings" },
    { href: "/users", icon: Users, label: "User" },
    { href: "/vacation", icon: Palmtree, label: "Vacation" },
    { href: "/vacation-plans", icon: Umbrella, label: "Vacation Plans" },
    { href: "/discount", icon: BadgePercent, label: "Discount" },
    { href: "/subscribers", icon: BellRing, label: "Subscribers" },
    { href: "/blogs", icon: LayoutTemplate, label: "Blogs" },
];

const BOTTOM_NAV = [
    { href: "/support", icon: Headphones, label: "Support" },
    { href: "/settings", icon: Settings, label: "Settings" },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside
            className="fixed top-0 left-0 bottom-0 w-60 flex flex-col z-50"
            style={{ background: "linear-gradient(180deg, var(--sidebar-bg-start) 0%, var(--sidebar-bg-end) 100%)" }}
        >
            {/* ── Logo ── */}
            <div className="flex items-center justify-center px-5 pt-6 pb-5">
                <Image
                    src="/logo-white.png"
                    alt="Reviera Travels"
                    width={140}
                    height={52}
                    priority
                    className="object-contain"
                />
            </div>

            {/* ── Divider ── */}
            <div className="mx-4 border-t" style={{ borderColor: "var(--sidebar-border)" }} />

            {/* ── Main Nav ── */}
            <nav className="flex-1 px-4 pt-4 pb-2 overflow-y-auto">
                <div className="space-y-0.5">
                    {MAIN_NAV.map(({ href, icon: Icon, label }) => {
                        const active = pathname === href;
                        return (
                            <Link
                                key={href}
                                href={href}
                                className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-[13.5px] font-semibold transition-all duration-150"
                                style={{
                                    background: active ? "var(--sidebar-active)" : "transparent",
                                    color: active ? "#ffffff" : "var(--sidebar-inactive)",
                                }}
                                onMouseEnter={(e) => {
                                    if (!active) (e.currentTarget as HTMLElement).style.background = "var(--sidebar-hover)";
                                    if (!active) (e.currentTarget as HTMLElement).style.color = "#fff";
                                }}
                                onMouseLeave={(e) => {
                                    if (!active) (e.currentTarget as HTMLElement).style.background = "transparent";
                                    if (!active) (e.currentTarget as HTMLElement).style.color = "var(--sidebar-inactive)";
                                }}
                            >
                                <Icon size={17} className="flex-shrink-0" />
                                {label}
                            </Link>
                        );
                    })}
                </div>
            </nav>

            {/* ── Bottom Nav ── */}
            <div className="px-4 pb-6">
                <div className="pt-3 space-y-0.5" style={{ borderTop: "1px solid var(--sidebar-border)" }}>
                    {BOTTOM_NAV.map(({ href, icon: Icon, label }) => {
                        const active = pathname === href;
                        return (
                            <Link
                                key={href}
                                href={href}
                                className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-[13.5px] font-semibold transition-all duration-150"
                                style={{
                                    background: active ? "var(--sidebar-active)" : "transparent",
                                    color: active ? "#ffffff" : "var(--sidebar-inactive)",
                                }}
                                onMouseEnter={(e) => {
                                    if (!active) (e.currentTarget as HTMLElement).style.background = "var(--sidebar-hover)";
                                    if (!active) (e.currentTarget as HTMLElement).style.color = "#fff";
                                }}
                                onMouseLeave={(e) => {
                                    if (!active) (e.currentTarget as HTMLElement).style.background = "transparent";
                                    if (!active) (e.currentTarget as HTMLElement).style.color = "var(--sidebar-inactive)";
                                }}
                            >
                                <Icon size={17} className="flex-shrink-0" />
                                {label}
                            </Link>
                        );
                    })}

                    {/* Logout */}
                    <Link
                        href="/logout"
                        className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-[13.5px] font-semibold transition-all duration-150"
                        style={{ color: "var(--sidebar-inactive)" }}
                        onMouseEnter={(e) => {
                            (e.currentTarget as HTMLElement).style.background = "var(--sidebar-hover)";
                            (e.currentTarget as HTMLElement).style.color = "#fff";
                        }}
                        onMouseLeave={(e) => {
                            (e.currentTarget as HTMLElement).style.background = "transparent";
                            (e.currentTarget as HTMLElement).style.color = "var(--sidebar-inactive)";
                        }}
                    >
                        <LogOut size={17} className="flex-shrink-0" />
                        Logout
                    </Link>
                </div>
            </div>
        </aside>
    );
}
