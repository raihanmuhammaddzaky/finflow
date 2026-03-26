

import React from 'react';
import { Wallet, LayoutDashboard, Receipt, LogOut } from 'lucide-react';
import NavLinks from './nav-links';

export default function SideNav() {
  return (
    <nav className="fixed bottom-0 left-0 z-50 w-full bg-white border-t border-brand-accent/20 flex flex-row justify-around items-center px-4 py-2 md:static md:flex-col md:justify-start md:w-full md:h-full md:border-r-0 md:border-t-0 md:px-6 md:py-8 transition-all">

      {/* Merek / Nama Aplikasi (Hanya Tampil di Desktop) */}
      <div className="hidden md:flex items-center gap-3 text-brand-primary mb-10 w-full px-2">
        <Wallet size={32} strokeWidth={2.5} />
        <span className="font-bold text-2xl tracking-tight text-slate-800">UangKita</span>
      </div>

      {/* Menu Navigasi Utama */}
      <div className="flex flex-row justify-around w-full md:flex-col md:gap-2 md:justify-start flex-grow">



        {/* IMPORTTT */}
        <NavLinks />

      </div>

      {/* Tombol Sign Out (Posisi paling bawah di Desktop) */}
      <div className="md:mt-auto md:w-full">
        <button
          className="flex flex-col md:flex-row items-center gap-1 md:gap-3 text-slate-500 hover:text-red-500 hover:bg-red-50 px-4 py-2 md:px-4 md:py-3 rounded-xl transition-colors w-full md:justify-start group"
        >
          <LogOut size={24} className="md:w-5 md:h-5 group-hover:-translate-x-1 transition-transform duration-200" />
          <span className="text-[10px] md:text-sm font-medium mt-1 md:mt-0">Keluar</span>
        </button>
      </div>

    </nav>
  );
}