import {
    UserPlus,
    FileCheck,
    GraduationCap,
    Clock,
} from "lucide-react";

const cards = [
    {
        title: "New Applications",
        value: "156",
        icon: UserPlus,
    },
    {
        title: "Pending Verification",
        value: "32",
        icon: FileCheck,
    },
    {
        title: "Admissions Approved",
        value: "98",
        icon: GraduationCap,
    },
    {
        title: "Interviews Scheduled",
        value: "14",
        icon: Clock,
    },
];

export default function StatsCards() {
    return (
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {cards.map((card) => (
                <div
                    key={card.title}
                    className="
                        bg-white
                        dark:bg-[#282A2C]
                        rounded-2xl
                        p-6
                        shadow-sm
                        border
                        border-slate-200
                        dark:border-slate-800
                    "
                >
                    <div className="flex justify-between items-center">

                        <div>
                            <p className="text-sm text-slate-500">
                                {card.title}
                            </p>

                            <h3 className="text-3xl font-bold mt-2">
                                {card.value}
                            </h3>
                        </div>

                        <div
                            className="
                                p-3
                                rounded-xl
                                bg-blue-50
                                dark:bg-slate-800
                            "
                        >
                            <card.icon
                                size={28}
                                className="text-primary"
                            />
                        </div>

                    </div>
                </div>
            ))}
        </div>
    );
}