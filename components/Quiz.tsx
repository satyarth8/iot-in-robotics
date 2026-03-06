"use client";
import { useState } from "react";
import { QuizQuestion } from "@/data/levels";
import { useProgress } from "@/context/ProgressContext";

interface QuizProps {
    questions: QuizQuestion[];
    levelId: number;
    onComplete: (score: number) => void;
}

export default function Quiz({ questions, levelId, onComplete }: QuizProps) {
    const [current, setCurrent] = useState(0);
    const [selected, setSelected] = useState<number | null>(null);
    const [answers, setAnswers] = useState<boolean[]>([]);
    const [showExplanation, setShowExplanation] = useState(false);
    const [finished, setFinished] = useState(false);
    const { completeLevel } = useProgress();

    const q = questions[current];
    const score = answers.filter(Boolean).length;

    const handleSelect = (idx: number) => {
        if (selected !== null) return;
        setSelected(idx);
        setShowExplanation(true);
    };

    const handleNext = () => {
        const newAnswers = [...answers, selected === q.correct];
        setAnswers(newAnswers);
        if (current < questions.length - 1) {
            setCurrent(current + 1);
            setSelected(null);
            setShowExplanation(false);
        } else {
            const finalScore = newAnswers.filter(Boolean).length;
            completeLevel(levelId, finalScore);
            onComplete(finalScore);
            setFinished(true);
        }
    };

    if (finished) {
        const pct = Math.round((score / questions.length) * 100);
        const emoji = pct === 100 ? "🏆" : pct >= 66 ? "🎉" : "📖";
        return (
            <div className="glass-card p-8 rounded-2xl text-center">
                <div className="text-6xl mb-4">{emoji}</div>
                <h3 className="text-2xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                    Quiz Complete!
                </h3>
                <p className="text-lg mb-4" style={{ color: "var(--text-secondary)" }}>
                    You scored <span className="font-bold" style={{ color: "#818cf8" }}>{score}/{questions.length}</span>
                </p>
                <div className="progress-bar mb-4 max-w-xs mx-auto">
                    <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    {pct === 100 ? "Perfect! You've mastered this level! 🌟" : pct >= 66 ? "Great job! Level completed ✅" : "Keep studying! You can retry by reviewing the material 💪"}
                </p>
                <div className="mt-4 text-xs px-4 py-2 rounded-lg inline-block" style={{ background: "rgba(99,102,241,0.15)", color: "#818cf8", border: "1px solid rgba(99,102,241,0.3)" }}>
                    +{score * 10} points earned
                </div>
            </div>
        );
    }

    return (
        <div className="glass-card p-6 rounded-2xl">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <span className="text-sm font-semibold px-3 py-1 rounded-full" style={{ background: "rgba(99,102,241,0.15)", color: "#818cf8", border: "1px solid rgba(99,102,241,0.3)" }}>
                    Question {current + 1} of {questions.length}
                </span>
                <div className="flex gap-1">
                    {questions.map((_, i) => (
                        <div key={i} className="w-8 h-1.5 rounded-full" style={{
                            background: i < current ? (answers[i] ? "#10b981" : "#ef4444") : i === current ? "#6366f1" : "var(--border-color)"
                        }} />
                    ))}
                </div>
            </div>

            {/* Question */}
            <h3 className="text-lg font-semibold mb-6 leading-relaxed" style={{ color: "var(--text-primary)" }}>{q.question}</h3>

            {/* Options */}
            <div className="flex flex-col gap-3 mb-6">
                {q.options.map((option, idx) => (
                    <button
                        key={idx}
                        onClick={() => handleSelect(idx)}
                        disabled={selected !== null}
                        className={`quiz-option ${selected !== null ? (idx === q.correct ? "correct" : idx === selected ? "wrong" : "") : ""}`}
                    >
                        <span className="inline-block w-6 h-6 rounded-full text-center leading-6 text-xs font-bold mr-3"
                            style={{ background: "rgba(99,102,241,0.15)", color: "#818cf8" }}>
                            {String.fromCharCode(65 + idx)}
                        </span>
                        {option}
                    </button>
                ))}
            </div>

            {/* Explanation */}
            {showExplanation && (
                <div className="rounded-xl p-4 mb-4" style={{
                    background: selected === q.correct ? "rgba(16,185,129,0.1)" : "rgba(239,68,68,0.1)",
                    border: `1px solid ${selected === q.correct ? "#10b98144" : "#ef444444"}`,
                }}>
                    <div className="flex items-center gap-2 mb-1">
                        <span>{selected === q.correct ? "✅" : "❌"}</span>
                        <span className="font-semibold text-sm" style={{ color: selected === q.correct ? "#10b981" : "#ef4444" }}>
                            {selected === q.correct ? "Correct!" : "Not quite!"}
                        </span>
                    </div>
                    <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{q.explanation}</p>
                </div>
            )}

            {selected !== null && (
                <button onClick={handleNext}
                    className="w-full py-3 rounded-xl font-semibold text-white transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
                    style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
                    {current < questions.length - 1 ? "Next Question →" : "Finish Quiz 🎯"}
                </button>
            )}
        </div>
    );
}
