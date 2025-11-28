"use client";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { CheckCircle } from "lucide-react";

interface MissionProps {
    id: string;
    title: string;
    description: string;
    points: number;
    isJoined: boolean;
    isCompleted: boolean;
    onJoin: () => void;
    onComplete: () => void;
}

export default function MissionCard({
    title,
    description,
    points,
    isJoined,
    isCompleted,
    onJoin,
    onComplete
}: MissionProps) {
    return (
        <Card className={`border-l-4 ${isCompleted ? "border-green-500 bg-green-50" : "border-ocean-blue"}`}>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex-grow">
                    <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-lg text-gray-800">{title}</h4>
                        {isCompleted && <CheckCircle className="w-5 h-5 text-green-600" />}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{description}</p>
                    <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-1 rounded-full">
                        +{points} Poin
                    </span>
                </div>

                <div className="flex-shrink-0">
                    {isCompleted ? (
                        <Button disabled variant="ghost" className="text-green-600 font-bold">
                            Selesai
                        </Button>
                    ) : isJoined ? (
                        <Button onClick={onComplete} size="sm" className="bg-ocean-blue hover:bg-blue-700">
                            Klaim Misi
                        </Button>
                    ) : (
                        <Button onClick={onJoin} variant="outline" size="sm">
                            Gabung Misi
                        </Button>
                    )}
                </div>
            </div>
        </Card>
    );
}
