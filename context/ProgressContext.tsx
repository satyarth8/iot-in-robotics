"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

interface ProgressData {
    completedLevels: number[];
    quizScores: Record<string, number>;
    totalPoints: number;
    currentLevel: number;
    darkMode: boolean;
}

interface ProgressContextType extends ProgressData {
    completeLevel: (levelId: number, score: number) => void;
    setCurrentLevel: (id: number) => void;
    toggleDarkMode: () => void;
    getLevelProgress: (levelId: number) => boolean;
    overallProgress: number;
}

const ProgressContext = createContext<ProgressContextType | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
    const [data, setData] = useState<ProgressData>({
        completedLevels: [],
        quizScores: {},
        totalPoints: 0,
        currentLevel: 1,
        darkMode: true,
    });

    useEffect(() => {
        const saved = localStorage.getItem("iot-study-progress");
        if (saved) setData(JSON.parse(saved));
    }, []);

    const save = (newData: ProgressData) => {
        setData(newData);
        localStorage.setItem("iot-study-progress", JSON.stringify(newData));
    };

    const completeLevel = (levelId: number, score: number) => {
        const newData = {
            ...data,
            completedLevels: [...new Set([...data.completedLevels, levelId])],
            quizScores: { ...data.quizScores, [levelId]: score },
            totalPoints: data.totalPoints + score * 10,
        };
        save(newData);
    };

    const setCurrentLevel = (id: number) => save({ ...data, currentLevel: id });
    const toggleDarkMode = () => save({ ...data, darkMode: !data.darkMode });
    const getLevelProgress = (levelId: number) => data.completedLevels.includes(levelId);
    const overallProgress = Math.round((data.completedLevels.length / 7) * 100);

    return (
        <ProgressContext.Provider value={{ ...data, completeLevel, setCurrentLevel, toggleDarkMode, getLevelProgress, overallProgress }}>
            {children}
        </ProgressContext.Provider>
    );
}

export const useProgress = () => {
    const ctx = useContext(ProgressContext);
    if (!ctx) throw new Error("useProgress must be inside ProgressProvider");
    return ctx;
};
