"use client";
import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import { useProgress } from "@/context/ProgressContext";

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { darkMode } = useProgress();

    useEffect(() => {
        document.documentElement.className = darkMode ? "" : "light";
    }, [darkMode]);

    return (
        <div style={{ background: "var(--bg-primary)", minHeight: "100vh" }}>
            {/* Sidebar (desktop always visible, mobile overlay) */}
            <div className={`sidebar ${sidebarOpen ? "open" : ""}`} style={{ background: "var(--bg-secondary)", borderColor: "var(--border-color)" }}>
                <Sidebar onClose={() => setSidebarOpen(false)} />
            </div>

            {/* Mobile overlay bg */}
            {sidebarOpen && (
                <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setSidebarOpen(false)} />
            )}

            {/* Main content */}
            <div className="main-content">
                {/* Mobile top bar */}
                <div className="md:hidden sticky top-0 z-30 px-4 py-3 flex items-center gap-3"
                    style={{ background: "var(--bg-secondary)", borderBottom: "1px solid var(--border-color)" }}>
                    <button onClick={() => setSidebarOpen(true)}
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-xl"
                        style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--text-primary)" }}>
                        ☰
                    </button>
                    <span className="font-bold text-sm" style={{ color: "var(--text-primary)" }}>🤖 IoT Robotics Study</span>
                </div>
                {children}
            </div>
        </div>
    );
}
