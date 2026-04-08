export default function MealCard({ meal }: { meal: any }) {
    const getIcon = () => {
        switch (meal.meal_type) {
            case 'breakfast': return 'wb_twilight';
            case 'lunch': return 'light_mode';
            case 'dinner': return 'dark_mode';
            default: return 'restaurant';
        }
    }

    const getColor = (type: string) => {
        switch (type) {
            case 'breakfast': return 'text-orange-500 bg-orange-50';
            case 'lunch': return 'text-primary bg-primary/10';
            case 'dinner': return 'text-secondary bg-secondary/10';
            default: return 'text-tertiary bg-tertiary/10';
        }
    }

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-50 flex items-center justify-between hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 group">
            <div className="flex items-center gap-5">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${getColor(meal.meal_type)}`}>
                    <span className="material-symbols-outlined text-2xl font-black">{getIcon()}</span>
                </div>
                <div>
                    <h4 className="font-headline text-lg font-black text-on-surface capitalize leading-tight group-hover:text-primary transition-colors">{meal.meal_type}</h4>
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-0.5">
                        {new Date(meal.logged_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-8">
                <div className="text-right">
                    <div className="text-2xl font-black font-headline text-on-surface">
                        {meal.total_calories} <span className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter">Kcal</span>
                    </div>
                </div>
                <div className="flex flex-col gap-1.5 w-16">
                    <div className="h-1.5 w-full bg-primary/20 rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-[70%]"></div>
                    </div>
                    <div className="h-1.5 w-full bg-secondary/20 rounded-full overflow-hidden">
                        <div className="h-full bg-secondary w-1/2"></div>
                    </div>
                </div>
                <button className="material-symbols-outlined text-slate-300 hover:text-primary transition-colors">more_vert</button>
            </div>
        </div>
    );
}
