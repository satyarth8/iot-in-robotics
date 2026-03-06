"use client";
import { useState } from "react";
import { FlowStep } from "@/data/levels";

interface FlowDiagramProps {
    steps: FlowStep[];
}

export default function FlowDiagram({ steps }: FlowDiagramProps) {
    const [activeStep, setActiveStep] = useState<number | null>(null);

    return (
        <div className="flex flex-col items-center gap-1 py-4">
            {steps.map((step, i) => (
                <div key={i} className="flex flex-col items-center w-full">
                    <div
                        className="flow-node w-full max-w-sm cursor-pointer"
                        style={{ animationDelay: `${i * 0.1}s` }}
                        onClick={() => setActiveStep(activeStep === i ? null : i)}
                    >
                        <div
                            className="flex items-center gap-4 px-5 py-3.5 rounded-2xl w-full transition-all duration-300"
                            style={{
                                background: activeStep === i ? `${step.color}22` : "var(--glass-bg)",
                                border: `2px solid ${activeStep === i ? step.color : "var(--border-color)"}`,
                                borderLeft: `4px solid ${step.color}`,
                                boxShadow: activeStep === i ? `0 0 20px ${step.color}44` : "none",
                            }}
                        >
                            <span className="text-2xl">{step.icon}</span>
                            <div className="flex-1">
                                <span className="font-semibold text-sm" style={{ color: activeStep === i ? step.color : "var(--text-primary)" }}>
                                    {step.label}
                                </span>
                                <div className="text-xs mt-0.5" style={{ color: "var(--text-secondary)" }}>
                                    Step {i + 1} of {steps.length}
                                </div>
                            </div>
                            <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: step.color, boxShadow: `0 0 6px ${step.color}` }} />
                        </div>
                    </div>
                    {i < steps.length - 1 && (
                        <div className="flex flex-col items-center my-1 flow-arrow" style={{ color: steps[i].color }}>
                            <div className="w-0.5 h-5" style={{ background: `linear-gradient(to bottom, ${steps[i].color}, ${steps[i + 1].color})` }} />
                            <div style={{ color: steps[i + 1].color, fontSize: "1.2rem", marginTop: "-2px" }}>▼</div>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
