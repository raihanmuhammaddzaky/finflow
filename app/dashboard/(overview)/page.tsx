import RevenueChart from "../../ui/overview/revenue-chart";
import CardWrapper from "../../ui/overview/cards";
import LatestInvoices from "../../ui/overview/latest-invoices";

export default function Dashboard() {
    return (
        <main className="w-full">
            <h1 className="mb-8 text-2xl font-bold md:text-3xl text-slate-800">
                Dashboard Overview
            </h1>
            
            {/* Summary Cards */}
            <CardWrapper />

            <div className="grid gap-6 grid-cols-1 md:grid-cols-4 lg:grid-cols-8">
                {/* Revenue Chart */}
                <div className="md:col-span-4 lg:col-span-5 bg-white rounded-2xl shadow-sm border border-brand-accent/40 p-6 flex flex-col">
                    <h2 className="text-lg font-semibold text-slate-800 mb-2">Revenue Overview</h2>
                    <RevenueChart />
                </div>

                {/* Recent Invoices list */}
                <LatestInvoices />
            </div>
        </main>
    );
}
