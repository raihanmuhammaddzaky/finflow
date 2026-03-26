'use client';
import { LayoutDashboard, Receipt, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export default function NavLinks() {
    const pathname = usePathname();
    return (
        <>
            <Link
                key={'dashboard'}
                href={'/dashboard'}
                className={clsx(
                    'flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-transparent p-3 text-sm font-medium hover:bg-brand-secondary/20 hover:text-brand-primary md:flex-none md:justify-start md:p-2 md:px-3 transition-colors',
                    {
                        'bg-brand-primary text-white shadow-md shadow-brand-primary/20': pathname === '/dashboard',
                        'text-slate-500': pathname !== '/dashboard'
                    },
                )}
            >

                <LayoutDashboard size={24} className="md:w-5 md:h-5" />
                <span className="text-[10px] md:text-sm font-semibold mt-1 md:mt-0">Dashboard</span>

            </Link>

            <Link
                key={'invoices'}
                href="/dashboard/invoices"
                className={clsx('flex flex-col md:flex-row items-center gap-1 md:gap-3 hover:text-brand-primary hover:bg-brand-secondary/20 px-4 py-2 md:px-4 md:py-3 rounded-xl transition-colors w-full md:justify-start',
                    { 
                        'bg-brand-primary text-white shadow-md shadow-brand-primary/20': pathname == '/dashboard/invoices',
                        'text-slate-500': pathname !== '/dashboard/invoices'
                    }
                )}
            >
                <Receipt size={24} className="md:w-5 md:h-5" />
                <span className="text-[10px] md:text-sm font-medium mt-1 md:mt-0">Invoices</span>
            </Link>

            <Link
                key={'customers'}
                href="/dashboard/customers"
                className={clsx('flex flex-col md:flex-row items-center gap-1 md:gap-3 hover:text-brand-primary hover:bg-brand-secondary/20 px-4 py-2 md:px-4 md:py-3 rounded-xl transition-colors w-full md:justify-start',
                    { 
                        'bg-brand-primary text-white shadow-md shadow-brand-primary/20': pathname == '/dashboard/customers',
                        'text-slate-500': pathname !== '/dashboard/customers'
                    }
                )}
            >
                <Users size={24} className="md:w-5 md:h-5" />
                <span className="text-[10px] md:text-sm font-medium mt-1 md:mt-0">Customers</span>
            </Link>

        </>
    )
}