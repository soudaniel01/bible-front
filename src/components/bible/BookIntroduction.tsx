import { BibleBook } from "@/types/bible";
import { Info, BookOpen, Layers } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

interface BookIntroductionProps {
    book: BibleBook;
}

export function BookIntroduction({ book }: BookIntroductionProps) {
    // If no introduction data is present, we could either show a skeleton or nothing.
    const hasIntro = !!book.overview;

    if (!hasIntro) {
        return (
            <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-card rounded-2xl p-5 border border-border">
                        <Skeleton className="h-6 w-1/3 mb-4" />
                        <Skeleton className="h-4 w-full mb-2" />
                        <Skeleton className="h-4 w-5/6 mb-2" />
                        <Skeleton className="h-4 w-4/5" />
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {/* Overview Card */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card rounded-2xl p-5 border border-border"
            >
                <div className="flex items-center gap-2 mb-3">
                    <Info className="w-5 h-5 text-gold" />
                    <h3 className="font-serif font-bold text-lg text-foreground">
                        Visão Geral
                    </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                    {book.overview}
                </p>
            </motion.div>

            {/* Details Card */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-card rounded-2xl p-5 border border-border"
            >
                <div className="flex items-center gap-2 mb-4">
                    <BookOpen className="w-5 h-5 text-gold" />
                    <h3 className="font-serif font-bold text-lg text-foreground">
                        Detalhes
                    </h3>
                </div>
                <div className="grid gap-3 text-sm">
                    <div className="grid grid-cols-3">
                        <span className="text-muted-foreground">Autor</span>
                        <span className="col-span-2 text-foreground font-medium">
                            {book.details?.author}
                        </span>
                    </div>
                    <div className="grid grid-cols-3">
                        <span className="text-muted-foreground">Período</span>
                        <span className="col-span-2 text-foreground font-medium">
                            {book.details?.period}
                        </span>
                    </div>
                    <div className="grid grid-cols-3">
                        <span className="text-muted-foreground">Público-alvo</span>
                        <span className="col-span-2 text-foreground font-medium">
                            {book.details?.audience}
                        </span>
                    </div>
                    <div className="grid grid-cols-3">
                        <span className="text-muted-foreground">Contexto</span>
                        <span className="col-span-2 text-foreground font-medium">
                            {book.details?.context}
                        </span>
                    </div>
                    <div className="grid grid-cols-3">
                        <span className="text-muted-foreground">Propósito</span>
                        <span className="col-span-2 text-foreground font-medium leading-relaxed">
                            {book.details?.purpose}
                        </span>
                    </div>
                </div>
            </motion.div>

            {/* Impact Card */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-card rounded-2xl p-5 border border-border"
            >
                <div className="flex items-center gap-2 mb-4">
                    <Layers className="w-5 h-5 text-gold" />
                    <h3 className="font-serif font-bold text-lg text-foreground">
                        Impacto
                    </h3>
                </div>

                <div className="space-y-4">
                    <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                            Conexões Bíblicas
                        </h4>
                        <p className="text-sm text-foreground leading-relaxed">
                            {book.impact?.connections}
                        </p>
                    </div>

                    <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                            Relevância Teológica
                        </h4>
                        <p className="text-sm text-foreground leading-relaxed">
                            {book.impact?.theologicalRelevance}
                        </p>
                    </div>

                    <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                            Aplicação Prática
                        </h4>
                        <ul className="space-y-2">
                            {book.impact?.practicalApplication.map((app, idx) => (
                                <li key={idx} className="flex gap-2 text-sm text-foreground leading-relaxed">
                                    <span className="text-gold mt-1">•</span>
                                    <span>{app}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
