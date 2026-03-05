import { statusBadge } from "@/lib/utils";

export default function Badge({ status }: { status: string }) {
    const { color, label } = statusBadge(status);
    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${color}`}>
            {label}
        </span>
    );
}
