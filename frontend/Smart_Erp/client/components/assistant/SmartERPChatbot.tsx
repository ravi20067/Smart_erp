import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
    Bot,
    Check,
    ChevronDown,
    Globe2,
    MessageCircle,
    Minimize2,
    Plus,
    Send,
    Sparkles,
    X,
} from "lucide-react";

export type AssistantLanguage = {
    label: string;
    value: string;
};

export type AssistantMessage = {
    id: string;
    role: "user" | "assistant";
    content: string;
};

export type SmartERPChatbotProps = {
    /**
     * Connect this to the existing AI service.
     * Do not invent a new backend endpoint here.
     */
    onSend?: (
        message: string,
        language: string,
        history: AssistantMessage[],
    ) => Promise<string>;

    title?: string;
    subtitle?: string;
    initialLanguage?: string;
    languages?: AssistantLanguage[];
    className?: string;
};

const defaultLanguages: AssistantLanguage[] = [
    { label: "Auto-detect", value: "auto" },
    { label: "English", value: "en" },
    { label: "हिन्दी", value: "hi" },
    { label: "Hinglish", value: "hinglish" },
    { label: "বাংলা", value: "bn" },
    { label: "தமிழ்", value: "ta" },
    { label: "తెలుగు", value: "te" },
    { label: "मराठी", value: "mr" },
    { label: "ગુજરાતી", value: "gu" },
    { label: "ਪੰਜਾਬੀ", value: "pa" },
    { label: "اردو", value: "ur" },
    { label: "Español", value: "es" },
    { label: "Français", value: "fr" },
    { label: "Deutsch", value: "de" },
    { label: "العربية", value: "ar" },
    { label: "中文", value: "zh" },
    { label: "日本語", value: "ja" },
];

