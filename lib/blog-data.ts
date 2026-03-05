export type Blog = {
    id: string;
    title: string;
    category: string;
    author: string;
    status: "Published" | "Draft";
    publishDate: string;
    thumbnailFallback: string; // gradient
};

export const BLOGS: Blog[] = [
    {
        id: "BLOG-001",
        title: "Tropical Getaway",
        category: "Travel",
        author: "Sophia Clark",
        status: "Published",
        publishDate: "2025-08-15",
        thumbnailFallback: "from-blue-400 to-cyan-300",
    },
    {
        id: "BLOG-002",
        title: "Ski Adventure",
        category: "Adventure",
        author: "Sophia Clark",
        status: "Draft",
        publishDate: "2025-08-15",
        thumbnailFallback: "from-slate-300 to-slate-500",
    },
    {
        id: "BLOG-003",
        title: "City Exploration",
        category: "Solo Travel",
        author: "Sophia Clark",
        status: "Published",
        publishDate: "2025-08-15",
        thumbnailFallback: "from-rose-400 to-red-500",
    },
    {
        id: "BLOG-004",
        title: "City Exploration",
        category: "Solo Travel",
        author: "Sophia Clark",
        status: "Published",
        publishDate: "2025-08-15",
        thumbnailFallback: "from-amber-400 to-orange-500",
    },
    {
        id: "BLOG-005",
        title: "City Exploration",
        category: "Solo Travel",
        author: "Sophia Clark",
        status: "Published",
        publishDate: "2025-08-15",
        thumbnailFallback: "from-emerald-400 to-green-500",
    },
    {
        id: "BLOG-006",
        title: "Desert Safari",
        category: "Solo Travel",
        author: "Sophia Clark",
        status: "Draft",
        publishDate: "2025-08-15",
        thumbnailFallback: "from-orange-300 to-yellow-500",
    },
    {
        id: "BLOG-007",
        title: "Jungle Trek",
        category: "Solo Travel",
        author: "Sophia Clark",
        status: "Published",
        publishDate: "2025-08-15",
        thumbnailFallback: "from-green-600 to-emerald-800",
    },
];
