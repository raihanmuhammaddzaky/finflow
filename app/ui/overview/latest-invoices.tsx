const recentInvoices = [
    { name: "Delba de Oliveira", email: "delba@oliveira.com", amount: "Rp 1.500.000" },
    { name: "Lee Robinson", email: "lee@robinson.com", amount: "Rp 3.200.000" },
    { name: "Hector Simpson", email: "hector@simpson.com", amount: "Rp 850.000" },
    { name: "Steven Tey", email: "steven@tey.com", amount: "Rp 4.100.000" },
    { name: "Steph Dietz", email: "steph@dietz.com", amount: "Rp 2.050.000" },
];

export default function LatestInvoices() {
    return (
        <div className="md:col-span-4 lg:col-span-3 bg-white rounded-2xl shadow-sm border border-brand-accent/40 p-6 flex flex-col">
            <h2 className="text-lg font-bold text-slate-800 mb-4">Recent Invoices</h2>
            <div className="flex-grow flex flex-col gap-4">
                {recentInvoices.map((invoice, i) => (
                    <div key={i} className="flex items-center justify-between border-b border-brand-accent/20 last:border-0 pb-4 last:pb-0">
                        <div className="flex items-center gap-4">
                            <div className="h-10 w-10 rounded-full bg-brand-tertiary/60 flex items-center justify-center text-brand-primary font-bold text-sm">
                                {invoice.name.charAt(0)}
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-slate-800">{invoice.name}</p>
                                <p className="text-xs text-slate-500">{invoice.email}</p>
                            </div>
                        </div>
                        <p className="text-sm font-medium text-slate-900">{invoice.amount}</p>
                    </div>
                ))}
            </div>
            <button className="mt-6 w-full py-2 text-sm font-medium text-brand-primary bg-brand-secondary/20 hover:bg-brand-primary hover:text-white rounded-lg transition-colors shadow-sm">
                View All
            </button>
        </div>
    );
}