const makeId = () =>
    `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

export default function SmartERPChatbot({
    onSend,
    title = "Smart ERP Assistant",
    subtitle = "Multilingual AI assistance",
    initialLanguage = "auto",
    languages = defaultLanguages,
    className = "",
}: SmartERPChatbotProps) {
    const reduceMotion = useReducedMotion();

    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [language, setLanguage] = useState(initialLanguage);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [history, setHistory] = useState<AssistantMessage[]>([
        {
            id: "welcome",
            role: "assistant",
            content:
                "Hello! Ask a question in your preferred language. I can help once the AI service is connected.",
        },
    ]);

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: reduceMotion ? "auto" : "smooth",
            block: "end",
        });
    }, [history, isLoading, isOpen, reduceMotion]);

    useEffect(() => {
        if (isOpen) {
            inputRef.current?.focus();
        }
    }, [isOpen]);

    const handleNewConversation = () => {
        setHistory([
            {
                id: makeId(),
                role: "assistant",
                content:
                    "New conversation started. What would you like help with?",
            },
        ]);
        setError("");
        setMessage("");
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const text = message.trim();
        if (!text || isLoading) return;

        if (!onSend) {
            setError(
                "The AI assistant is not connected yet. Connect this component to your existing AI service to enable responses.",
            );
            return;
        }

        const userMessage: AssistantMessage = {
            id: makeId(),
            role: "user",
            content: text,
        };

        const previousHistory = history.filter(
            (item) => item.id !== "welcome",
        );

        const nextHistory = [...previousHistory, userMessage];

        setHistory((current) => [...current, userMessage]);
        setMessage("");
        setError("");
        setIsLoading(true);

        try {
            const answer = await onSend(text, language, previousHistory);

            if (!answer || !answer.trim()) {
                throw new Error("The AI service returned an empty response.");
            }

            setHistory((current) => [
                ...current,
                {
                    id: makeId(),
                    role: "assistant",
                    content: answer.trim(),
                },
            ]);
        } catch (err) {
            const errorMessage =
                err instanceof Error
                    ? err.message
                    : "Unable to get a response. Please try again.";

            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const panelTransition = reduceMotion
        ? { duration: 0 }
        : { duration: 0.22, ease: "easeOut" as const };

    return (
        <div className={className}>
            {/* Floating launcher */}
            <motion.button
                type="button"
                aria-label={isOpen ? "Close Smart ERP assistant" : "Open Smart ERP assistant"}
                aria-expanded={isOpen}
                onClick={() => setIsOpen((current) => !current)}
                whileHover={reduceMotion ? undefined : { scale: 1.04 }}
                whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                className="fixed bottom-5 right-5 z-[100] flex h-14 w-14 items-center justify-center rounded-full bg-[#A8C7FA] text-[#062E6F] shadow-[0_8px_28px_rgba(0,0,0,0.45)] outline-none transition hover:bg-[#C2E7FF] focus-visible:ring-2 focus-visible:ring-[#A8C7FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1B1C1E] sm:bottom-6 sm:right-6"
            >
                <AnimatePresence mode="wait" initial={false}>
                    {isOpen ? (
                        <motion.span
                            key="close"
                            initial={reduceMotion ? false : { opacity: 0, rotate: -45 }}
                            animate={{ opacity: 1, rotate: 0 }}
                            exit={{ opacity: 0, rotate: 45 }}
                            transition={panelTransition}
                        >
                            <X size={23} />
                        </motion.span>
                    ) : (
                        <motion.span
                            key="bot"
                            initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={panelTransition}
                        >
                            <Bot size={24} />
                        </motion.span>
                    )}
                </AnimatePresence>
                {!isOpen && (
                    <span className="absolute right-0.5 top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#1B1C1E] bg-[#6DD58C]" />
                )}
            </motion.button>

            {/* Chat panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.section
                        key="chat-panel"
                        role="dialog"
                        aria-label={title}
                        aria-modal="false"
                        initial={
                            reduceMotion
                                ? false
                                : { opacity: 0, y: 18, scale: 0.97 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 12, scale: 0.98 }}
                        transition={panelTransition}
                        className="fixed inset-x-3 bottom-[5.5rem] z-[99] flex h-[min(660px,calc(100dvh-7.5rem))] min-h-[390px] flex-col overflow-hidden rounded-3xl border border-white/[0.1] bg-[#1E1F20] shadow-[0_24px_80px_rgba(0,0,0,0.6)] sm:inset-x-auto sm:bottom-24 sm:right-6 sm:h-[min(680px,calc(100dvh-8rem))] sm:w-[400px]"
                    >
                        {/* Header */}
                        <div className="relative border-b border-white/[0.08] bg-[#1E1F20] px-4 py-4">
                            <div className="relative flex items-center gap-3">
                                <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#004A77] text-[#C2E7FF]">
                                    <Bot size={22} />
                                    <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#1E1F20] bg-[#6DD58C]" />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <h2 className="truncate text-sm font-semibold text-[#E3E3E3]">
                                        {title}
                                    </h2>
                                    <p className="mt-0.5 truncate text-xs text-[#C4C7C5]">
                                        {subtitle}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleNewConversation}
                                    title="New conversation"
                                    aria-label="Start a new conversation"
                                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#282A2C] text-[#C4C7C5] transition hover:bg-[#303134] hover:text-[#E3E3E3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8C7FA]"
                                >
                                    <Plus size={17} />
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    title="Minimize assistant"
                                    aria-label="Minimize assistant"
                                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#282A2C] text-[#C4C7C5] transition hover:bg-[#303134] hover:text-[#E3E3E3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8C7FA]"
                                >
                                    <Minimize2 size={16} />
                                </button>
                            </div>

                            {/* Language selector */}
                            <div className="relative mt-3.5 flex items-center gap-2 rounded-full bg-[#282A2C] px-3.5">
                                <Globe2 size={15} className="shrink-0 text-[#A8C7FA]" />
                                <label htmlFor="smart-erp-chat-language" className="sr-only">
                                    Response language
                                </label>
                                <select
                                    id="smart-erp-chat-language"
                                    value={language}
                                    onChange={(event) => setLanguage(event.target.value)}
                                    className="min-w-0 flex-1 appearance-none bg-transparent py-2 text-xs text-[#E3E3E3] outline-none"
                                >
                                    {languages.map((item) => (
                                        <option
                                            key={item.value}
                                            value={item.value}
                                            className="bg-[#282A2C] text-[#E3E3E3]"
                                        >
                                            {item.label}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown
                                    size={14}
                                    className="pointer-events-none text-[#8E918F]"
                                />
                            </div>
                        </div>

                        {/* Conversation */}
                        <div
                            aria-live="polite"
                            aria-relevant="additions text"
                            className="flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 erp-scrollbar"
                        >
                            <div className="flex items-start gap-2.5">
                                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E9DDF8] text-[#21005D]">
                                    <Sparkles size={14} />
                                </div>
                                <p className="rounded-2xl rounded-tl-sm bg-[#282A2C] px-3.5 py-2.5 text-xs leading-5 text-[#C4C7C5]">
                                    Ask in your preferred language. Responses depend on the
                                    configured AI service and its available information.
                                </p>
                            </div>

                            {history.map((item) => (
                                <div
                                    key={item.id}
                                    className={`flex items-start gap-2.5 ${item.role === "user" ? "justify-end" : "justify-start"
                                        }`}
                                >
                                    {item.role === "assistant" && (
                                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E9DDF8] text-[#21005D]">
                                            <Sparkles size={14} />
                                        </div>
                                    )}

                                    <div
                                        className={`max-w-[84%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-sm leading-6 ${item.role === "user"
                                            ? "rounded-tr-sm bg-[#004A77] text-[#E3E3E3]"
                                            : "rounded-tl-sm bg-[#282A2C] text-[#E3E3E3]"
                                            }`}
                                    >
                                        {item.content}
                                    </div>

                                    {item.role === "user" && (
                                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#C2E7FF] text-[#001D35]">
                                            <Check size={14} />
                                        </div>
                                    )}
                                </div>
                            ))}

                            {isLoading && (
                                <div className="flex items-start gap-2.5">
                                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E9DDF8] text-[#21005D]">
                                        <Sparkles size={14} />
                                    </div>
                                    <div
                                        className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm bg-[#282A2C] px-4 py-3"
                                        role="status"
                                        aria-label="Assistant is responding"
                                    >
                                        {[0, 1, 2].map((dot) => (
                                            <motion.span
                                                key={dot}
                                                animate={
                                                    reduceMotion
                                                        ? undefined
                                                        : { opacity: [0.35, 1, 0.35], y: [0, -2, 0] }
                                                }
                                                transition={{
                                                    duration: 1,
                                                    repeat: Infinity,
                                                    delay: dot * 0.15,
                                                }}
                                                className="h-1.5 w-1.5 rounded-full bg-[#A8C7FA]"
                                            />
                                        ))}
                                        <span className="ml-1 text-xs text-[#C4C7C5]">
                                            Thinking...
                                        </span>
                                    </div>
                                </div>
                            )}

                            {error && (
                                <div
                                    role="alert"
                                    className="rounded-2xl bg-[#3C2F1E] p-3 text-xs leading-5 text-[#FFDFC4]"
                                >
                                    {error}
                                </div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Composer */}
                        <form
                            onSubmit={handleSubmit}
                            className="border-t border-white/[0.08] bg-[#1E1F20] p-3"
                        >
                            <div className="rounded-3xl border border-[#3C4043] bg-[#282A2C] p-2 transition focus-within:border-[#A8C7FA]">
                                <label htmlFor="smart-erp-chat-input" className="sr-only">
                                    Enter your question
                                </label>
                                <textarea
                                    id="smart-erp-chat-input"
                                    ref={inputRef}
                                    value={message}
                                    onChange={(event) => setMessage(event.target.value)}
                                    onKeyDown={(event) => {
                                        if (
                                            event.key === "Enter" &&
                                            !event.shiftKey &&
                                            !event.nativeEvent.isComposing
                                        ) {
                                            event.preventDefault();
                                            event.currentTarget.form?.requestSubmit();
                                        }
                                    }}
                                    rows={2}
                                    maxLength={8000}
                                    placeholder="Ask anything..."
                                    className="max-h-32 min-h-[48px] w-full resize-y bg-transparent px-3 py-1.5 text-sm leading-6 text-[#E3E3E3] outline-none placeholder:text-[#8E918F]"
                                />

                                <div className="flex items-center justify-between gap-2 px-2 pb-1">
                                    <span className="text-[10px] text-[#8E918F]">
                                        Enter to send · Shift + Enter for a new line
                                    </span>
                                    <button
                                        type="submit"
                                        disabled={!message.trim() || isLoading}
                                        aria-label="Send message"
                                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#A8C7FA] text-[#062E6F] transition hover:bg-[#C2E7FF] disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        <Send size={16} />
                                    </button>
                                </div>
                            </div>

                            <p className="mt-2 px-1 text-center text-[10px] leading-4 text-[#8E918F]">
                                AI responses can be inaccurate. Avoid entering sensitive
                                personal information.
                            </p>
                        </form>
                    </motion.section>
                )}
            </AnimatePresence>
        </div>
    );
}