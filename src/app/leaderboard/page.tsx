"use client";

import { useState } from "react";
import { useLeaderboard } from "@/hooks/useLeaderboard";
import { useAuth } from "@/components/AuthProvider";
import LeaderboardRow from "@/components/LeaderboardRow";
import Card from "@/components/ui/Card";
import { Search } from "lucide-react";
import { motion } from "framer-motion";

export default function LeaderboardPage() {
    const { leaderboard, loading } = useLeaderboard();
    const { user } = useAuth();
    const [searchTerm, setSearchTerm] = useState("");

    const filteredLeaderboard = leaderboard.filter(entry =>
        entry.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen py-12 px-4 md:px-8 bg-soft-neutral">
            <div className="max-w-3xl mx-auto space-y-8">

                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center space-y-4"
                >
                    <h1 className="text-3xl md:text-4xl font-bold text-forest-green">Papan Peringkat</h1>
                    <p className="text-gray-600">Lihat siapa yang paling aktif menyelamatkan bumi!</p>
                </motion.div>

                {/* Search Bar */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                >
                    <Card className="p-4 flex items-center gap-3">
                        <Search className="text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Cari nama pengguna..."
                            className="flex-grow outline-none text-gray-700 placeholder-gray-400"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </Card>
                </motion.div>

                {/* Leaderboard List */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-3"
                >
                    {loading ? (
                        <div className="text-center py-12">
                            <p className="text-gray-500">Memuat data...</p>
                        </div>
                    ) : filteredLeaderboard.length === 0 ? (
                        <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-300">
                            <p className="text-gray-500">Tidak ada pengguna ditemukan.</p>
                        </div>
                    ) : (
                        filteredLeaderboard.map((entry, index) => (
                            <LeaderboardRow
                                key={entry.uid}
                                entry={entry}
                                rank={index + 1}
                                isCurrentUser={user?.uid === entry.uid}
                            />
                        ))
                    )}
                </motion.div>

            </div>
        </div>
    );
}
