"use client";

import { useState, useEffect } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { usersCollection } from "@/lib/firestore";
import { useAuth } from "@/components/AuthProvider";

export function useUserPoints() {
    const { user } = useAuth();
    const [points, setPoints] = useState(0);
    const [level, setLevel] = useState("Leaf");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            setPoints(0);
            setLevel("Leaf");
            setLoading(false);
            return;
        }

        const unsubscribe = onSnapshot(doc(usersCollection, user.uid), (doc) => {
            if (doc.exists()) {
                const data = doc.data();
                const totalPoints = data.totalPoints || 0;
                setPoints(totalPoints);

                // Calculate Level
                if (totalPoints < 100) setLevel("Leaf");
                else if (totalPoints < 500) setLevel("Branch");
                else if (totalPoints < 1000) setLevel("Tree");
                else setLevel("Forest");
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, [user]);

    return { points, level, loading };
}
