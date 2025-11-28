import { LeaderboardEntry } from "@/lib/firestore";
import { clsx } from "clsx";
import { Medal } from "lucide-react";

interface LeaderboardRowProps {
    entry: LeaderboardEntry;
    rank: number;
    isCurrentUser: boolean;
}

export default function LeaderboardRow({ entry, rank, isCurrentUser }: LeaderboardRowProps) {
    return (
        <div
            className={clsx(
                "flex items-center justify-between p-4 rounded-xl border transition-all",
                isCurrentUser
                    ? "bg-green-50 border-forest-green shadow-md transform scale-[1.02]"
                    : "bg-white border-gray-100 hover:shadow-sm"
            )}
        >
            <div className="flex items-center gap-4">
                <div className={clsx(
                    "w-8 h-8 flex items-center justify-center rounded-full font-bold text-sm",
                    rank === 1 ? "bg-yellow-100 text-yellow-700" :
                        rank === 2 ? "bg-gray-100 text-gray-700" :
                            rank === 3 ? "bg-orange-100 text-orange-700" :
                                "bg-transparent text-gray-500"
                )}>
                    {rank <= 3 ? <Medal className="w-5 h-5" /> : rank}
                </div>

                <div className="flex flex-col">
                    <span className={clsx("font-medium", isCurrentUser ? "text-forest-green" : "text-gray-800")}>
                        {entry.name} {isCurrentUser && "(Kamu)"}
                    </span>
                    {rank === 1 && <span className="text-xs text-yellow-600">🏆 Champion</span>}
                </div>
            </div>

            <div className="font-bold text-forest-green">
                {entry.totalPoints} <span className="text-xs font-normal text-gray-500">pts</span>
            </div>
        </div>
    );
}
