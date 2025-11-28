import { db } from "./firebase";
import {
    collection,
    doc,
    getDoc,
    setDoc,
    updateDoc,
    increment,
    arrayUnion,
} from "firebase/firestore";

// User Types
export interface UserData {
    uid: string;
    name: string;
    email: string;
    totalPoints: number;
    level: string;
    actions: UserAction[];
    activeMissions?: string[];
    completedMissions?: string[];
}

export interface UserAction {
    id: string;
    actionId: string;
    title: string;
    points: number;
    timestamp: any; // Firestore Timestamp
}

export interface LeaderboardEntry {
    uid: string;
    name: string;
    totalPoints: number;
}

// Collection References
export const usersCollection = collection(db, "users");
export const leaderboardCollection = collection(db, "leaderboard");
export const statsCollection = collection(db, "stats");
export const missionsCollection = collection(db, "missions");

// Helper Functions

export const getUserData = async (uid: string) => {
    const userDoc = await getDoc(doc(usersCollection, uid));
    if (userDoc.exists()) {
        return userDoc.data() as UserData;
    }
    return null;
};

export const createUserProfile = async (uid: string, name: string, email: string) => {
    const userRef = doc(usersCollection, uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
        const newUser: UserData = {
            uid,
            name,
            email,
            totalPoints: 0,
            level: "Leaf",
            actions: [],
            activeMissions: [],
            completedMissions: [],
        };
        await setDoc(userRef, newUser);

        // Increment global participants
        const statsRef = doc(statsCollection, "global");
        await setDoc(statsRef, { totalParticipants: increment(1) }, { merge: true });
    }

    // Always check and ensure leaderboard entry exists (for existing users too)
    const leaderboardRef = doc(leaderboardCollection, uid);
    const leaderboardSnap = await getDoc(leaderboardRef);

    if (!leaderboardSnap.exists()) {
        await setDoc(leaderboardRef, {
            uid,
            name,
            totalPoints: 0
        });
    }
};

export const addPoints = async (uid: string, points: number, action: UserAction) => {
    const userRef = doc(usersCollection, uid);
    const leaderboardRef = doc(leaderboardCollection, uid);

    await updateDoc(userRef, {
        totalPoints: increment(points),
        actions: arrayUnion(action)
    });

    await updateDoc(leaderboardRef, {
        totalPoints: increment(points)
    });
};

export const joinMission = async (uid: string, missionId: string) => {
    const userRef = doc(usersCollection, uid);
    await updateDoc(userRef, {
        activeMissions: arrayUnion(missionId)
    });
};

export const completeMission = async (uid: string, missionId: string, points: number, title: string) => {
    const userRef = doc(usersCollection, uid);
    const leaderboardRef = doc(leaderboardCollection, uid);

    const action: UserAction = {
        id: Date.now().toString(),
        actionId: missionId,
        title: `Misi Selesai: ${title}`,
        points: points,
        timestamp: new Date()
    };

    await updateDoc(userRef, {
        totalPoints: increment(points),
        actions: arrayUnion(action),
        completedMissions: arrayUnion(missionId),
    });

    await updateDoc(leaderboardRef, {
        totalPoints: increment(points)
    });
};

export const syncLeaderboard = async (uid: string) => {
    const userRef = doc(usersCollection, uid);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
        const userData = userSnap.data() as UserData;
        const leaderboardRef = doc(leaderboardCollection, uid);

        // Overwrite leaderboard entry with correct data from user profile
        await setDoc(leaderboardRef, {
            uid: userData.uid,
            name: userData.name,
            totalPoints: userData.totalPoints
        }, { merge: true });
    }
};
