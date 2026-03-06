"use client";
import { useState } from "react";
import { Topic } from "@/data/levels";
import FlowDiagram from "./FlowDiagram";

interface TopicCardProps {
    topic: Topic;
    levelColor: string;
    index: number;
}

const colorHex: Record<string, string> = {
    blue: "#3b82f6", purple: "#8b5cf6", teal: "#14b8a6",
    amber: "#f59e0b", green: "#10b981", rose: "#f43f5e", indigo: "#6366f1",
};

export default function TopicCard({ topic, levelColor, index }: TopicCardProps) {
    const [activeTab, setActiveTab] = useState<"concept" | "visual" | "exam" | "memory">("concept");
    const color = colorHex[levelColor] || "#6366f1";
    const tabs = [
        { key: "concept", label: "📖 Concept", title: "Core Concept" },
        { key: "visual", label: "🔀 Flow", title: "System Flow" },
        { key: "exam", label: "📝 Exam", title: "7-Mark Answer" },
        { key: "memory", label: "🧠 Memory", title: "Memory Trick" },
    ] as const;

    return (
        <div className="glass-card shine rounded-2xl overflow-hidden" style={{ border: `1px solid ${color}33` }}>
            {/* Topic Header */}
            <div className="px-6 py-5" style={{ background: `linear-gradient(135deg, ${color}15, ${color}05)`, borderBottom: `1px solid ${color}22` }}>
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl font-black"
                        style={{ background: `${color}25`, border: `1px solid ${color}44`, color }}>
                        {index + 1}
                    </div>
                    <div>
                        <h3 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>{topic.title}</h3>
                        <div className="flex gap-2 mt-1 flex-wrap">
                            {topic.keyTerms?.slice(0, 2).map(t => (
                                <span key={t.term} className="text-xs px-2 py-0.5 rounded-full"
                                    style={{ background: `${color}15`, color, border: `1px solid ${color}33` }}>
                                    {t.term}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b overflow-x-auto" style={{ borderColor: "var(--border-color)" }}>
                {tabs.map(tab => (
                    <button key={tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        className={`px-4 py-3 text-xs font-semibold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${activeTab === tab.key ? "" : "opacity-60 hover:opacity-80"}`}
                        style={{
                            color: activeTab === tab.key ? color : "var(--text-secondary)",
                            borderBottom: activeTab === tab.key ? `2px solid ${color}` : "2px solid transparent",
                            background: activeTab === tab.key ? `${color}0a` : "transparent",
                        }}>
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className="p-6">
                {activeTab === "concept" && (
                    <div className="space-y-5">
                        <div>
                            <div className="text-xs font-bold uppercase mb-2" style={{ color }}>Explanation</div>
                            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{topic.concept}</p>
                        </div>
                        <div className="rounded-xl p-4" style={{ background: `${color}0d`, border: `1px solid ${color}22` }}>
                            <div className="text-xs font-bold uppercase mb-1" style={{ color }}>💡 Analogy</div>
                            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{topic.analogy}</p>
                        </div>
                        <div className="rounded-xl p-4" style={{ background: "rgba(16,185,129,0.07)", border: "1px solid rgba(16,185,129,0.2)" }}>
                            <div className="text-xs font-bold uppercase mb-1" style={{ color: "#10b981" }}>🌍 Real World Example</div>
                            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{topic.realWorldExample}</p>
                        </div>
                        {topic.keyTerms && (
                            <div>
                                <div className="text-xs font-bold uppercase mb-3" style={{ color }}>📚 Key Terms</div>
                                <div className="grid gap-2">
                                    {topic.keyTerms.map(kt => (
                                        <div key={kt.term} className="flex gap-3 p-3 rounded-xl" style={{ background: "var(--glass-bg)", border: "1px solid var(--border-color)" }}>
                                            <span className="font-bold text-sm flex-shrink-0" style={{ color }}>{kt.term}</span>
                                            <span className="text-sm" style={{ color: "var(--text-secondary)" }}>→ {kt.definition}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === "visual" && (
                    <div>
                        {topic.flowSteps?.length ? (
                            <FlowDiagram steps={topic.flowSteps} />
                        ) : (
                            <div className="text-center py-12" style={{ color: "var(--text-secondary)" }}>
                                <div className="text-5xl mb-3">📊</div>
                                <p>System flow diagram for this topic is integrated in the Concept section.</p>
                                <p className="text-sm mt-2">Review the analogy and real-world example for a mental model.</p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === "exam" && (
                    <div>
                        <div className="rounded-xl p-4 mb-4" style={{ background: "rgba(244,63,94,0.07)", border: "1px solid rgba(244,63,94,0.2)" }}>
                            <p className="text-xs font-bold" style={{ color: "#f43f5e" }}>📝 EXAM-READY FORMAT — 7 MARKS</p>
                            <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>Write these points in your answer. Each bullet = 1 mark.</p>
                        </div>
                        <div className="space-y-2">
                            {topic.examAnswer.map((point, i) => (
                                <div key={i} className="exam-bullet">
                                    <span className="num-bullet">{i + 1}</span>
                                    <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--text-primary)" }}>{point}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === "memory" && (
                    <div className="flex flex-col items-center justify-center py-6 text-center gap-4">
                        <div className="text-6xl">🧠</div>
                        <div className="rounded-2xl p-6 max-w-sm w-full"
                            style={{ background: `linear-gradient(135deg, ${color}20, ${color}08)`, border: `2px solid ${color}44` }}>
                            <p className="text-base font-semibold leading-relaxed" style={{ color: "var(--text-primary)" }}>
                                {topic.memoryTrick}
                            </p>
                        </div>
                        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>Say this out loud 3 times to remember it! 🗣️</p>
                    </div>
                )}
            </div>
        </div>
    );
}
