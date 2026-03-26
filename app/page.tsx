import React from 'react';
import { Wallet, LogIn, ArrowRight, TrendingUp, TrendingDown, PieChart, Activity } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F8F9FA] font-sans">

      {/* BAGIAN KIRI - Konten Utama & Tombol Login */}
      <div className="w-full lg:w-1/2 p-8 lg:p-24 flex flex-col justify-center relative bg-white z-10 ">

        {/* Logo Header */}
        <div className="absolute top-8 left-8 lg:top-12 lg:left-12 flex items-center gap-2 text-brand-primary">
          <Wallet size={32} strokeWidth={2.5} />
          <span className="font-bold text-2xl tracking-tight text-slate-800">UangKita</span>
        </div>

        {/* Hero Content */}
        <div className="mt-20 lg:mt-0 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-secondary/50 text-brand-primary text-sm font-medium mb-6">
            <Activity size={16} />
            <span>Aplikasi Pencatat Keuangan #1</span>
          </div>

          <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight">
            Pegang Kendali <br />
            <span className="text-brand-primary">Keuanganmu</span><br />
            Hari Ini.
          </h1>

          <p className="text-lg text-slate-600 mb-10 leading-relaxed">
            Catat pemasukan, pantau pengeluaran harian, dan raih target finansialmu tanpa pusing. Semua metrik keuanganmu kini dalam satu *dashboard* pintar.
          </p>

          {/* Area Tombol - Login difokuskan di kiri sesuai permintaan */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Tombol Login (Primary Action) */}
            <button className="flex items-center justify-center gap-2 bg-brand-primary text-white px-8 py-4 rounded-xl font-semibold hover:bg-brand-primary/90 hover:-translate-y-0.5 transition-all duration-200 shadow-lg shadow-brand-primary/20 group">
              <LogIn size={20} className="group-hover:-translate-x-1 transition-transform" />
              Masuk / Login
            </button>

            {/* Tombol Daftar (Secondary Action) */}
            <button className="flex items-center justify-center gap-2 bg-white text-brand-primary border border-brand-accent/50 px-8 py-4 rounded-xl font-semibold hover:bg-brand-secondary/10 transition-colors duration-200">
              Daftar Gratis
              <ArrowRight size={20} />
            </button>
          </div>

          {/* Social Proof / Info Tambahan */}
          <div className="mt-12 pt-8 border-t border-slate-100 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="text-sm">
              <p className="font-semibold text-slate-900">10,000+ Pengguna Aktif</p>
              <p className="text-slate-500">Bergabunglah bersama mereka hari ini</p>
            </div>
          </div>
        </div>
      </div>

      {/* BAGIAN KANAN - Ilustrasi / Mockup Aplikasi */}
      <div className="hidden lg:flex w-1/2  p-12 items-center justify-center relative overflow-hidden">

        {/* Dekorasi Latar Belakang */}
        <div className="absolute w-[500px] h-[500px] bg-brand-primary/10 rounded-full blur-[100px] -top-32 -right-32"></div>
        <div className="absolute w-[400px] h-[400px] bg-brand-accent/20 rounded-full blur-[100px] bottom-10 -left-20"></div>

        {/* Mockup Dashboard Card */}
        <div className="relative w-full max-w-lg bg-white/90 backdrop-blur-xl border border-brand-accent/30 rounded-3xl p-8 shadow-2xl shadow-brand-primary/5 transform rotate-2 hover:rotate-0 transition-transform duration-500">

          {/* Header Mockup */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">Total Saldo Aktif</p>
              <h3 className="text-3xl font-bold text-slate-900">Rp 24.500.000</h3>
            </div>
            <div className="p-3 bg-brand-secondary/50 rounded-xl">
              <PieChart className="text-brand-primary" size={24} />
            </div>
          </div>

          {/* Grid Pemasukan & Pengeluaran */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-[#F8F9FA] border border-brand-accent/20 shadow-sm p-4 rounded-2xl">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1.5 bg-brand-secondary/30 rounded-lg">
                  <TrendingUp className="text-brand-primary" size={16} />
                </div>
                <span className="text-slate-500 text-sm">Pemasukan</span>
              </div>
              <p className="text-lg font-bold text-slate-900">+ Rp 8.250.000</p>
            </div>
            <div className="bg-[#F8F9FA] border border-brand-accent/20 shadow-sm p-4 rounded-2xl">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1.5 bg-red-50 rounded-lg">
                  <TrendingDown className="text-red-500" size={16} />
                </div>
                <span className="text-slate-500 text-sm">Pengeluaran</span>
              </div>
              <p className="text-lg font-bold text-slate-900">- Rp 3.120.000</p>
            </div>
          </div>

          {/* List Transaksi Terakhir Mockup */}
          <div>
            <p className="text-slate-500 text-sm font-medium mb-4">Transaksi Terakhir</p>
            <div className="space-y-3">
              {[
                { title: 'Gaji Bulanan', time: 'Hari ini, 09:00', amount: '+ Rp 8.000.000', type: 'in' },
                { title: 'Sewa Kedai', time: 'Kemarin, 14:20', amount: '- Rp 1.500.000', type: 'out' },
                { title: 'Belanja Bahan', time: 'Kemarin, 08:15', amount: '- Rp 450.000', type: 'out' }
              ].map((trx, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 hover:bg-brand-secondary rounded-xl transition-colors cursor-default border border-transparent hover:border-brand-accent/30">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${trx.type === 'in' ? 'bg-brand-primary' : 'bg-red-500'}`}></div>
                    <div>
                      <p className="text-slate-900 text-sm font-medium">{trx.title}</p>
                      <p className="text-slate-500 text-xs">{trx.time}</p>
                    </div>
                  </div>
                  <span className={`text-sm font-semibold ${trx.type === 'in' ? 'text-brand-primary' : 'text-slate-900'}`}>
                    {trx.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}