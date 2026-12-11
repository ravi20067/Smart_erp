import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
    Bell,
    ChevronDown,
    Compass,
    LogOut,
    Menu,
    Settings,
    Shield,
    X,
    GraduationCap,
} from "lucide-react";
import { useAuth } from "@/services/authContext";

interface DashboardHeaderProps {
    sidebarOpen?: boolean;
    setSidebarOpen?: (open: boolean) => void;
}

export default function CommonHeader({
    sidebarOpen = false,
    setSidebarOpen,
}: DashboardHeaderProps) {
    const { logout, user, role } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [profileOpen, setProfileOpen] = useState(false);
    const [notificationsOpen, setNotificationsOpen] = useState(false);

    const profileRef = useRef<HTMLDivElement>(null);
    const notifRef = useRef<HTMLDivElement>(null);

    const pathParts = location.pathname.split("/").filter(Boolean);
    const dashboardRoot = `/${pathParts[0] || "admin"}`;

    const pageTitle =
        pathParts.length <= 1
            ? "Dashboard Overview"
            : pathParts[pathParts.length - 1]
                .replace(/-/g, " ")
                .replace(/\b\w/g, (char) => char.toUpperCase());

    // Close dropdowns on outside click
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
                setProfileOpen(false);
            }
            if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
                setNotificationsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error("Logout failed:", error);
        } finally {
            navigate("/login", { replace: true });
        }
    };

    return (
        <header className="relative h-16 w-full border-b border-white/[0.08] bg-[#1B1C1E]/95 backdrop-blur-xl">
            <div className="flex h-full items-center justify-between">
                {/* Brand Section */}
                <div className="flex h-full items-center gap-3 px-4 sm:px-5 lg:w-72 lg:shrink-0">
                    {/* Mobile menu trigger */}
                    <button
                        type="button"
                        onClick={() => setSidebarOpen?.(!sidebarOpen)}
                        aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#C4C7C5] transition hover:bg-[#282A2C] hover:text-[#E3E3E3] active:scale-95 lg:hidden"
                    >
                        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>

                    {/* Logo & Brand */}
                    <Link
                        to={dashboardRoot}
                        className="flex items-center gap-3 min-w-0 group"
                    >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#004A77] text-[#C2E7FF] transition group-hover:scale-105">
                            <GraduationCap size={19} />
                        </div>

                        <div className="min-w-0">
                            <div className="flex items-center gap-2">
                                <span className="truncate text-base font-semibold tracking-tight text-[#E3E3E3]">
                                    Smart <span className="text-[#A8C7FA]">ERP</span>
                                </span>
                                <span className="hidden sm:inline-block rounded-full bg-[#282A2C] px-2 py-0.5 text-[10px] font-medium text-[#C4C7C5]">
                                    v2.4
                                </span>
                            </div>
                            <p className="truncate text-[10px] font-medium tracking-[0.12em] text-[#8E918F]">
                                INTELLIGENT CAMPUS
                            </p>
                        </div>
                    </Link>
                </div>

                {/* Right Top Area: Breadcrumbs, Notifications, User Profile */}
                <div className="flex h-full flex-1 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 min-w-0">
                    {/* Breadcrumbs / Page Title */}
                    <div className="min-w-0 hidden md:block">
                        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#8E918F]">
                            <Link
                                to={dashboardRoot}
                                className="inline-flex items-center gap-1 text-[#C4C7C5] transition hover:text-[#A8C7FA]"
                            >
                                <Compass size={13} className="text-[#A8C7FA]" />
                                <span>Workspace</span>
                            </Link>
                            <span className="text-[#444746]">/</span>
                            <span className="truncate font-medium text-[#E3E3E3]">{pageTitle}</span>
                        </nav>
                        <h1 className="truncate text-sm font-semibold tracking-tight text-[#E3E3E3] sm:text-base">
                            {pageTitle}
                        </h1>
                    </div>

                    {/* Mobile Title */}
                    <div className="min-w-0 md:hidden">
                        <h1 className="truncate text-sm font-semibold text-[#E3E3E3]">
                            {pageTitle}
                        </h1>
                    </div>

                    {/* Right Controls: Notifications & Profile Capsule */}
                    <div className="flex items-center gap-2.5 shrink-0 ml-auto">
                        {/* Notifications */}
                        <div className="relative" ref={notifRef}>
                            <button
                                type="button"
                                onClick={() => {
                                    setNotificationsOpen((prev) => !prev);
                                    setProfileOpen(false);
                                }}
                                aria-label="Notifications"
                                aria-expanded={notificationsOpen}
                                className={`relative flex h-10 w-10 items-center justify-center rounded-full transition duration-200 ${notificationsOpen
                                    ? "bg-[#004A77] text-[#C2E7FF]"
                                    : "bg-[#282A2C] text-[#C4C7C5] hover:bg-[#303134] hover:text-[#E3E3E3]"
                                    }`}
                            >
                                <Bell size={18} />
                                <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-[#A8C7FA] ring-2 ring-[#1B1C1E]" />
                            </button>

                            <AnimatePresence>
                                {notificationsOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                                        transition={{ duration: 0.16 }}
                                        className="absolute right-0 top-12 z-[80] w-[min(320px,calc(100vw-24px))] overflow-hidden rounded-3xl border border-white/[0.1] bg-[#282A2C] p-0 shadow-2xl shadow-black/50"
                                    >
                                        <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
                                            <div className="flex items-center gap-2">
                                                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#004A77] text-[#C2E7FF]">
                                                    <Bell size={13} />
                                                </span>
                                                <p className="text-xs font-semibold text-[#E3E3E3]">Notifications</p>
                                            </div>
                                            <span className="rounded-full bg-[#004A77] px-2.5 py-0.5 text-[10px] font-medium text-[#C2E7FF]">
                                                Active
                                            </span>
                                        </div>

                                        <div className="p-3.5 space-y-2">
                                            <div className="rounded-2xl bg-[#1E1F20] p-3">
                                                <p className="text-xs font-semibold text-[#A8C7FA]">Campus Cloud Online</p>
                                                <p className="mt-1 text-[11px] leading-4 text-[#C4C7C5]">
                                                    All institutional databases and services are running in sync.
                                                </p>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Account Capsule Menu */}
                        <div className="relative" ref={profileRef}>
                            <button
                                type="button"
                                onClick={() => {
                                    setProfileOpen((prev) => !prev);
                                    setNotificationsOpen(false);
                                }}
                                aria-label="Account menu"
                                aria-expanded={profileOpen}
                                className={`flex h-10 items-center gap-2 rounded-full border p-1 transition sm:gap-2.5 sm:pr-3 ${profileOpen
                                    ? "border-[#A8C7FA]/50 bg-[#004A77]/40"
                                    : "border-white/[0.1] bg-[#282A2C] hover:bg-[#303134]"
                                    }`}
                            >
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#A8C7FA] text-[#062E6F] font-semibold text-xs">
                                    {(user?.firstName?.[0] || "A").toUpperCase()}
                                </span>

                                <div className="hidden text-left sm:block">
                                    <p className="truncate text-xs font-medium text-[#E3E3E3] leading-tight">
                                        {user?.firstName ? `${user.firstName} ${user.lastName || ""}` : "System Admin"}
                                    </p>
                                    <p className="text-[10px] font-medium text-[#A8C7FA]">
                                        {role ? role.replace("ROLE_", "") : "ADMIN"}
                                    </p>
                                </div>

                                <ChevronDown
                                    size={14}
                                    className={`text-[#C4C7C5] transition-transform duration-200 ${profileOpen ? "rotate-180 text-[#A8C7FA]" : ""
                                        }`}
                                />
                            </button>

                            <AnimatePresence>
                                {profileOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                                        transition={{ duration: 0.16 }}
                                        className="absolute right-0 top-12 z-[80] w-60 overflow-hidden rounded-3xl border border-white/[0.1] bg-[#282A2C] p-2 shadow-2xl shadow-black/50"
                                    >
                                        <div className="mb-1.5 px-3 py-2.5 bg-[#1E1F20] rounded-2xl">
                                            <p className="text-xs font-semibold text-[#E3E3E3]">
                                                {user?.firstName ? `${user.firstName} ${user.lastName || ""}` : "Administrator"}
                                            </p>
                                            <p className="text-[11px] text-[#C4C7C5] truncate">
                                                {user?.email || "admin@smarterp.edu"}
                                            </p>
                                        </div>

                                        <Link
                                            to={`${dashboardRoot}/settings`}
                                            onClick={() => setProfileOpen(false)}
                                            className="flex items-center gap-2.5 rounded-full px-3 py-2 text-xs font-medium text-[#E3E3E3] transition hover:bg-[#303134]"
                                        >
                                            <Settings size={15} className="text-[#A8C7FA]" />
                                            Settings
                                        </Link>

                                        <Link
                                            to={`${dashboardRoot}/roles-permissions`}
                                            onClick={() => setProfileOpen(false)}
                                            className="flex items-center gap-2.5 rounded-full px-3 py-2 text-xs font-medium text-[#E3E3E3] transition hover:bg-[#303134]"
                                        >
                                            <Shield size={15} className="text-[#C4EED0]" />
                                            Roles & Permissions
                                        </Link>

                                        <div className="border-t border-white/[0.08] mt-1.5 pt-1.5">
                                            <button
                                                type="button"
                                                onClick={handleLogout}
                                                className="flex w-full items-center gap-2.5 rounded-full px-3 py-2 text-left text-xs font-medium text-[#F2B8B5] transition hover:bg-[#8C1D18]/30"
                                            >
                                                <LogOut size={15} />
                                                Sign out
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}