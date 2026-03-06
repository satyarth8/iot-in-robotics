"use client";
import { useState, useEffect } from "react";
import { useParams, notFound } from "next/navigation";
import { levels } from "@/data/levels";
import { useProgress } from "@/context/ProgressContext";
import TopicCard from "@/components/TopicCard";
import Quiz from "@/components/Quiz";
import AppLayout from "@/components/AppLayout";
import Link from "next/link";

const colorHex: Record<string, string> = {
    blue: "#3b82f6", purple: "#8b5cf6", teal: "#14b8a6",
    amber: "#f59e0b", green: "#10b981", rose: "#f43f5e", indigo: "#6366f1",
};

export default function LevelPage() {
    const params = useParams();
    const slug = params?.slug as string;
    const level = levels.find(l => l.slug === slug);
    const { completedLevels, getLevelProgress, darkMode } = useProgress();
    const [showQuiz, setShowQuiz] = useState(false);
    const [quizScore, setQuizScore] = useState<number | null>(null);
    const [badgeEarned, setBadgeEarned] = useState(false);

    useEffect(() => {
        document.documentElement.className = darkMode ? "" : "light";
    }, [darkMode]);

    if (!level) return notFound();

    const isUnlocked = level.id === 1 || completedLevels.includes(level.id - 1);
    const isCompleted = getLevelProgress(level.id);
    const color = colorHex[level.color] || "#6366f1";
    const nextLevel = levels.find(l => l.id === level.id + 1);

    const handleQuizComplete = (score: number) => {
        setQuizScore(score);
        if (!isCompleted) setBadgeEarned(true);
    };

    if (!isUnlocked) {
        return (
            <AppLayout>
                <div className="min-h-screen flex items-center justify-center p-8" style={{ color: "var(--text-primary)" }}>
                    <div className="text-center glass-card p-10 rounded-3xl max-w-md">
                        <div className="text-6xl mb-4">🔒</div>
                        <h2 className="text-2xl font-bold mb-2">Level Locked</h2>
                        <p className="mb-6" style={{ color: "var(--text-secondary)" }}>Complete the previous level to unlock this one.</p>
                        <Link href="/"><button className="px-6 py-2 rounded-xl font-semibold text-white" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>← Back to Home</button></Link>
                    </div>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout>
            <div className="min-h-screen" style={{ color: "var(--text-primary)" }}>
                {/* Level Hero */}
                <div className="relative px-6 py-10 md:px-12"
                    style={{ background: `linear-gradient(135deg, ${color}22 0%, ${color}08 100%)`, borderBottom: `1px solid ${color}33` }}>
                    <div className="max-w-4xl mx-auto">
                        <div className="flex items-center gap-2 mb-4">
                            <Link href="/" className="text-sm hover:underline" style={{ color }}>Home</Link>
                            <span style={{ color: "var(--text-secondary)" }}>/</span>
                            <span className="text-sm font-semibold" style={{ color: "var(--text-secondary)" }}>Level {level.id}</span>
                        </div>

                        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                            <div className="w-20 h-20 rounded-3xl flex items-center justify-center text-4xl flex-shrink-0"
                                style={{ background: `${color}25`, border: `3px solid ${color}55`, boxShadow: `0 0 30px ${color}33` }}>
                                {level.icon}
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="text-xs font-bold px-3 py-1 rounded-full"
                                        style={{ background: `${color}20`, color, border: `1px solid ${color}44` }}>
                                        LEVEL {level.id}
                                    </span>
                                    {isCompleted && <span className="text-xs font-bold px-3 py-1 rounded-full bg-green-500/20 text-green-400 border border-green-500/30">✅ COMPLETED</span>}
                                </div>
                                <h1 className="text-2xl md:text-3xl font-black mb-1" style={{ color: "var(--text-primary)" }}>{level.title}</h1>
                                <p style={{ color: "var(--text-secondary)" }}>{level.subtitle}</p>
                            </div>

                            {/* Badge */}
                            {isCompleted && (
                                <div className={`text-center p-4 rounded-2xl ${badgeEarned ? "badge-earned" : ""}`}
                                    style={{ background: `${color}20`, border: `2px solid ${color}44` }}>
                                    <div className="text-3xl mb-1">🏅</div>
                                    <div className="text-xs font-bold" style={{ color }}>{level.badge}</div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="max-w-4xl mx-auto px-6 py-8 md:px-12">

                    {/* Topics */}
                    <div className="mb-8">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                            <span style={{ color }}>📚</span> Topics in this Level
                        </h2>
                        <div className="flex flex-col gap-6">
                            {level.topics.map((topic, i) => (
                                <TopicCard key={topic.id} topic={topic} levelColor={level.color} index={i} />
                            ))}
                        </div>
                    </div>

                    {/* Quiz Section */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                                <span style={{ color }}>🧪</span> Level Quiz
                            </h2>
                            {!showQuiz && (
                                <button onClick={() => setShowQuiz(true)}
                                    className="px-5 py-2.5 rounded-xl font-semibold text-sm text-white transition-all hover:opacity-90 hover:scale-105"
                                    style={{ background: `linear-gradient(135deg, ${color}, ${color}99)` }}>
                                    {isCompleted ? "Retry Quiz" : "Start Quiz →"}
                                </button>
                            )}
                        </div>
                        {showQuiz ? (
                            <Quiz questions={level.quiz} levelId={level.id} onComplete={handleQuizComplete} />
                        ) : (
                            <div className="rounded-2xl p-8 text-center"
                                style={{ background: `${color}0d`, border: `1px solid ${color}22` }}>
                                <div className="text-4xl mb-3">🎯</div>
                                <p className="font-semibold mb-2" style={{ color: "var(--text-primary)" }}>Ready to test your knowledge?</p>
                                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                                    {level.quiz.length} questions · Earn up to {level.quiz.length * 10} points
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Next Level */}
                    {(isCompleted || quizScore !== null) && nextLevel && (
                        <div className="rounded-3xl p-7 text-center"
                            style={{ background: `linear-gradient(135deg, ${colorHex[nextLevel.color] || "#6366f1"}20, ${colorHex[nextLevel.color] || "#6366f1"}08)`, border: `2px solid ${colorHex[nextLevel.color] || "#6366f1"}44` }}>
                            <div className="text-4xl mb-2">{nextLevel.icon}</div>
                            <h3 className="text-lg font-bold mb-1" style={{ color: "var(--text-primary)" }}>Level Complete! Next Up:</h3>
                            <p className="font-semibold mb-4" style={{ color: colorHex[nextLevel.color] }}>{nextLevel.title}</p>
                            <Link href={`/level/${nextLevel.slug}`}>
                                <button className="px-8 py-3 rounded-xl font-bold text-white transition-all hover:opacity-90 hover:scale-105"
                                    style={{ background: `linear-gradient(135deg, ${colorHex[nextLevel.color]}, ${colorHex[nextLevel.color]}99)` }}>
                                    Continue to Level {nextLevel.id} →
                                </button>
                            </Link>
                        </div>
                    )}

                    {(isCompleted || quizScore !== null) && !nextLevel && (
                        <div className="rounded-3xl p-7 text-center" style={{ background: "linear-gradient(135deg, #f43f5e22, #f43f5e0a)", border: "2px solid #f43f5e44" }}>
                            <div className="text-5xl mb-3">🏆</div>
                            <h3 className="text-xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>All Levels Complete!</h3>
                            <p className="mb-4" style={{ color: "var(--text-secondary)" }}>You're exam-ready! Go crush it! 💪</p>
                            <Link href="/exam-mode">
                                <button className="px-8 py-3 rounded-xl font-bold text-white" style={{ background: "linear-gradient(135deg, #f43f5e, #be123c)" }}>
                                    🎯 Enter Exam Mode
                                </button>
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
