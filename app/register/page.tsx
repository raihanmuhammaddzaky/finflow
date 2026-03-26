import React from 'react';
import Link from 'next/link';
import { Wallet, UserPlus, Mail, Lock, User } from 'lucide-react';

export default function RegisterPage() {
    return (
        <main className="flex items-center justify-center min-h-screen bg-[#F8F9FA] px-4 font-sans py-12 md:py-0">
            <div className="relative mx-auto flex w-full max-w-[400px] flex-col space-y-2.5 p-4 md:-mt-16">
                
                {/* Header Logo */}
                <div className="flex h-20 w-full items-end rounded-xl bg-brand-primary p-4 md:h-28 shadow-lg shadow-brand-primary/20">
                    <div className="w-32 text-white md:w-36 flex items-center gap-2">
                        <Wallet size={36} strokeWidth={2.5} />
                        <span className="font-bold text-2xl tracking-tight drop-shadow-sm">UangKita</span>
                    </div>
                </div>
                
                {/* Form Card */}
                <form className="flex-1 rounded-2xl bg-white px-6 pb-6 pt-8 shadow-sm border border-brand-accent/20">
                    <h1 className="mb-6 text-2xl font-bold text-slate-900 text-center tracking-tight">
                        Buat Akun Baru
                    </h1>
                    <div className="w-full">
                        <div>
                            <label className="mb-2 block text-xs font-semibold text-slate-500 uppercase tracking-wider" htmlFor="name">
                                Nama Lengkap
                            </label>
                            <div className="relative">
                                <input
                                    className="peer block w-full rounded-xl border border-brand-accent/30 py-[10px] pl-10 text-sm outline-2 placeholder:text-slate-400 focus:border-brand-primary focus:ring-brand-primary/20 transition-all bg-slate-50 focus:bg-white"
                                    id="name"
                                    type="text"
                                    name="name"
                                    placeholder="Jhon Doe"
                                    required
                                />
                                <User className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400 peer-focus:text-brand-primary" />
                            </div>
                        </div>
                        <div className="mt-5">
                            <label className="mb-2 block text-xs font-semibold text-slate-500 uppercase tracking-wider" htmlFor="email">
                                Alamat Email
                            </label>
                            <div className="relative">
                                <input
                                    className="peer block w-full rounded-xl border border-brand-accent/30 py-[10px] pl-10 text-sm outline-2 placeholder:text-slate-400 focus:border-brand-primary focus:ring-brand-primary/20 transition-all bg-slate-50 focus:bg-white"
                                    id="email"
                                    type="email"
                                    name="email"
                                    placeholder="nama@email.com"
                                    required
                                />
                                <Mail className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400 peer-focus:text-brand-primary" />
                            </div>
                        </div>
                        <div className="mt-5">
                            <label className="mb-2 block text-xs font-semibold text-slate-500 uppercase tracking-wider" htmlFor="password">
                                Kata Sandi
                            </label>
                            <div className="relative">
                                <input
                                    className="peer block w-full rounded-xl border border-brand-accent/30 py-[10px] pl-10 text-sm outline-2 placeholder:text-slate-400 focus:border-brand-primary focus:ring-brand-primary/20 transition-all bg-slate-50 focus:bg-white"
                                    id="password"
                                    type="password"
                                    name="password"
                                    placeholder="Minimal 6 karakter"
                                    required
                                    minLength={6}
                                />
                                <Lock className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400 peer-focus:text-brand-primary" />
                            </div>
                        </div>
                    </div>
                    
                    {/* Register Button */}
                    <button className="mt-8 w-full flex items-center justify-center gap-2 bg-brand-primary text-white py-3.5 rounded-xl font-semibold hover:bg-brand-primary/90 transition-all shadow-md shadow-brand-primary/20">
                        Daftar Sekarang <UserPlus size={20} />
                    </button>
                    
                    {/* Link to Login */}
                    <div className="mt-6 text-center text-sm font-medium text-slate-500">
                        Sudah punya akun?{' '}
                        <Link href="/login" className="text-brand-primary hover:text-slate-900 transition-colors font-semibold">
                            Masuk di sini
                        </Link>
                    </div>
                </form>
            </div>
        </main>
    );
}
