import type { Insight } from '../types';

export default function InsightBadge({ insight }: { insight: Insight }) {
    const getStyles = () => {
        switch (insight.type) {
            case 'danger': return 'bg-red-500/10 border-red-500/20 text-red-400';
            case 'warning': return 'bg-orange-500/10 border-orange-500/20 text-orange-400';
            case 'info': return 'bg-primary/10 border-primary/20 text-primary';
            default: return 'bg-slate-500/10 border-slate-500/20 text-slate-400';
        }
    };

    const getIcon = () => {
        switch (insight.type) {
            case 'danger': return 'error';
            case 'warning': return 'warning';
            case 'info': return 'info';
            default: return 'data_thresholding';
        }
    };

    return (
        <div className={`p-5 rounded-2xl border ${getStyles()} transition-all hover:scale-[1.02] cursor-default flex gap-4 items-start`}>
            <span className="material-symbols-outlined shrink-0 mt-0.5">{getIcon()}</span>
            <div>
                <h4 className="font-black text-sm mb-1 font-headline">{insight.title}</h4>
                <p className="text-xs opacity-80 leading-relaxed font-medium">{insight.message}</p>
            </div>
        </div>
    );
}
