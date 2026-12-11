import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
    ChevronDown,
    GraduationCap,
    X,
} from "lucide-react";

import { useAuth } from "@/services/authContext";
import {
    getRoleConfig,
    type MenuGroup,
    type MenuItem,
} from "@/config/RoleNavigation";

interface RoleSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    role?: string;
}

export default function RoleSidebar({
    isOpen,
    onClose,
    role: explicitRole,
}: RoleSidebarProps) {
    const location = useLocation();
    const { role: authRole } = useAuth();
    const roleConfig = getRoleConfig(explicitRole || authRole, location.pathname);

    const [expandedGroups, setExpandedGroups] = useState<string[]>(() =>
        roleConfig.menu.map((g) => g.title)
    );

    const toggleGroup = (title: string) => {
        setExpandedGroups((prev) =>
            prev.includes(title)
                ? prev.filter((t) => t !== title)
                : [...prev, title]
        );
    };

    const isActive = (path: string) => {
        if (path === roleConfig.dashboardPath) {
            return location.pathname === path;
        }
        return location.pathname.startsWith(path);
    };

    // Auto-expand group containing active route
    useEffect(() => {
        const activeGroup = roleConfig.menu.find((group) =>
            group.items.some((item) => isActive(item.path))
        );

        if (activeGroup && !expandedGroups.includes(activeGroup.title)) {
            setExpandedGroups((curr) => [...curr, activeGroup.title]);
        }
    }, [location.pathname, roleConfig]);

    // Handle Escape key
    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, onClose]);

    const RoleIcon = roleConfig.icon;

    const toneClasses = {
        cyan: "border-[#A8C7FA]/25 bg-[#004A77]/45 text-[#A8C7FA]",
        emerald: "border-emerald-400/20 bg-emerald-500/10 text-emerald-300",
        violet: "border-violet-400/20 bg-violet-500/10 text-violet-300",
        amber: "border-amber-400/20 bg-amber-500/10 text-amber-300",
        blue: "border-blue-400/20 bg-blue-500/10 text-blue-300",
        rose: "border-rose-400/20 bg-rose-500/10 text-rose-300",
    };

    const pastelBadgePalette = [
        "bg-[#C2E7FF] text-[#001D35]",
        "bg-[#D3E3FD] text-[#041E49]",
        "bg-[#E9DDF8] text-[#21005D]",
        "bg-[#C4EED0] text-[#072711]",
        "bg-[#FFDFC4] text-[#311300]",
        "bg-[#FFD8E4] text-[#31111D]",
    ];

    const sidebarContent = (
        <div className="flex h-full min-h-0 flex-col bg-[#1B1C1E] text-[#E3E3E3]">
            {/* Mobile-only brand header */}
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/[0.08] px-5 lg:hidden">
                <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#004A77] text-[#C2E7FF]">
                        <GraduationCap size={20} />
                    </div>

                    <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#E3E3E3]">Smart ERP</p>
                        <p className="mt-0.5 text-[10px] tracking-[0.12em] text-[#A8C7FA] font-medium uppercase">
                            {roleConfig.roleTitle}
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close sidebar"
                    className="flex h-9 w-9 items-center justify-center rounded-full text-[#C4C7C5] transition hover:bg-[#282A2C] hover:text-[#E3E3E3]"
                >
                    <X size={19} />
                </button>
            </div>

            {/* Role Control Center Capsule */}
            <div className="mx-3.5 mt-3.5 rounded-2xl bg-[#282A2C] p-3">
                <div className="flex items-center gap-2.5">
                    <div
                        className={`flex h-9 w-9 items-center justify-center rounded-full border ${
                            toneClasses[roleConfig.badgeTone] || toneClasses.cyan
                        }`}
                    >
                        <RoleIcon size={16} />
                    </div>

                    <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-[#E3E3E3]">
                            {roleConfig.roleTitle}
                        </p>
                        <p className="mt-0.5 text-[10px] text-[#C4C7C5] truncate">
                            {roleConfig.roleSubtitle}
                        </p>
                    </div>

                    <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6DD58C] opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#6DD58C]" />
                    </span>
                </div>
            </div>

            {/* Navigation links */}
            <nav
                aria-label="Role navigation"
                className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-3 py-4 erp-scrollbar"
            >
                {roleConfig.menu.map((section, sectionIdx) => {
                    const expanded = expandedGroups.includes(section.title);
                    const hasActiveItem = section.items.some((item) => isActive(item.path));

                    return (
                        <div key={section.title} className="space-y-1">
                            <button
                                type="button"
                                onClick={() => toggleGroup(section.title)}
                                aria-expanded={expanded}
                                className="flex w-full items-center justify-between rounded-full px-3 py-1.5 text-left text-[10px] font-semibold tracking-[0.14em] text-[#8E918F] transition hover:text-[#E3E3E3]"
                            >
                                <span className={hasActiveItem ? "text-[#A8C7FA] font-semibold" : ""}>
                                    {section.title}
                                </span>

                                <ChevronDown
                                    size={13}
                                    className={`shrink-0 text-[#8E918F] transition-transform duration-200 ${
                                        expanded ? "rotate-0" : "-rotate-90"
                                    }`}
                                />
                            </button>

                            <AnimatePresence initial={false}>
                                {expanded && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.18, ease: "easeOut" }}
                                        className="space-y-1 overflow-hidden"
                                    >
                                        {section.items.map((item, itemIdx) => {
                                            const Icon = item.icon;
                                            const active = isActive(item.path);
                                            const badgeColor = pastelBadgePalette[(sectionIdx + itemIdx) % pastelBadgePalette.length];

                                            return (
                                                <NavLink
                                                    key={item.path}
                                                    to={item.path}
                                                    end={item.path === roleConfig.dashboardPath}
                                                    onClick={onClose}
                                                    className={[
                                                        "group relative flex min-h-[44px] items-center gap-3 rounded-full px-3 py-2 text-[13px] font-medium transition-all duration-150",
                                                        active
                                                            ? "bg-[#004A77] text-[#C2E7FF] font-semibold"
                                                            : "text-[#E3E3E3] hover:bg-[#282A2C]",
                                                    ].join(" ")}
                                                >
                                                    <span
                                                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-transform group-hover:scale-105 ${
                                                            active ? "bg-[#C2E7FF] text-[#001D35]" : badgeColor
                                                        }`}
                                                    >
                                                        <Icon size={15} />
                                                    </span>

                                                    <span className="truncate">{item.label}</span>

                                                    {item.badge && (
                                                        <span className="ml-auto rounded-full bg-[#282A2C] px-2 py-0.5 text-[10px] font-medium text-[#A8C7FA]">
                                                            {item.badge}
                                                        </span>
                                                    )}
                                                </NavLink>
                                            );
                                        })}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    );
                })}
            </nav>
        </div>
    );

    return (
        <>
            {/* Desktop fixed sidebar */}
            <aside
                aria-label="Role desktop sidebar"
                className="fixed bottom-0 top-16 z-30 hidden w-72 border-r border-white/[0.08] lg:block"
            >
                {sidebarContent}
            </aside>

            {/* Mobile drawer with backdrop */}
            <AnimatePresence>
                {isOpen && (
                    <div className="fixed inset-0 z-50 lg:hidden">
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            onClick={onClose}
                            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
                        />

                        {/* Drawer */}
                        <motion.aside
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ type: "spring", damping: 27, stiffness: 280 }}
                            className="relative flex h-full w-[85%] max-w-sm flex-col border-r border-white/[0.08] shadow-2xl"
                        >
                            {sidebarContent}
                        </motion.aside>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
