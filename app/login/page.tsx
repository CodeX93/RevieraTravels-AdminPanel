"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail, Eye, EyeOff } from "lucide-react";

import ThemeToggle from "@/components/ThemeToggle";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate login
        router.push("/");
    };

    return (
        <div className="min-h-screen relative flex items-center justify-center p-4 transition-colors duration-200" style={{ background: "var(--bg)" }}>
            <div className="absolute top-6 right-6">
                <ThemeToggle />
            </div>
            <div className="max-w-md w-full">
                {/* Logo/Brand */}
                <div className="text-center mb-10">
                    <div className="h-16 w-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg" style={{ background: "var(--sidebar-bg-end)" }}>
                        <span className="text-white text-3xl font-black">R</span>
                    </div>
                    <h1 className="text-2xl font-black tracking-tight" style={{ color: "var(--text)" }}>Reviera Admin</h1>
                    <p className="text-sm font-medium mt-2" style={{ color: "var(--text-muted)" }}>Sign in to manage your travels</p>
                </div>

                {/* Login Card */}
                <div className="card p-8 shadow-2xl">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Email Field */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider block" style={{ color: "var(--text-sub)" }}>Email Address</label>
                            <div className="relative group">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-blue-500" style={{ color: "var(--text-muted)" }}>
                                    <Mail size={18} />
                                </div>
                                <input
                                    type="email"
                                    required
                                    placeholder="admin@reviera.com"
                                    className="input-themed w-full pl-12 pr-4 py-3.5 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/20"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider block" style={{ color: "var(--text-sub)" }}>Password</label>
                            <div className="relative group">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-blue-500" style={{ color: "var(--text-muted)" }}>
                                    <Lock size={18} />
                                </div>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    required
                                    placeholder="••••••••"
                                    className="input-themed w-full pl-12 pr-12 py-3.5 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/20"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 hover:text-blue-500 transition-colors"
                                    style={{ color: "var(--text-muted)" }}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Remember & Forgot */}
                        <div className="flex items-center justify-between text-xs font-bold">
                            <label className="flex items-center gap-2 cursor-pointer group">
                                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 dark:border-gray-600 bg-transparent focus:ring-blue-500/20" />
                                <span style={{ color: "var(--text-sub)" }}>Remember me</span>
                            </label>
                            <button type="button" className="text-blue-500 hover:text-blue-600 transition-colors uppercase tracking-wider">Forgot Password?</button>
                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            className="w-full py-4 rounded-xl font-bold transition-all shadow-lg active:scale-[0.98] uppercase tracking-widest text-xs"
                            style={{
                                background: "var(--sidebar-bg-end)",
                                color: "#ffffff"
                            }}
                        >
                            Sign In
                        </button>
                    </form>
                </div>

                {/* Footer */}
                <p className="text-center mt-8 text-xs font-semibold" style={{ color: "var(--text-muted)" }}>
                    &copy; 2024 Reviera Travels Admin. All rights reserved.
                </p>
            </div>
        </div>
    );
}
