export default function MacroRing({ percent, color }: { percent: number; color: string }) {
    const radius = 80;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percent / 100) * circumference;

    return (
        <svg className="w-full h-full transform -rotate-90">
            <circle
                cx="96"
                cy="96"
                r={radius}
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                className="text-slate-100"
            />
            <circle
                cx="96"
                cy="96"
                r={radius}
                stroke={color}
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
            />
        </svg>
    );
}
