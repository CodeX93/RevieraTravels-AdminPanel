import { avatarGrad, initials } from "@/lib/utils";

interface AvatarProps { name: string; size?: "sm" | "md"; }

export default function Avatar({ name, size = "md" }: AvatarProps) {
    const sz = size === "sm" ? "w-7 h-7 text-[10px]" : "w-9 h-9 text-xs";
    return (
        <div className={`${sz} flex-shrink-0 rounded-full bg-gradient-to-br ${avatarGrad(name)} flex items-center justify-center font-bold text-white`}>
            {initials(name)}
        </div>
    );
}
