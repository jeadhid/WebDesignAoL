"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
    current: number;
    max: number;
    label?: string;
}

export default function ProgressBar({ current, max, label }: ProgressBarProps) {
    const percentage = Math.min((current / max) * 100, 100);

    return (
        <div className="w-full">
            {label && (
                <div className="flex justify-between text-sm font-medium mb-1 text-gray-700">
                    <span>{label}</span>
                    <span>{current} / {max}</span>
                </div>
            )}
            <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                    className="h-full bg-gradient-to-r from-light-green to-forest-green"
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                />
            </div>
        </div>
    );
}
