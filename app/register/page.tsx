import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Eye } from 'lucide-react';

export default function RegisterPage() {
    return (
        <main className="flex items-center justify-center min-h-screen bg-[#F8F9FA] px-4 font-sans py-12 md:py-0">
            <div className="relative mx-auto flex w-full max-w-[400px] flex-col bg-white rounded-[2.5rem] p-8 md:p-10 shadow-2xl shadow-brand-primary/10 overflow-hidden min-h-[700px]">
                
                {/* Decorative Elements */}
                <div className="absolute top-16 left-12 w-3 h-3 bg-brand-secondary rounded-full opacity-60"></div>
                <div className="absolute top-24 right-16 w-4 h-4 bg-brand-primary rounded-full opacity-20"></div>
                <div className="absolute top-32 left-24 w-2 h-2 bg-brand-accent rounded-full opacity-50"></div>

                {/* Header Icon */}
                <div className="mt-8 mb-6 flex justify-center w-full z-10">
                    <div className="relative flex items-center justify-center w-20 h-20 bg-white border-2 border-brand-primary rounded-[1.5rem] shadow-sm rotate-3 hover:rotate-0 transition-transform">
                        <ShieldCheck size={40} strokeWidth={2} className="text-brand-primary" />
                    </div>
                </div>
                
                {/* Titles */}
                <div className="text-center mb-8 z-10">
                    <h1 className="text-2xl font-bold text-slate-800 mb-2">
                        Register Account!
                    </h1>
                    <p className="text-sm text-slate-500 font-medium tracking-wide">
                        Join UangKita today!
                    </p>
                </div>
                
                {/* Form */}
                <form className="flex-1 flex flex-col w-full z-10">
                    <div className="space-y-4 mb-8">
                        {/* Name Input */}
                        <div className="w-full bg-slate-50 rounded-2xl px-5 py-3 border-2 border-transparent focus-within:border-brand-primary/40 focus-within:bg-white transition-all cursor-text">
                            <label className="block text-[10px] text-slate-400 font-bold tracking-wide mb-0.5" htmlFor="name">
                                Full Name
                            </label>
                            <input
                                className="w-full bg-transparent outline-none text-slate-800 text-sm font-semibold placeholder:text-slate-300"
                                id="name"
                                type="text"
                                name="name"
                                placeholder="Jhon Doe"
                                required
                            />
                        </div>

                        {/* Email Input */}
                        <div className="w-full bg-slate-50 rounded-2xl px-5 py-3 border-2 border-transparent focus-within:border-brand-primary/40 focus-within:bg-white transition-all cursor-text">
                            <label className="block text-[10px] text-slate-400 font-bold tracking-wide mb-0.5" htmlFor="email">
                                Email
                            </label>
                            <input
                                className="w-full bg-transparent outline-none text-slate-800 text-sm font-semibold placeholder:text-slate-300"
                                id="email"
                                type="email"
                                name="email"
                                placeholder="nama@email.com"
                                required
                            />
                        </div>

                        {/* Password Input */}
                        <div className="w-full bg-slate-50 rounded-2xl px-5 py-3 border-2 border-transparent focus-within:border-brand-primary/40 focus-within:bg-white transition-all flex items-center justify-between cursor-text">
                            <div className="w-full">
                                <label className="block text-[10px] text-slate-400 font-bold tracking-wide mb-0.5" htmlFor="password">
                                    Password
                                </label>
                                <input
                                    className="w-full bg-transparent outline-none text-slate-800 text-sm font-bold tracking-widest placeholder:text-slate-300 placeholder:tracking-widest"
                                    id="password"
                                    type="password"
                                    name="password"
                                    placeholder="••••••••••••"
                                    required
                                    minLength={6}
                                />
                            </div>
                            <button type="button" className="text-slate-400 hover:text-brand-primary transition-colors p-1 flex-shrink-0">
                                <Eye size={20} strokeWidth={2.5} />
                            </button>
                        </div>
                    </div>
                    
                    {/* Register Button */}
                    <button className="w-full flex items-center justify-center bg-brand-primary text-white py-4 rounded-2xl font-bold text-sm hover:bg-brand-primary/90 transition-all shadow-md shadow-brand-primary/30">
                        Create Account
                    </button>

                    {/* Footer Login Link */}
                    <div className="mt-auto pt-6 pb-2 text-center text-sm font-medium text-slate-500">
                        Already have an account?{' '}
                        <Link href="/login" className="text-brand-primary hover:text-slate-900 transition-colors font-bold">
                            Login!
                        </Link>
                    </div>
                </form>
            </div>
        </main>
    );
}
