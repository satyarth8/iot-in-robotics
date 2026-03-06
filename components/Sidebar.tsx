"use client";
import { useProgress } from "@/context/ProgressContext";
import { levels } from "@/data/levels";
import Link from "next/link";
import { usePathname } from "next/navigation";

const colorMap: Record<string, string> = {
    blue: "#3b82f6", purple: "#8b5cf6", teal: "#14b8a6",
    amber: "#f59e0b", green: "#10b981", rose: "#f43f5e", indigo: "#6366f1",
};

export default function Sidebar({ onClose }: { onClose?: () => void }) {
    const { completedLevels, totalPoints, overallProgress, darkMode, toggleDarkMode } = useProgress();
    const pathname = usePathname();

    return (
        <div className="h-full flex flex-col p-5 gap-4" style={{ color: "var(--text-primary)" }}>
            {/* Logo */}
            <div className="flex items-center justify-between mb-2">
                <Link href="/" onClick={onClose}>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-2xl" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
                            🤖
                        </div>
                        <div>
                            <div className="font-bold text-sm leading-tight">IoT Robotics</div>
                            <div className="text-xs" style={{ color: "var(--text-secondary)" }}>Study Platform</div>
                        </div>
                    </div>
                </Link>
                <button onClick={toggleDarkMode} className="w-9 h-9 rounded-lg flex items-center justify-center text-lg" style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)" }}>
                    {darkMode ? "☀️" : "🌙"}
                </button>
            </div>

            {/* Progress */}
            <div className="glass-card p-4 rounded-xl" style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)" }}>
                <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-semibold" style={{ color: "var(--text-secondary)" }}>OVERALL PROGRESS</span>
                    <span className="text-xs font-bold" style={{ color: "#818cf8" }}>{overallProgress}%</span>
                </div>
                <div className="progress-bar mb-2">
                    <div className="progress-fill" style={{ width: `${overallProgress}%` }} />
                </div>
                <div className="flex justify-between text-xs" style={{ color: "var(--text-secondary)" }}>
                    <span>{completedLevels.length}/7 Levels</span>
                    <span>⭐ {totalPoints} pts</span>
                </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 flex flex-col gap-1">
                <div className="text-xs font-semibold mb-1 px-1" style={{ color: "var(--text-secondary)" }}>LEVELS</div>
                {levels.map((level) => {
                    const isCompleted = completedLevels.includes(level.id);
                    const isUnlocked = level.id === 1 || completedLevels.includes(level.id - 1);
                    const isActive = pathname === `/level/${level.slug}`;
                    const color = colorMap[level.color] || "#6366f1";

                    return (
                        <Link
                            key={level.id}
                            href={isUnlocked ? `/level/${level.slug}` : "#"}
                            onClick={onClose}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${!isUnlocked ? "opacity-40 cursor-not-allowed pointer-events-none" : ""}`}
                            style={{
                                background: isActive ? `${color}22` : "transparent",
                                border: isActive ? `1px solid ${color}44` : "1px solid transparent",
                            }}
                        >
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0"
                                style={{ background: isActive || isCompleted ? `${color}33` : "var(--glass-bg)", border: `1px solid ${color}44` }}>
                                {isCompleted ? "✅" : isUnlocked ? level.icon : "🔒"}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="text-xs font-semibold leading-tight truncate">{level.title}</div>
                                <div className="text-xs truncate" style={{ color: "var(--text-secondary)" }}>
                                    {isCompleted ? "Completed" : isUnlocked ? "Available" : "Locked"}
                                </div>
                            </div>
                            {isCompleted && <div className="text-xs font-bold" style={{ color }}>★</div>}
                        </Link>
                    );
                })}

                {/* Exam Mode */}
                <div className="mt-2">
                    <div className="text-xs font-semibold mb-1 px-1" style={{ color: "var(--text-secondary)" }}>SPECIAL</div>
                    <Link href="/exam-mode" onClick={onClose}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200`}
                        style={{
                            background: pathname === "/exam-mode" ? "rgba(244,63,94,0.15)" : "transparent",
                            border: pathname === "/exam-mode" ? "1px solid rgba(244,63,94,0.4)" : "1px solid transparent",
                        }}>
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-base" style={{ background: "rgba(244,63,94,0.2)", border: "1px solid rgba(244,63,94,0.3)" }}>
                            🎯
                        </div>
                        <div>
                            <div className="text-xs font-semibold">Exam Mode</div>
                            <div className="text-xs" style={{ color: "var(--text-secondary)" }}>7-mark answers & flashcards</div>
                        </div>
                    </Link>
                </div>
            </div>

            {/* Footer */}
            <div className="text-center text-xs py-2" style={{ color: "var(--text-secondary)", borderTop: "1px solid var(--border-color)" }}>
                B.Tech CSE (IoT) • Unit 4 & 6
            </div>
        </div>
    );
}
