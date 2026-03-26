import { Search, Plus, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";

export default function Invoices() {
    return (
        <main className="w-full">
            <h1 className="mb-8 text-2xl font-bold md:text-3xl text-slate-800">
                Invoices
            </h1>
            
            <div className="mt-4 flex items-center justify-between gap-2 md:mt-8 mb-6">
                <div className="relative flex flex-1 flex-shrink-0">
                    <label htmlFor="search" className="sr-only">
                        Search Invoices
                    </label>
                    <input
                        className="peer block w-full rounded-xl border border-brand-accent/30 py-[9px] pl-10 text-sm outline-2 placeholder:text-slate-500 focus:border-brand-primary focus:ring-brand-primary"
                        placeholder="Search invoices..."
                    />
                    <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 peer-focus:text-slate-900" />
                </div>
                <Link
                    href="/dashboard/invoices/create"
                    className="flex h-10 items-center rounded-xl bg-brand-primary px-4 text-sm font-medium text-white transition-colors hover:bg-brand-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                >
                    <span className="hidden md:block">Create Invoice</span>
                    <Plus className="h-5 w-5 md:ml-2" />
                </Link>
            </div>

            {/* Invoices Table */}
            <div className="mt-6 flow-root">
                <div className="inline-block min-w-full align-middle">
                    <div className="rounded-2xl border border-brand-accent/40 bg-white shadow-sm p-2 md:pt-0">
                        <div className="md:hidden">
                            {/* Mobile View */}
                            {invoices.map((invoice) => (
                                <div key={invoice.id} className="mb-2 w-full rounded-xl bg-white p-4 border border-brand-accent/20 shadow-sm last:mb-0">
                                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                                        <div>
                                            <div className="mb-2 flex items-center">
                                                <div className="h-8 w-8 rounded-full bg-brand-secondary/20 flex items-center justify-center text-brand-primary font-bold text-xs mr-3">
                                                    {invoice.customer_name.charAt(0)}
                                                </div>
                                                <p className="text-sm font-semibold text-slate-800">{invoice.customer_name}</p>
                                            </div>
                                            <p className="text-sm text-slate-500">{invoice.email}</p>
                                        </div>
                                        <div className="flex justify-end gap-2">
                                            <button className="p-2 border border-slate-200 rounded-lg text-slate-400 hover:text-brand-primary hover:bg-brand-tertiary/50 transition-colors">
                                                <Pencil className="w-4 h-4" />
                                            </button>
                                            <button className="p-2 border border-slate-200 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="flex w-full items-center justify-between pt-4">
                                        <div>
                                            <p className="text-xl font-bold text-slate-900">
                                                {invoice.amount}
                                            </p>
                                            <p className="text-sm text-slate-500 font-medium mt-1">{invoice.date}</p>
                                        </div>
                                        <div>
                                            {invoice.status === 'paid' ? (
                                                <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600 border border-emerald-100">
                                                    Paid
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-600 border border-amber-100">
                                                    Pending
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <table className="hidden min-w-full text-slate-900 md:table">
                            <thead className="rounded-lg text-left text-sm font-medium text-slate-500">
                                <tr>
                                    <th scope="col" className="px-4 py-5 font-semibold sm:pl-6">Customer</th>
                                    <th scope="col" className="px-3 py-5 font-semibold">Email</th>
                                    <th scope="col" className="px-3 py-5 font-semibold text-right">Amount</th>
                                    <th scope="col" className="px-3 py-5 font-semibold text-center">Date</th>
                                    <th scope="col" className="px-3 py-5 font-semibold text-center">Status</th>
                                    <th scope="col" className="relative py-3 pl-6 pr-3 text-right">
                                        <span className="sr-only">Edit</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white">
                                {invoices.map((invoice) => (
                                    <tr 
                                        key={invoice.id}
                                        className="w-full border-b border-brand-accent/20 py-3 text-sm last-of-type:border-none [&:first-child>td:first-child]:rounded-tl-xl [&:first-child>td:last-child]:rounded-tr-xl [&:last-child>td:first-child]:rounded-bl-xl [&:last-child>td:last-child]:rounded-br-xl hover:bg-brand-secondary/10 transition-colors"
                                    >
                                        <td className="whitespace-nowrap py-4 pl-4 sm:pl-6">
                                            <div className="flex items-center gap-3">
                                                <div className="h-8 w-8 rounded-full bg-brand-secondary/20 flex items-center justify-center text-brand-primary font-bold text-xs">
                                                    {invoice.customer_name.charAt(0)}
                                                </div>
                                                <p className="font-medium text-slate-800">{invoice.customer_name}</p>
                                            </div>
                                        </td>
                                        <td className="whitespace-nowrap py-4 px-3 text-slate-500">
                                            {invoice.email}
                                        </td>
                                        <td className="whitespace-nowrap py-4 px-3 text-right font-medium text-slate-800">
                                            {invoice.amount}
                                        </td>
                                        <td className="whitespace-nowrap py-4 px-3 text-center text-slate-500">
                                            {invoice.date}
                                        </td>
                                        <td className="whitespace-nowrap py-4 px-3 text-center">
                                            {invoice.status === 'paid' ? (
                                                <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-600 border border-emerald-100">
                                                    Paid
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center rounded-full bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-600 border border-amber-100">
                                                    Pending
                                                </span>
                                            )}
                                        </td>
                                        <td className="whitespace-nowrap py-4 pl-6 pr-3">
                                            <div className="flex justify-end gap-2">
                                                <button className="p-2 border border-slate-200 rounded-lg text-slate-400 hover:text-brand-primary hover:bg-brand-tertiary/50 hover:border-brand-accent transition-colors">
                                                    <Pencil className="w-4 h-4" />
                                                </button>
                                                <button className="p-2 border border-slate-200 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 hover:border-red-100 transition-colors">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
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

const invoices = [
    {
        id: "1",
        customer_name: "Delba de Oliveira",
        email: "delba@oliveira.com",
        amount: "Rp 1.500.000",
        date: "Oct 12, 2023",
        status: "pending"
    },
    {
        id: "2",
        customer_name: "Lee Robinson",
        email: "lee@robinson.com",
        amount: "Rp 3.200.000",
        date: "Nov 02, 2023",
        status: "paid"
    },
    {
        id: "3",
        customer_name: "Hector Simpson",
        email: "hector@simpson.com",
        amount: "Rp 850.000",
        date: "Nov 15, 2023",
        status: "paid"
    },
    {
        id: "4",
        customer_name: "Steven Tey",
        email: "steven@tey.com",
        amount: "Rp 4.100.000",
        date: "Dec 05, 2023",
        status: "pending"
    },
    {
        id: "5",
        customer_name: "Steph Dietz",
        email: "steph@dietz.com",
        amount: "Rp 2.050.000",
        date: "Dec 12, 2023",
        status: "paid"
    },
    {
        id: "6",
        customer_name: "Michael Novotny",
        email: "michael@novotny.com",
        amount: "Rp 8.000.000",
        date: "Jan 10, 2024",
        status: "pending"
    }
];
