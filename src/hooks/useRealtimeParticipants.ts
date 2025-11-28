"use client";

import { useState, useEffect } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { statsCollection } from "@/lib/firestore";

export function useRealtimeParticipants() {
    const [count, setCount] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onSnapshot(doc(statsCollection, "global"), (doc) => {
            if (doc.exists()) {
                setCount(doc.data().totalParticipants || 0);
            } else {
                setCount(0);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    return { count, loading };
}
