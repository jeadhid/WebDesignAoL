import Card from "@/components/ui/Card";
import { UserAction } from "@/lib/firestore";

interface ActionCardProps {
    action: UserAction;
}

export default function ActionCard({ action }: ActionCardProps) {
    // Format timestamp
    const date = action.timestamp?.seconds
        ? new Date(action.timestamp.seconds * 1000).toLocaleDateString("id-ID", {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
        })
        : "Baru saja";

    return (
        <Card className="flex justify-between items-center py-4 px-6 bg-white border-l-4 border-forest-green">
            <div>
                <h4 className="font-bold text-gray-800">{action.title}</h4>
                <p className="text-xs text-gray-500">{date}</p>
            </div>
            <div className="flex items-center gap-1 bg-green-100 px-3 py-1 rounded-full text-forest-green font-bold text-sm">
                <span>+{action.points}</span>
                <span>pts</span>
            </div>
        </Card>
    );
}
