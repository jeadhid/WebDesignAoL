"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/components/AuthProvider";
import { getUserData, joinMission, completeMission, addPoints, UserAction } from "@/lib/firestore";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import QuizCard from "@/components/QuizCard";
import MissionCard from "@/components/MissionCard";
import { motion } from "framer-motion";
import { clsx } from "clsx";

const QUIZ_QUESTIONS = [
    {
        id: 1,
        text: "Apa penyebab utama pemanasan global?",
        options: ["Efek Rumah Kaca", "Polusi Suara", "Limbah Plastik", "Hujan Asam"],
        correctAnswer: 0
    },
    {
        id: 2,
        text: "Gas manakah yang paling berkontribusi terhadap efek rumah kaca?",
        options: ["Oksigen", "Nitrogen", "Karbon Dioksida (CO2)", "Argon"],
        correctAnswer: 2
    },
    {
        id: 3,
        text: "Berapa target batas kenaikan suhu bumi dalam Perjanjian Paris?",
        options: ["5°C", "1.5°C", "3°C", "10°C"],
        correctAnswer: 1
    },
    {
        id: 4,
        text: "Apa dampak dari mencairnya es di kutub?",
        options: ["Kenaikan muka air laut", "Penurunan suhu bumi", "Berkurangnya air tawar", "Tidak ada dampak"],
        correctAnswer: 0
    },
    {
        id: 5,
        text: "Manakah energi terbarukan yang ramah lingkungan?",
        options: ["Batu Bara", "Minyak Bumi", "Tenaga Surya", "Gas Alam"],
        correctAnswer: 2
    }
];

const MISSIONS = [
    { id: "m1", title: "Minggu Tanpa Plastik", description: "Gunakan tas belanja sendiri dan botol minum selama seminggu penuh.", points: 100 },
    { id: "m2", title: "Tanam 1 Pohon", description: "Tanam satu pohon di lingkungan sekitarmu dan rawat.", points: 150 },
    { id: "m3", title: "Diet Karbon", description: "Tidak menggunakan kendaraan pribadi selama 3 hari.", points: 120 },
    { id: "m4", title: "Edukasi Teman", description: "Bagikan fakta tentang SDG 13 ke 5 temanmu.", points: 50 },
];

export default function EduLabPage() {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState<"quiz" | "missions">("quiz");
    const [activeMissions, setActiveMissions] = useState<string[]>([]);
    const [completedMissions, setCompletedMissions] = useState<string[]>([]);
    const [quizScore, setQuizScore] = useState(0);
    const [quizCompleted, setQuizCompleted] = useState(false);

    useEffect(() => {
        async function fetchData() {
            if (user) {
                const data = await getUserData(user.uid);
                if (data) {
                    setActiveMissions(data.activeMissions || []);
                    setCompletedMissions(data.completedMissions || []);
                }
            }
        }
        fetchData();
    }, [user]);

    const handleQuizAnswer = (isCorrect: boolean) => {
        if (isCorrect) setQuizScore(prev => prev + 1);
    };

    const finishQuiz = async () => {
        if (!user || quizCompleted) return;
        setQuizCompleted(true);
        const points = quizScore * 10; // 10 points per correct answer

        if (points > 0) {
            const action: UserAction = {
                id: Date.now().toString(),
                actionId: "quiz_complete",
                title: `Kuis Edukasi (${quizScore}/5 Benar)`,
                points: points,
                timestamp: new Date()
            };
            await addPoints(user.uid, points, action);
        }
    };

    const handleJoinMission = async (missionId: string) => {
        if (!user) return;
        await joinMission(user.uid, missionId);
        setActiveMissions(prev => [...prev, missionId]);
    };

    const handleCompleteMission = async (mission: typeof MISSIONS[0]) => {
        if (!user) return;
        await completeMission(user.uid, mission.id, mission.points, mission.title);
        setCompletedMissions(prev => [...prev, mission.id]);
    };

    return (
        <div className="min-h-screen py-12 px-4 md:px-8 bg-soft-neutral">
            <div className="max-w-4xl mx-auto space-y-8">

                <div className="text-center space-y-4">
                    <h1 className="text-3xl md:text-4xl font-bold text-forest-green">Edu Climate Lab & Misi</h1>
                    <p className="text-gray-600">Pelajari fakta iklim dan selesaikan misi untuk menyelamatkan bumi.</p>
                </div>

                {/* Tabs */}
                <div className="flex justify-center gap-4">
                    <button
                        onClick={() => setActiveTab("quiz")}
                        className={clsx(
                            "px-6 py-2 rounded-full font-bold transition-all",
                            activeTab === "quiz" ? "bg-forest-green text-white shadow-lg" : "bg-white text-gray-600 hover:bg-gray-50"
                        )}
                    >
                        Edu Quiz 🧠
                    </button>
                    <button
                        onClick={() => setActiveTab("missions")}
                        className={clsx(
                            "px-6 py-2 rounded-full font-bold transition-all",
                            activeTab === "missions" ? "bg-forest-green text-white shadow-lg" : "bg-white text-gray-600 hover:bg-gray-50"
                        )}
                    >
                        Misi Mingguan 🚀
                    </button>
                </div>

                {/* Content */}
                <div className="min-h-[400px]">
                    {activeTab === "quiz" ? (
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                        >
                            {!quizCompleted ? (
                                <>
                                    {QUIZ_QUESTIONS.map((q) => (
                                        <QuizCard key={q.id} question={q} onAnswer={handleQuizAnswer} />
                                    ))}
                                    <div className="text-center pt-8">
                                        <Button onClick={finishQuiz} size="lg">
                                            Selesai & Klaim Poin
                                        </Button>
                                    </div>
                                </>
                            ) : (
                                <Card className="text-center py-12">
                                    <h2 className="text-2xl font-bold text-forest-green mb-4">Selamat! 🎉</h2>
                                    <p className="text-lg text-gray-700 mb-6">
                                        Kamu menjawab <span className="font-bold">{quizScore}</span> dari {QUIZ_QUESTIONS.length} pertanyaan dengan benar.
                                    </p>
                                    <div className="text-4xl font-bold text-ocean-blue mb-2">+{quizScore * 10} Poin</div>
                                    <p className="text-sm text-gray-500">Poin telah ditambahkan ke profilmu.</p>
                                </Card>
                            )}
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-4"
                        >
                            {MISSIONS.map((mission) => (
                                <MissionCard
                                    key={mission.id}
                                    {...mission}
                                    isJoined={activeMissions.includes(mission.id)}
                                    isCompleted={completedMissions.includes(mission.id)}
                                    onJoin={() => handleJoinMission(mission.id)}
                                    onComplete={() => handleCompleteMission(mission)}
                                />
                            ))}
                        </motion.div>
                    )}
                </div>

            </div>
        </div>
    );
}
