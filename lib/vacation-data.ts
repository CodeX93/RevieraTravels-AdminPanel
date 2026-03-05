export type Vacation = {
    id: string;
    destination: string;
    title: string;
    price: string;
    availability: string;
    status: "Available" | "Not Available";
    type: string;
    totalSpots: number;
    thumbnailFallback: string; // the gradient fallback till we have real images
};

export const VACATIONS: Vacation[] = [
    {
        id: "VAC-001",
        title: "Tropical Getaway",
        destination: "Maldives",
        price: "$2,500",
        availability: "$2,500",
        status: "Available",
        type: "Long Journey",
        totalSpots: 120,
        thumbnailFallback: "from-blue-400 to-cyan-300",
    },
    {
        id: "VAC-002",
        title: "Ski Adventure",
        destination: "Aspen",
        price: "$2,000",
        availability: "$2,000",
        status: "Not Available",
        type: "Sun Holiday",
        totalSpots: 50,
        thumbnailFallback: "from-slate-300 to-slate-500",
    },
    {
        id: "VAC-003",
        title: "City Exploration",
        destination: "Paris",
        price: "$1,800",
        availability: "$1,800",
        status: "Available",
        type: "City Trip",
        totalSpots: 200,
        thumbnailFallback: "from-rose-400 to-red-500",
    },
    {
        id: "VAC-004",
        title: "City Exploration",
        destination: "Paris",
        price: "$1,800",
        availability: "$1,800",
        status: "Available",
        type: "Last minute",
        totalSpots: 200,
        thumbnailFallback: "from-amber-400 to-orange-500",
    },
    {
        id: "VAC-005",
        title: "City Exploration",
        destination: "Paris",
        price: "$1,800",
        availability: "$1,800",
        status: "Available",
        type: "All Inclusive",
        totalSpots: 200,
        thumbnailFallback: "from-emerald-400 to-green-500",
    },
    {
        id: "VAC-006",
        title: "Desert Safari",
        destination: "Dubai",
        price: "$2,200",
        availability: "$2,200",
        status: "Not Available",
        type: "All Inclusive",
        totalSpots: 80,
        thumbnailFallback: "from-orange-300 to-yellow-500",
    },
    {
        id: "VAC-007",
        title: "Jungle Trek",
        destination: "Amazon",
        price: "$1,500",
        availability: "$1,500",
        status: "Available",
        type: "City Holiday",
        totalSpots: 60,
        thumbnailFallback: "from-green-600 to-emerald-800",
    },
];
