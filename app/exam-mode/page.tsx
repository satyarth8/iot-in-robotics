"use client";
import { useState, useEffect } from "react";
import { examQuestions, flashCards, revisionTopics } from "@/data/examData";
import AppLayout from "@/components/AppLayout";
import { useProgress } from "@/context/ProgressContext";

type ExamTab = "revision" | "questions" | "flashcards" | "mindmap";

export default function ExamModePage() {
    const [activeTab, setActiveTab] = useState<ExamTab>("revision");
    const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set());
    const [expandedQ, setExpandedQ] = useState<string | null>(null);
    const [flashFilter, setFlashFilter] = useState("All");
    const { darkMode } = useProgress();

    useEffect(() => {
        document.documentElement.className = darkMode ? "" : "light";
    }, [darkMode]);

    const categories = ["All", ...Array.from(new Set(flashCards.map(f => f.category)))];
    const filteredCards = flashFilter === "All" ? flashCards : flashCards.filter(f => f.category === flashFilter);

    const tabs = [
        { key: "revision", label: "📋 Rapid Revision", icon: "📋" },
        { key: "questions", label: "📝 7-Mark Q&As", icon: "📝" },
        { key: "flashcards", label: "🃏 Flashcards", icon: "🃏" },
        { key: "mindmap", label: "🧠 Mind Map", icon: "🧠" },
    ] as const;

    return (
        <AppLayout>
            <div className="min-h-screen" style={{ color: "var(--text-primary)" }}>
                {/* Header */}
                <div className="relative px-6 py-10 md:px-12 text-center overflow-hidden"
                    style={{ background: "linear-gradient(135deg, #f43f5e22 0%, #be123c11 50%, #f43f5e08 100%)", borderBottom: "1px solid rgba(244,63,94,0.3)" }}>
                    <div className="absolute inset-0 opacity-5"
                        style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #f43f5e 0%, transparent 50%), radial-gradient(circle at 80% 50%, #6366f1 0%, transparent 50%)" }} />
                    <div className="relative z-10 max-w-3xl mx-auto">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 text-sm font-bold"
                            style={{ background: "rgba(244,63,94,0.15)", color: "#f43f5e", border: "1px solid rgba(244,63,94,0.3)" }}>
                            🎯 EXAM MODE
                        </div>
                        <h1 className="text-3xl md:text-4xl font-black mb-3" style={{ color: "var(--text-primary)" }}>
                            Final Exam Preparation
                        </h1>
                        <p style={{ color: "var(--text-secondary)" }}>
                            Rapid revision · 7-mark structured answers · Flashcards · Full mind map
                        </p>
                        <div className="flex justify-center gap-4 mt-5 flex-wrap">
                            {[
                                { label: `${revisionTopics.length} Topics`, icon: "📋" },
                                { label: `${examQuestions.length} Q&As`, icon: "📝" },
                                { label: `${flashCards.length} Flashcards`, icon: "🃏" },
                            ].map(s => (
                                <div key={s.label} className="px-4 py-2 rounded-xl text-sm font-semibold"
                                    style={{ background: "rgba(244,63,94,0.1)", color: "#f43f5e", border: "1px solid rgba(244,63,94,0.25)" }}>
                                    {s.icon} {s.label}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="sticky top-0 z-20 px-6 py-3 flex gap-2 overflow-x-auto" style={{ background: "var(--bg-primary)", borderBottom: "1px solid var(--border-color)" }}>
                    {tabs.map(tab => (
                        <button key={tab.key} onClick={() => setActiveTab(tab.key as ExamTab)}
                            className={`px-5 py-2 rounded-xl font-semibold text-sm whitespace-nowrap transition-all duration-200 flex-shrink-0 ${activeTab === tab.key ? "text-white" : ""}`}
                            style={{
                                background: activeTab === tab.key ? "linear-gradient(135deg, #f43f5e, #be123c)" : "var(--glass-bg)",
                                border: activeTab === tab.key ? "none" : "1px solid var(--border-color)",
                                color: activeTab === tab.key ? "white" : "var(--text-secondary)",
                            }}>
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="max-w-5xl mx-auto px-6 py-8 md:px-12">

                    {/* RAPID REVISION */}
                    {activeTab === "revision" && (
                        <div>
                            <h2 className="text-xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>
                                ⚡ Rapid Revision Sheet — All Topics
                            </h2>
                            <div className="grid md:grid-cols-2 gap-4">
                                {revisionTopics.map((topic, i) => (
                                    <div key={i} className="rounded-2xl p-5 glass-card"
                                        style={{ border: `1px solid ${topic.color}33`, background: `${topic.color}07` }}>
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
                                                style={{ background: `${topic.color}25`, color: topic.color }}>
                                                {i + 1}
                                            </div>
                                            <h3 className="font-bold text-sm" style={{ color: topic.color }}>{topic.title}</h3>
                                        </div>
                                        <ul className="space-y-2">
                                            {topic.points.map((p, j) => (
                                                <li key={j} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                                                    <span className="text-base leading-5 flex-shrink-0" style={{ color: topic.color }}>→</span>
                                                    {p}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>

                            {/* Quick reference table */}
                            <div className="mt-8 rounded-2xl overflow-hidden" style={{ border: "1px solid var(--border-color)" }}>
                                <div className="px-5 py-3 font-bold text-sm" style={{ background: "rgba(99,102,241,0.12)", color: "#818cf8" }}>
                                    📊 Platform Comparison Table
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr style={{ borderBottom: "1px solid var(--border-color)", background: "var(--glass-bg)" }}>
                                                {["Feature", "AWS IoT", "Azure IoT", "Google Cloud IoT"].map(h => (
                                                    <th key={h} className="px-4 py-3 text-left font-semibold text-xs" style={{ color: "var(--text-secondary)" }}>{h}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {[
                                                ["Edge Extension", "Greengrass", "IoT Edge", "Cloud IoT Edge"],
                                                ["Device State", "Device Shadow", "Device Twin", "Device Registry"],
                                                ["Virtual Env", "—", "Digital Twins", "—"],
                                                ["AI/ML", "SageMaker", "Azure ML", "Vertex AI (Best)"],
                                                ["Analytics", "Kinesis", "Stream Analytics", "BigQuery"],
                                                ["Protocol", "MQTT/HTTPS", "MQTT/AMQP/HTTPS", "MQTT/HTTP"],
                                                ["Best For", "General IoT", "Enterprise", "AI-driven Robotics"],
                                            ].map((row, i) => (
                                                <tr key={i} style={{ borderBottom: "1px solid var(--border-color)", background: i % 2 === 0 ? "transparent" : "var(--glass-bg)" }}>
                                                    {row.map((cell, j) => (
                                                        <td key={j} className="px-4 py-3" style={{ color: j === 0 ? "#818cf8" : "var(--text-secondary)", fontWeight: j === 0 ? 600 : 400 }}>{cell}</td>
                                                    ))}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* 7-MARK QUESTIONS */}
                    {activeTab === "questions" && (
                        <div>
                            <div className="rounded-2xl p-4 mb-6 flex gap-3" style={{ background: "rgba(244,63,94,0.08)", border: "1px solid rgba(244,63,94,0.25)" }}>
                                <span className="text-2xl">💡</span>
                                <div>
                                    <p className="font-semibold text-sm" style={{ color: "#f43f5e" }}>Exam Strategy</p>
                                    <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Each answer below has 7-8 points. Write 7 clear bullet points for full marks. Start with a definition, then expand with key features/examples.</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {examQuestions.map((q, i) => (
                                    <div key={q.id} className="rounded-2xl overflow-hidden" style={{ border: "1px solid var(--border-color)" }}>
                                        <button
                                            onClick={() => setExpandedQ(expandedQ === q.id ? null : q.id)}
                                            className="w-full text-left p-5 flex items-start gap-4 transition-all duration-200"
                                            style={{ background: expandedQ === q.id ? "rgba(244,63,94,0.08)" : "var(--glass-bg)" }}>
                                            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black flex-shrink-0 text-white"
                                                style={{ background: "linear-gradient(135deg, #f43f5e, #be123c)" }}>
                                                Q{i + 1}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1 flex-wrap">
                                                    <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                                                        style={{ background: "rgba(99,102,241,0.15)", color: "#818cf8" }}>{q.unit}</span>
                                                    <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                                                        style={{ background: "rgba(244,63,94,0.15)", color: "#f43f5e" }}>{q.marks} Marks</span>
                                                </div>
                                                <p className="font-semibold text-sm" style={{ color: "var(--text-primary)" }}>{q.question}</p>
                                            </div>
                                            <span style={{ color: "var(--text-secondary)", transform: expandedQ === q.id ? "rotate(180deg)" : "none", transition: "transform 0.3s" }}>▼</span>
                                        </button>

                                        {expandedQ === q.id && (
                                            <div className="px-5 pb-5" style={{ borderTop: "1px solid var(--border-color)" }}>
                                                {q.tip && (
                                                    <div className="my-3 px-4 py-2 rounded-xl text-xs font-medium"
                                                        style={{ background: "rgba(245,158,11,0.1)", color: "#f59e0b", border: "1px solid rgba(245,158,11,0.25)" }}>
                                                        💡 Tip: {q.tip}
                                                    </div>
                                                )}
                                                <div className="space-y-2 mt-3">
                                                    {q.answer.map((point, j) => (
                                                        <div key={j} className="exam-bullet">
                                                            <span className="num-bullet">{j + 1}</span>
                                                            <p className="text-sm flex-1" style={{ color: "var(--text-primary)" }}>{point}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* FLASHCARDS */}
                    {activeTab === "flashcards" && (
                        <div>
                            <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                                <h2 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>🃏 Flashcards</h2>
                                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Click any card to reveal the answer</p>
                            </div>

                            {/* Category filter */}
                            <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
                                {categories.map(cat => (
                                    <button key={cat} onClick={() => setFlashFilter(cat)}
                                        className="px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex-shrink-0"
                                        style={{
                                            background: flashFilter === cat ? "linear-gradient(135deg, #f43f5e, #be123c)" : "var(--glass-bg)",
                                            border: flashFilter === cat ? "none" : "1px solid var(--border-color)",
                                            color: flashFilter === cat ? "white" : "var(--text-secondary)",
                                        }}>
                                        {cat}
                                    </button>
                                ))}
                            </div>

                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {filteredCards.map((card) => {
                                    const isFlipped = flippedCards.has(card.id);
                                    return (
                                        <div key={card.id}
                                            className={`flashcard-container ${isFlipped ? "flipped" : ""}`}
                                            onClick={() => {
                                                const newSet = new Set(flippedCards);
                                                isFlipped ? newSet.delete(card.id) : newSet.add(card.id);
                                                setFlippedCards(newSet);
                                            }}>
                                            <div className="flashcard-inner">
                                                {/* Front */}
                                                <div className="flashcard-front" style={{ background: "linear-gradient(135deg, #6366f133, #8b5cf622)", border: "2px solid rgba(99,102,241,0.4)" }}>
                                                    <div className="text-center">
                                                        <div className="text-xs mb-2 font-semibold" style={{ color: "#818cf8" }}>{card.category}</div>
                                                        <p className="font-bold text-base" style={{ color: "var(--text-primary)" }}>{card.front}</p>
                                                        <p className="text-xs mt-3" style={{ color: "var(--text-secondary)" }}>Tap to reveal →</p>
                                                    </div>
                                                </div>
                                                {/* Back */}
                                                <div className="flashcard-back" style={{ background: "linear-gradient(135deg, #f43f5e22, #be123c11)", border: "2px solid rgba(244,63,94,0.4)" }}>
                                                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-primary)" }}>{card.back}</p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* MIND MAP */}
                    {activeTab === "mindmap" && (
                        <div>
                            <h2 className="text-xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>🧠 IoT Robotics Mind Map</h2>
                            <p className="text-sm mb-8" style={{ color: "var(--text-secondary)" }}>How all concepts connect together</p>

                            <div className="flex flex-col items-center gap-6">
                                {/* Central Node */}
                                <div className="mindmap-node w-48 h-20 rounded-2xl flex items-center justify-center text-center font-black text-lg text-white"
                                    style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)", boxShadow: "0 0 40px rgba(99,102,241,0.5)" }}>
                                    🤖 IoT Robotics
                                </div>

                                {/* Four branches */}
                                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {[
                                        {
                                            title: "☁️ IoT Platforms", color: "#8b5cf6",
                                            children: ["AWS IoT Core", "Azure IoT Hub", "Google Cloud IoT", "Device Shadow/Twin", "Rules Engine"],
                                        },
                                        {
                                            title: "🔗 Middleware", color: "#14b8a6",
                                            children: ["ROS (Nodes/Topics)", "Node-RED", "MQTT Broker", "Pub-Subscribe Pattern", "Data Translation"],
                                        },
                                        {
                                            title: "⚡ Edge Computing", color: "#f59e0b",
                                            children: ["Low Latency (<10ms)", "NVIDIA Jetson", "Offline Operation", "AWS Greengrass", "Azure IoT Edge"],
                                        },
                                        {
                                            title: "🤖 Applications", color: "#10b981",
                                            children: ["Smart Robots", "Mobile (SLAM)", "IIoT Factory", "Healthcare Robots", "Delivery Robots"],
                                        },
                                        {
                                            title: "📋 Case Studies", color: "#f43f5e",
                                            children: ["Drones (RTK GPS)", "Amazon Kiva (750K robots)", "AgriRobots (NDVI)", "Predictive Maintenance", "Swarm Coordination"],
                                        },
                                        {
                                            title: "🛠️ Mini Project", color: "#6366f1",
                                            children: ["ESP32 + AWS IoT", "MQTT Commands", "L298N Motor Driver", "X.509 Security", "Web Control UI"],
                                        },
                                    ].map((branch, i) => (
                                        <div key={i} className="mindmap-node rounded-2xl overflow-hidden"
                                            style={{ border: `2px solid ${branch.color}44`, background: `${branch.color}08` }}>
                                            <div className="px-4 py-3 font-bold text-sm" style={{ background: `${branch.color}20`, color: branch.color }}>
                                                {branch.title}
                                            </div>
                                            <div className="p-4 grid grid-cols-1 gap-2">
                                                {branch.children.map((child, j) => (
                                                    <div key={j} className="flex items-center gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                                                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: branch.color }} />
                                                        {child}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Connections explanation */}
                                <div className="mt-4 w-full rounded-2xl p-6"
                                    style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)" }}>
                                    <h3 className="font-bold mb-4 text-sm" style={{ color: "#818cf8" }}>🔗 How They Connect</h3>
                                    <div className="grid md:grid-cols-2 gap-3">
                                        {[
                                            { from: "IoT Platforms", to: "Middleware", via: "Middleware connects devices to cloud platforms (MQTT, ROS-bridge)" },
                                            { from: "Edge Computing", to: "Platforms", via: "Greengrass/IoT Edge runs cloud workloads locally" },
                                            { from: "Middleware", to: "Applications", via: "ROS enables smart robots, mobile robots, industrial robots" },
                                            { from: "All above", to: "Case Studies", via: "Drones, Warehouse, AgriRobots use all concepts combined" },
                                        ].map((conn, i) => (
                                            <div key={i} className="text-xs p-3 rounded-xl" style={{ background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.2)" }}>
                                                <span className="font-semibold" style={{ color: "#818cf8" }}>{conn.from}</span>
                                                <span style={{ color: "var(--text-secondary)" }}> → </span>
                                                <span className="font-semibold" style={{ color: "#06b6d4" }}>{conn.to}</span>
                                                <p className="mt-1" style={{ color: "var(--text-secondary)" }}>{conn.via}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
