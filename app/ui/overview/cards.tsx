import { 
    Banknote, 
    CreditCard, 
    Users, 
    Activity, 
    ArrowUpRight, 
    ArrowDownRight 
} from "lucide-react";

export default function CardWrapper() {
    return (
        <div className="grid grid-cols-2 gap-3 md:gap-6 mb-8">
            <Card 
                title="Total Revenue" 
                value="Rp 125.000.000" 
                icon={<Banknote className="h-5 w-5 md:h-6 md:w-6 text-brand-primary" />} 
                trend="+12%" 
                trendUp={true} 
            />
            <Card 
                title="Total Invoices" 
                value="1,245" 
                icon={<CreditCard className="h-5 w-5 md:h-6 md:w-6 text-brand-primary" />} 
                trend="+4%" 
                trendUp={true} 
            />
            <Card 
                title="Total Customers" 
                value="84" 
                icon={<Users className="h-5 w-5 md:h-6 md:w-6 text-brand-primary" />} 
                trend="-2%" 
                trendUp={false} 
            />
            <Card 
                title="Pending Amount" 
                value="Rp 34.000.000" 
                icon={<Activity className="h-5 w-5 md:h-6 md:w-6 text-brand-primary" />} 
                trend="+8%" 
                trendUp={false} 
            />
        </div>
    );
}

export function Card({ 
    title, 
    value, 
    icon, 
    trend, 
    trendUp 
}: { 
    title: string; 
    value: string; 
    icon: React.ReactNode; 
    trend: string; 
    trendUp: boolean; 
}) {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-brand-accent/40 p-4 md:p-6 flex flex-col group hover:shadow-md transition-all duration-300">
            {/* Judul di atas (Tengah) */}
            <h3 className="text-xs md:text-sm font-medium text-slate-500 truncate w-full text-center mb-2">{title}</h3>
            
            {/* Ikon di bawah judul (Tengah) */}
            <div className="mx-auto p-2 md:p-2.5 bg-brand-secondary/20 rounded-lg group-hover:scale-110 group-hover:bg-brand-secondary/30 transition-transform shadow-sm flex-shrink-0 w-max mb-1 md:mb-2">
                {icon}
            </div>

            {/* Wrapper dinamis menengahkan nilai dengan scroll horizontal otomatis jika teks terlalu panjang */}
            <div className="flex-grow flex items-center overflow-x-auto w-full mb-3 md:mb-4 scrollbar-thin scrollbar-thumb-brand-accent/50 scrollbar-track-transparent">
                <p 
                    className="text-lg md:text-2xl lg:text-3xl font-bold text-slate-800 text-center min-w-full whitespace-nowrap px-1"
                    title={value}
                >
                    {value}
                </p>
            </div>
            <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center text-xs md:text-sm font-medium">
                    <span className={`flex items-center gap-1.5 px-2 py-1 rounded-md shadow-sm ${trendUp ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>
                        {trendUp ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                        {trend}
                    </span>
                    <span className="text-slate-400 ml-2 truncate hidden sm:inline-block">vs last month</span>
                </div>
            </div>
        </div>
    );
}
