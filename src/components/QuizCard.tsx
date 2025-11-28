"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { CheckCircle, XCircle } from "lucide-react";
import { motion } from "framer-motion";

interface Question {
    id: number;
    text: string;
    options: string[];
    correctAnswer: number; // Index
}

interface QuizCardProps {
    question: Question;
    onAnswer: (isCorrect: boolean) => void;
}

export default function QuizCard({ question, onAnswer }: QuizCardProps) {
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);

    const handleSelect = (index: number) => {
        if (isAnswered) return;
        setSelectedOption(index);
        setIsAnswered(true);
        onAnswer(index === question.correctAnswer);
    };

    return (
        <Card className="max-w-xl mx-auto">
            <h3 className="text-xl font-bold text-gray-800 mb-6">{question.text}</h3>
            <div className="space-y-3">
                {question.options.map((option, index) => {
                    const isSelected = selectedOption === index;
                    const isCorrect = index === question.correctAnswer;

                    let buttonStyle = "w-full text-left justify-start p-4 border border-gray-200 hover:bg-gray-50";
                    if (isAnswered) {
                        if (isCorrect) buttonStyle = "w-full text-left justify-start p-4 bg-green-100 border-green-500 text-green-800";
                        else if (isSelected) buttonStyle = "w-full text-left justify-start p-4 bg-red-100 border-red-500 text-red-800";
                    }

                    return (
                        <motion.button
                            key={index}
                            onClick={() => handleSelect(index)}
                            disabled={isAnswered}
                            className={`rounded-xl transition-all ${buttonStyle}`}
                            whileTap={{ scale: 0.98 }}
                        >
                            <div className="flex items-center justify-between">
                                <span>{option}</span>
                                {isAnswered && isCorrect && <CheckCircle className="w-5 h-5 text-green-600" />}
                                {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-600" />}
                            </div>
                        </motion.button>
                    );
                })}
            </div>
        </Card>
    );
}
