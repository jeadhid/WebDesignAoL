"use client";

import { useState, useEffect } from "react";
import { query, orderBy, limit, onSnapshot } from "firebase/firestore";
import { leaderboardCollection, LeaderboardEntry } from "@/lib/firestore";

export function useLeaderboard() {
    const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const q = query(leaderboardCollection, orderBy("totalPoints", "desc"), limit(50));

        const unsubscribe = onSnapshot(q,
            (snapshot) => {
                const data: LeaderboardEntry[] = [];
                snapshot.forEach((doc) => {
                    data.push(doc.data() as LeaderboardEntry);
                });
                setLeaderboard(data);
                setLoading(false);
            },
            (error) => {
                console.error("Error fetching leaderboard:", error);
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, []);

    return { leaderboard, loading };
}
