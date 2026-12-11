import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function CommonFooter() {
    const reduceMotion = useReducedMotion();

    return (
        <motion.footer
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mt-auto border-t border-white/[0.08] bg-[#1B1C1E] px-4 py-4 sm:px-6 lg:px-8"
        >


            <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-3 text-xs text-[#8E918F] sm:flex-row">
                <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#282A2C] text-[#A8C7FA]">
                        <Sparkles size={13} />
                    </span>
                    <span className="text-[#E3E3E3] font-medium">Smart ERP</span>
                    <span className="text-[#444746]">·</span>
                    <span>Institutional Management System</span>
                </div>

                <p className="text-[#8E918F] text-center">
                    © {new Date().getFullYear()} Smart ERP. All rights reserved.
                </p>

                <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6DD58C] opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#6DD58C]" />
                    </span>
                    <span className="text-[#C4C7C5] font-medium">Campus Cloud Operational</span>
                </div>
            </div>
        </motion.footer>
    );
}
