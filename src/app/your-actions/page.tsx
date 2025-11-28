"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/components/AuthProvider";
import { useUserPoints } from "@/hooks/useUserPoints";
import { useRouter } from "next/navigation";
import { addPoints, UserAction, getUserData } from "@/lib/firestore";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import ProgressBar from "@/components/ProgressBar";
import ActionCard from "@/components/ActionCard";
import { motion } from "framer-motion";
import { Timestamp } from "firebase/firestore";

const AVAILABLE_ACTIONS = [
    { id: "act_1", title: "Membawa Botol Minum Sendiri", points: 10 },
    { id: "act_2", title: "Menggunakan Transportasi Umum", points: 20 },
    { id: "act_3", title: "Mendaur Ulang Sampah", points: 15 },
    { id: "act_4", title: "Tidak Menggunakan Sedotan Plastik", points: 5 },
    { id: "act_5", title: "Menanam Pohon / Tanaman", points: 50 },
    { id: "act_6", title: "Hemat Listrik (Matikan Lampu)", points: 10 },
    { id: "act_7", title: "Makan Makanan Berbasis Nabati", points: 25 },
];

export default function YourActionsPage() {
    const { user, loading: authLoading } = useAuth();
    const { points, level, loading: pointsLoading } = useUserPoints();
    const router = useRouter();

    const [selectedActionId, setSelectedActionId] = useState(AVAILABLE_ACTIONS[0].id);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [history, setHistory] = useState<UserAction[]>([]);

    // Redirect if not logged in
    useEffect(() => {
        if (!authLoading && !user) {
            router.push("/");
        }
    }, [user, authLoading, router]);

    // Fetch history
    useEffect(() => {
        async function fetchHistory() {
            if (user) {
                const data = await getUserData(user.uid);
                if (data && data.actions) {
                    // Sort by timestamp desc
                    const sorted = [...data.actions].sort((a, b) => {
                        const tA = a.timestamp?.seconds || 0;
                        const tB = b.timestamp?.seconds || 0;
                        return tB - tA;
                    });
                    setHistory(sorted);
                }
            }
        }
        fetchHistory();
    }, [user, points]); // Re-fetch when points change (implies action added)

    const handleLogAction = async () => {
        if (!user || isSubmitting) return;

        setIsSubmitting(true);
        const actionDef = AVAILABLE_ACTIONS.find(a => a.id === selectedActionId);
        if (!actionDef) return;

        const newAction: UserAction = {
            id: Date.now().toString(),
            actionId: actionDef.id,
            title: actionDef.title,
            points: actionDef.points,
            timestamp: Timestamp.now()
        };

        try {
            await addPoints(user.uid, actionDef.points, newAction);
            // History update will be triggered by points change (via useUserPoints hook)
            // setHistory(prev => [newAction, ...prev]);
        } catch (error) {
            console.error("Failed to log action", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (authLoading || pointsLoading) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    if (!user) return null; // Will redirect

    // Level calculation for progress bar
    let nextLevelPoints = 100;
    if (level === "Branch") nextLevelPoints = 500;
    if (level === "Tree") nextLevelPoints = 1000;
    if (level === "Forest") nextLevelPoints = 5000; // Cap

    return (
        <div className="min-h-screen py-12 px-4 md:px-8 bg-soft-neutral">
            <div className="max-w-4xl mx-auto space-y-8">

                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center md:text-left"
                >
                    <h1 className="text-3xl font-bold text-forest-green">Halo, {user.displayName} 👋</h1>
                    <p className="text-gray-600">Catat aksi hijaumu hari ini!</p>
                </motion.div>

                {/* Stats Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                >
                    <Card className="bg-gradient-to-br from-forest-green to-green-800 text-white border-none">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                            <div className="text-center md:text-left">
                                <p className="text-green-200 text-sm font-medium uppercase tracking-wider">Total Poin</p>
                                <h2 className="text-5xl font-bold">{points}</h2>
                            </div>

                            <div className="w-full md:w-1/2 space-y-2">
                                <div className="flex justify-between items-end">
                                    <span className="text-xl font-bold text-yellow-300">{level}</span>
                                    <span className="text-xs text-green-200">Menuju Level Berikutnya</span>
                                </div>
                                <ProgressBar current={points} max={nextLevelPoints} />
                            </div>
                        </div>
                    </Card>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* Action Form */}
                    <motion.div
                        className="md:col-span-1"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <Card className="sticky top-24">
                            <h3 className="font-bold text-lg mb-4 text-gray-800">Catat Aksi Baru</h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Pilih Aksi</label>
                                    <select
                                        className="w-full p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-forest-green focus:border-transparent outline-none"
                                        value={selectedActionId}
                                        onChange={(e) => setSelectedActionId(e.target.value)}
                                    >
                                        {AVAILABLE_ACTIONS.map(action => (
                                            <option key={action.id} value={action.id}>
                                                {action.title} (+{action.points} pts)
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="bg-green-50 p-3 rounded-lg text-center">
                                    <span className="text-gray-600 text-sm">Poin yang didapat:</span>
                                    <div className="text-2xl font-bold text-forest-green">
                                        +{AVAILABLE_ACTIONS.find(a => a.id === selectedActionId)?.points}
                                    </div>
                                </div>

                                <Button
                                    onClick={handleLogAction}
                                    disabled={isSubmitting}
                                    className="w-full"
                                >
                                    {isSubmitting ? "Menyimpan..." : "Simpan Aksi"}
                                </Button>
                            </div>
                        </Card>
                    </motion.div>

                    {/* History List */}
                    <motion.div
                        className="md:col-span-2 space-y-4"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <h3 className="font-bold text-lg text-gray-800">Riwayat Aksi</h3>
                        {history.length === 0 ? (
                            <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-300">
                                <p className="text-gray-500">Belum ada aksi yang dicatat. Mulai sekarang!</p>
                            </div>
                        ) : (
                            history.map((action) => (
                                <ActionCard key={action.id} action={action} />
                            ))
                        )}
                    </motion.div>
                </div>

            </div>
        </div>
    );
}
