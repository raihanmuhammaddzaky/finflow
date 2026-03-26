import SideNav from "../ui/sideNav";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-[#F8F9FA] text-slate-900 pb-16 md:pb-0">
            {/* Sidebar Desktop Wrapper (Sticky + Scrollable) */}
            <div className="w-full flex-none md:w-64 md:border-r border-brand-accent/20 bg-white md:sticky md:top-0 md:h-screen md:overflow-y-auto">
                <SideNav />
            </div>
            {/* Scrollable Main Content Area */}
            <div className="flex-1 w-full p-4 sm:p-6 md:p-12">{children}</div>
        </div>
    );
}