import { useState, useEffect } from "react";
import { Drawer } from "vaul";
import { X, Lock, Save, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

interface AnnotationBottomSheetProps {
    isOpen: boolean;
    onClose: () => void;
    bookId: string;
    bookName: string;
    chapter: number;
    verseStart: number;
    verseEnd: number;
    initialText?: string;
    initialIsPrivate?: boolean;
    title?: string;
    submitLabel?: string;
    onSave: (annotation: { text: string; isPrivate: boolean }) => void | Promise<void>;
}

export function AnnotationBottomSheet({
    isOpen,
    onClose,
    bookId,
    bookName,
    chapter,
    verseStart,
    verseEnd,
    initialText = "",
    initialIsPrivate = true,
    title = "Nova Anotação",
    submitLabel = "Salvar Anotação",
    onSave,
}: AnnotationBottomSheetProps) {
    const [text, setText] = useState(initialText);
    const [isPrivate, setIsPrivate] = useState(initialIsPrivate);
    const [saving, setSaving] = useState(false);

    // Reset state when opening a new verse
    useEffect(() => {
        if (isOpen) {
            setText(initialText);
            setIsPrivate(initialIsPrivate);
            setSaving(false);
        }
    }, [isOpen, initialText, initialIsPrivate, bookId, chapter, verseStart, verseEnd]);

    const handleSave = async () => {
        if (!text.trim()) return;
        setSaving(true);
        try {
            await Promise.resolve(onSave({ text, isPrivate }));
            onClose();
        } finally {
            setSaving(false);
        }
    };

    const verseDisplay = verseStart === verseEnd 
        ? `${verseStart}`
        : `${verseStart}-${verseEnd}`;

    return (
        <Drawer.Root open={isOpen} onOpenChange={(open) => !open && onClose()} shouldScaleBackground>
            <Drawer.Portal>
                <Drawer.Overlay className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm" />
                <Drawer.Content className="fixed bottom-0 left-0 right-0 z-50 mt-24 flex h-[85vh] flex-col rounded-t-[20px] bg-background border-t border-border">
                    <div className="flex-1 rounded-t-[20px] bg-background">
                        <div className="mx-auto mt-4 h-1.5 w-12 rounded-full bg-muted" />

                        {/* Header */}
                        <div className="flex items-center justify-between px-6 border-b border-border py-4">
                            <div>
                                <h2 className="text-lg font-serif font-bold text-foreground">
                                    {title}
                                </h2>
                                <p className="text-sm text-gold mt-0.5">
                                    {bookName} {chapter}:{verseDisplay}
                                </p>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 rounded-full hover:bg-secondary text-muted-foreground transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto px-6 py-4 pb-32">
                            <div className="space-y-6">
                                {/* Text editor */}
                                <div className="space-y-2">
                                    <textarea
                                        value={text}
                                        onChange={(e) => setText(e.target.value)}
                                        placeholder="Escreva sua anotação aqui... Use @ para marcar versículos (ex: @Jo 3:16)"
                                        className="w-full min-h-[160px] p-4 rounded-xl bg-secondary/50 border border-border resize-none focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold placeholder:text-muted-foreground/50 transition-all text-sm leading-relaxed"
                                    />
                                </div>

                                {/* Privacy switch */}
                                <div className="p-4 rounded-xl border border-border bg-card/50 flex flex-col gap-3">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            {isPrivate ? (
                                                <Lock className="w-4 h-4 text-muted-foreground" />
                                            ) : (
                                                <Globe className="w-4 h-4 text-muted-foreground" />
                                            )}
                                            <span className="text-sm font-medium text-foreground">
                                                Visibilidade
                                            </span>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setIsPrivate(!isPrivate)}
                                            className={cn(
                                                "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                                                isPrivate ? "bg-gold" : "bg-input"
                                            )}
                                        >
                                            <span
                                                className={cn(
                                                    "pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform",
                                                    isPrivate ? "translate-x-5" : "translate-x-0"
                                                )}
                                            />
                                        </button>
                                    </div>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        {isPrivate 
                                            ? "Anotação visível apenas para você." 
                                            : "Anotação pública (recurso em desenvolvimento, visível apenas para você por enquanto)."}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Fixed Footer */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border bg-background/95 backdrop-blur-sm safe-bottom">
                            <button
                                onClick={handleSave}
                                disabled={!text.trim() || saving}
                                className="w-full flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-primary-foreground font-medium py-3.5 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Save className="w-5 h-5" />
                                {saving ? "Salvando..." : submitLabel}
                            </button>
                        </div>
                    </div>
                </Drawer.Content>
            </Drawer.Portal>
        </Drawer.Root>
    );
}
