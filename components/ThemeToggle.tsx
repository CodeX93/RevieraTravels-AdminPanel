"use client";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export default function ThemeToggle() {
    const { theme, toggle } = useTheme();
    const isDark = theme === "dark";

    return (
        <button
            onClick={toggle}
            aria-label="Toggle theme"
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="relative flex items-center w-[52px] h-7 rounded-full transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            style={{ background: isDark ? "#2563eb" : "#e2e8f0" }}
        >
            {/* Track icons */}
            <span className="absolute left-1.5 text-white opacity-80">
                <Moon size={13} />
            </span>
            <span className="absolute right-1.5 text-amber-500 opacity-80">
                <Sun size={13} />
            </span>
            {/* Thumb */}
            <span
                className="absolute top-0.5 w-6 h-6 rounded-full shadow-md flex items-center justify-center transition-transform duration-300"
                style={{
                    background: "#ffffff",
                    transform: isDark ? "translateX(1px)" : "translateX(25px)",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.25)",
                }}
            >
                {isDark
                    ? <Moon size={12} className="text-indigo-600" />
                    : <Sun size={12} className="text-amber-500" />
                }
            </span>
        </button>
    );
}
