"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export default function LogoutPage() {
    const router = useRouter();

    useEffect(() => {
        // Mock logout process, then redirect to login or homepage
        const timer = setTimeout(() => {
            // Here you would clear auth tokens/cookies
            // router.push("/login");
            alert("Logged out successfully! Redirecting...");
            router.push("/login");
        }, 1500);

        return () => clearTimeout(timer);
    }, [router]);

    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4 px-4 text-center">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-500 rounded-full flex items-center justify-center animate-pulse">
                <LogOut size={32} />
            </div>
            <h1 className="text-2xl font-extrabold" style={{ color: "var(--text)" }}>Logging Out...</h1>
            <p className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>
                Please wait while we securely log you out of your session.
            </p>
        </div>
    );
}
