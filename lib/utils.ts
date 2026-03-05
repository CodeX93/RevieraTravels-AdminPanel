export const AVATAR_COLORS = [
    "from-indigo-500 to-purple-600",
    "from-emerald-500 to-teal-600",
    "from-rose-500 to-pink-600",
    "from-amber-500 to-orange-600",
    "from-cyan-500 to-blue-600",
    "from-violet-500 to-purple-700",
];

export function avatarGrad(name: string): string {
    const h = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
    return AVATAR_COLORS[h % AVATAR_COLORS.length];
}

export function initials(name: string): string {
    return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

type Status = string;
export function statusBadge(status: Status): { color: string; label: string } {
    const map: Record<string, string> = {
        confirmed: "bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/20",
        pending: "bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/20",
        cancelled: "bg-red-500/15 text-red-400 ring-1 ring-red-500/20",
        active: "bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/20",
        inactive: "bg-red-500/15 text-red-400 ring-1 ring-red-500/20",
        success: "bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/20",
        refunded: "bg-red-500/15 text-red-400 ring-1 ring-red-500/20",
    };
    return {
        color: map[status] ?? "bg-indigo-500/15 text-indigo-400 ring-1 ring-indigo-500/20",
        label: status.charAt(0).toUpperCase() + status.slice(1),
    };
}
