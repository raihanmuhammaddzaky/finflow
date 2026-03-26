import { Search } from "lucide-react";

export default function Customers() {
    return (
        <main className="w-full">
            <h1 className="mb-8 text-2xl font-bold md:text-3xl text-slate-800">
                Customers
            </h1>
            
            <div className="mt-4 flex items-center justify-between gap-2 md:mt-8 mb-6">
                <div className="relative flex flex-1 flex-shrink-0">
                    <label htmlFor="search" className="sr-only">
                        Search
                    </label>
                    <input
                        className="peer block w-full rounded-xl border border-brand-accent/30 py-3 pl-10 text-sm outline-2 placeholder:text-slate-500 focus:border-brand-primary focus:ring-brand-primary"
                        placeholder="Search customers..."
                    />
                    <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 peer-focus:text-slate-900" />
                </div>
            </div>

            {/* Customers Table */}
            <div className="mt-6 flow-root">
                <div className="inline-block min-w-full align-middle">
                    <div className="rounded-2xl border border-brand-accent/40 bg-white shadow-sm p-2 md:pt-0">
                        <div className="md:hidden">
                            {/* Mobile View */}
                            {customers.map((customer) => (
                                <div key={customer.id} className="mb-2 w-full rounded-xl bg-white p-4 border border-brand-accent/20 shadow-sm last:mb-0">
                                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                                        <div>
                                            <div className="mb-2 flex items-center">
                                                <div className="h-8 w-8 rounded-full bg-brand-secondary/20 flex items-center justify-center text-brand-primary font-bold text-xs mr-3">
                                                    {customer.name.charAt(0)}
                                                </div>
                                                <p className="text-sm font-semibold text-slate-800">{customer.name}</p>
                                            </div>
                                            <p className="text-sm text-slate-500">{customer.email}</p>
                                        </div>
                                    </div>
                                    <div className="flex w-full items-center justify-between pt-4">
                                        <div>
                                            <p className="text-xs text-slate-500 font-medium">Pending</p>
                                            <p className="text-sm font-semibold text-slate-800">{customer.total_pending}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 font-medium text-right">Paid</p>
                                            <p className="text-sm font-semibold text-slate-800 text-right">{customer.total_paid}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <table className="hidden min-w-full text-slate-900 md:table">
                            <thead className="rounded-lg text-left text-sm font-medium text-slate-500">
                                <tr>
                                    <th scope="col" className="px-4 py-5 font-semibold sm:pl-6">Name</th>
                                    <th scope="col" className="px-3 py-5 font-semibold">Email</th>
                                    <th scope="col" className="px-3 py-5 font-semibold text-center">Total Invoices</th>
                                    <th scope="col" className="px-3 py-5 font-semibold text-right">Total Pending</th>
                                    <th scope="col" className="px-3 py-5 font-semibold text-right sm:pr-6">Total Paid</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white">
                                {customers.map((customer) => (
                                    <tr 
                                        key={customer.id}
                                        className="w-full border-b border-brand-accent/20 py-3 text-sm last-of-type:border-none [&:first-child>td:first-child]:rounded-tl-xl [&:first-child>td:last-child]:rounded-tr-xl [&:last-child>td:first-child]:rounded-bl-xl [&:last-child>td:last-child]:rounded-br-xl hover:bg-brand-secondary/10 transition-colors"
                                    >
                                        <td className="whitespace-nowrap py-4 pl-4 sm:pl-6">
                                            <div className="flex items-center gap-3">
                                                <div className="h-8 w-8 rounded-full bg-brand-secondary/20 flex items-center justify-center text-brand-primary font-bold text-xs">
                                                    {customer.name.charAt(0)}
                                                </div>
                                                <p className="font-medium text-slate-800">{customer.name}</p>
                                            </div>
                                        </td>
                                        <td className="whitespace-nowrap py-4 px-3 text-slate-500">
                                            {customer.email}
                                        </td>
                                        <td className="whitespace-nowrap py-4 px-3 text-center text-slate-800">
                                            {customer.total_invoices}
                                        </td>
                                        <td className="whitespace-nowrap py-4 px-3 text-right font-medium text-amber-600">
                                            {customer.total_pending}
                                        </td>
                                        <td className="whitespace-nowrap py-4 px-3 text-right font-medium text-emerald-600 sm:pr-6">
                                            {customer.total_paid}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            
            <div className="mt-5 flex w-full justify-center">
                {/* Pagination Placeholder */}
                <div className="flex items-center gap-2">
                    <button className="px-3 py-1 bg-white border border-slate-200 rounded-md text-sm text-slate-500 cursor-not-allowed hidden sm:block">Prev</button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-md bg-brand-primary text-white text-sm font-medium">1</button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-md bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-medium">2</button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-md bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-medium">3</button>
                    <button className="px-3 py-1 bg-white border border-slate-200 rounded-md hover:bg-slate-50 text-sm text-slate-700 hidden sm:block">Next</button>
                </div>
            </div>
        </main>
    );
}

const customers = [
    {
        id: "1",
        name: "Delba de Oliveira",
        email: "delba@oliveira.com",
        total_invoices: 3,
        total_pending: "Rp 1.000.000",
        total_paid: "Rp 5.500.000"
    },
    {
        id: "2",
        name: "Lee Robinson",
        email: "lee@robinson.com",
        total_invoices: 5,
        total_pending: "Rp 500.000",
        total_paid: "Rp 12.000.000"
    },
    {
        id: "3",
        name: "Hector Simpson",
        email: "hector@simpson.com",
        total_invoices: 1,
        total_pending: "Rp 0",
        total_paid: "Rp 850.000"
    },
    {
        id: "4",
        name: "Steven Tey",
        email: "steven@tey.com",
        total_invoices: 4,
        total_pending: "Rp 2.100.000",
        total_paid: "Rp 8.000.000"
    },
    {
        id: "5",
        name: "Steph Dietz",
        email: "steph@dietz.com",
        total_invoices: 2,
        total_pending: "Rp 0",
        total_paid: "Rp 2.050.000"
    },
    {
        id: "6",
        name: "Michael Novotny",
        email: "michael@novotny.com",
        total_invoices: 3,
        total_pending: "Rp 800.000",
        total_paid: "Rp 4.200.000"
    }
];
