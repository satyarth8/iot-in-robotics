"use client";
import { useEffect } from "react";
import Link from "next/link";
import { levels } from "@/data/levels";
import { useProgress } from "@/context/ProgressContext";
import AppLayout from "@/components/AppLayout";

const colorHex: Record<string, string> = {
  blue: "#3b82f6", purple: "#8b5cf6", teal: "#14b8a6",
  amber: "#f59e0b", green: "#10b981", rose: "#f43f5e", indigo: "#6366f1",
};

export default function HomePage() {
  const { completedLevels, totalPoints, overallProgress, darkMode } = useProgress();

  useEffect(() => {
    document.documentElement.className = darkMode ? "" : "light";
  }, [darkMode]);

  return (
    <AppLayout>
      <div className="min-h-screen px-6 py-8 md:px-10 max-w-5xl mx-auto" style={{ color: "var(--text-primary)" }}>

        {/* Hero Banner */}
        <div className="relative rounded-3xl overflow-hidden mb-10 p-8 md:p-12"
          style={{ background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 40%, #06b6d4 100%)" }}>
          <div className="absolute inset-0 opacity-20"
            style={{ background: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
          <div className="relative z-10">
            <div className="text-5xl md:text-6xl mb-4">🤖⚡🌐</div>
            <h1 className="text-3xl md:text-4xl font-black text-white mb-3 leading-tight">
              IoT Robotics<br />
              <span className="text-yellow-300">Study Platform</span>
            </h1>
            <p className="text-blue-100 text-base md:text-lg mb-6 max-w-lg">
              Master Unit 4 & 6 from zero to exam-ready in hours. Interactive levels, quizzes, and 7-mark answer prep.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href={`/level/${levels.find(l => !completedLevels.includes(l.id) || l.id === 1)?.slug || levels[0].slug}`}>
                <button className="px-6 py-3 rounded-xl font-bold text-sm bg-white text-indigo-700 hover:bg-yellow-300 hover:text-indigo-900 transition-all duration-200">
                  {completedLevels.length === 0 ? "Start Learning →" : "Continue →"}
                </button>
              </Link>
              <Link href="/exam-mode">
                <button className="px-6 py-3 rounded-xl font-bold text-sm text-white border-2 border-white/40 hover:bg-white/20 transition-all duration-200">
                  🎯 Exam Mode
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[
            { label: "Levels Complete", value: `${completedLevels.length}/7`, icon: "🏅" },
            { label: "Total Points", value: totalPoints.toString(), icon: "⭐" },
            { label: "Progress", value: `${overallProgress}%`, icon: "📈" },
          ].map(s => (
            <div key={s.label} className="glass-card rounded-2xl p-4 text-center" style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)" }}>
              <div className="text-2xl mb-1">{s.icon}</div>
              <div className="text-xl font-black" style={{ color: "#818cf8" }}>{s.value}</div>
              <div className="text-xs" style={{ color: "var(--text-secondary)" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Overall Progress */}
        <div className="mb-8 p-5 rounded-2xl" style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)" }}>
          <div className="flex justify-between mb-2">
            <span className="font-semibold text-sm">Overall Course Progress</span>
            <span className="text-sm font-bold" style={{ color: "#818cf8" }}>{overallProgress}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${overallProgress}%` }} />
          </div>
        </div>

        {/* Level Cards Grid */}
        <h2 className="text-xl font-bold mb-5" style={{ color: "var(--text-primary)" }}>🎮 Learning Levels</h2>
        <div className="grid md:grid-cols-2 gap-4 mb-10">
          {levels.map((level) => {
            const isCompleted = completedLevels.includes(level.id);
            const isUnlocked = level.id === 1 || completedLevels.includes(level.id - 1);
            const color = colorHex[level.color] || "#6366f1";

            return (
              <Link key={level.id} href={isUnlocked ? `/level/${level.slug}` : "#"}>
                <div className={`level-card shine p-6 ${!isUnlocked ? "locked" : ""}`}
                  style={{
                    background: `linear-gradient(135deg, ${color}18 0%, ${color}08 100%)`,
                    border: `1px solid ${color}33`,
                  }}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                        style={{ background: `${color}25`, border: `2px solid ${color}44` }}>
                        {isCompleted ? "✅" : isUnlocked ? level.icon : "🔒"}
                      </div>
                      <div>
                        <div className="text-xs font-bold mb-0.5" style={{ color }}>LEVEL {level.id}</div>
                        <h3 className="font-bold text-sm leading-tight" style={{ color: "var(--text-primary)" }}>{level.title}</h3>
                      </div>
                    </div>
                    {isCompleted && (
                      <span className="text-xs font-bold px-2 py-1 rounded-full"
                        style={{ background: `${color}20`, color, border: `1px solid ${color}44` }}>
                        ★ Done
                      </span>
                    )}
                  </div>
                  <p className="text-xs mb-4" style={{ color: "var(--text-secondary)" }}>{level.subtitle}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {level.topics.map((_, i) => (
                        <div key={i} className="w-6 h-1 rounded-full"
                          style={{ background: isCompleted ? color : "var(--border-color)" }} />
                      ))}
                    </div>
                    <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
                      {level.topics.length} topics · {level.quiz.length} quiz Qs
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Exam Mode CTA */}
        <Link href="/exam-mode">
          <div className="rounded-3xl p-7 text-center cursor-pointer hover:opacity-90 transition-all duration-300 hover:scale-[1.01]"
            style={{ background: "linear-gradient(135deg, #f43f5e33, #f43f5e15)", border: "2px solid #f43f5e44" }}>
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="text-xl font-bold mb-2" style={{ color: "#f43f5e" }}>Exam Mode</h3>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              Rapid revision sheets · 7-mark Q&amp;As · Flashcards · Mind map
            </p>
          </div>
        </Link>
      </div>
    </AppLayout>
  );
}
