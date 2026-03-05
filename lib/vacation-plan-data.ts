export type VacationPlan = {
    id: string;
    type: string;
    destination: string;
    availability: string;
    status: "Available" | "Not Available";
    imageFallback: string; // gradient fallback
};

export const VACATION_PLANS: VacationPlan[] = [
    {
        id: "VP-001",
        type: "City Trip",
        destination: "Maldives",
        availability: "$2,500",
        status: "Available",
        imageFallback: "from-blue-400 to-cyan-300",
    },
    {
        id: "VP-002",
        type: "Last Minute Trip",
        destination: "Aspen",
        availability: "$3,000",
        status: "Not Available",
        imageFallback: "from-slate-300 to-slate-500",
    },
    {
        id: "VP-003",
        type: "Sun holiday",
        destination: "Paris",
        availability: "$1,800",
        status: "Available",
        imageFallback: "from-rose-400 to-red-500",
    },
    {
        id: "VP-004",
        type: "Car Holiday",
        destination: "Paris",
        availability: "$1,800",
        status: "Available",
        imageFallback: "from-amber-400 to-orange-500",
    },
    {
        id: "VP-005",
        type: "Long journeys",
        destination: "Paris",
        availability: "$1,800",
        status: "Available",
        imageFallback: "from-emerald-400 to-green-500",
    },
    {
        id: "VP-006",
        type: "All Inclusive",
        destination: "Dubai",
        availability: "$2,200",
        status: "Not Available",
        imageFallback: "from-orange-300 to-yellow-500",
    },
    {
        id: "VP-007",
        type: "Jungle Trek",
        destination: "Amazon",
        availability: "$1,500",
        status: "Available",
        imageFallback: "from-green-600 to-emerald-800",
    },
];
