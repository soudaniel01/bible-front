import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, BookA, ChevronRight, X, Loader2 } from "lucide-react";
import { DictionaryTerm } from "@/data/dictionary";
import { Drawer } from "vaul";

export default function DictionaryTab() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedTerm, setSelectedTerm] = useState<DictionaryTerm | null>(null);
    const [dictionary, setDictionary] = useState<DictionaryTerm[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Initial load of dictionary
    useState(() => {
        import("@/data/dictionaryData").then((module) => {
            setDictionary(module.expandedDictionary);
            setIsLoading(false);
        });
    });

    // Optimized search with limiting to 50 results for 60fps UI
    const filteredTerms = useMemo(() => {
        const q = searchQuery.toLowerCase().trim();
        if (!q) return dictionary.slice(0, 50);

        const results = [];
        for (const term of dictionary) {
            if (
                term.term.toLowerCase().includes(q) ||
                term.tags.some((tag) => tag.toLowerCase().includes(q)) ||
                term.shortDefinition.toLowerCase().includes(q)
            ) {
                results.push(term);
            }
            if (results.length >= 50) break; // Hard limit for rendering performance
        }
        return results;
    }, [searchQuery, dictionary]);

    const totalResults = useMemo(() => {
        const q = searchQuery.toLowerCase().trim();
        if (!q) return dictionary.length;
        // Count total matches only if searching
        let count = 0;
        for (const term of dictionary) {
            if (term.term.toLowerCase().includes(q) ||
                term.tags.some(t => t.toLowerCase().includes(q))) {
                count++;
            }
        }
        return count;
    }, [searchQuery, dictionary]);

    return (
        <div className="p-4 space-y-6 pb-24">
            {/* Header and Search */}
            <div className="space-y-4 sticky top-0 bg-background/95 backdrop-blur z-10 pt-2 pb-4 -mt-2">
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center">
                        <BookA className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                        <h2 className="font-serif font-bold text-lg text-foreground">
                            Dicionário Bíblico
                        </h2>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-3 h-3 animate-spin text-gold" />
                                    <span>Carregando termos...</span>
                                </>
                            ) : (
                                <span>{dictionary.length.toLocaleString()} termos disponíveis</span>
                            )}
                        </div>
                    </div>
                </div>

                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Buscar termos, temas ou tags..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border rounded-xl focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold transition-all"
                    />
                </div>

                {searchQuery && (
                    <p className="text-[10px] text-muted-foreground">
                        Mostrando {filteredTerms.length} de {totalResults} resultados encontrados
                    </p>
                )}
            </div>

            {/* Term List */}
            <div className="grid gap-3">
                <AnimatePresence mode="popLayout">
                    {filteredTerms.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-center py-12"
                        >
                            <p className="text-muted-foreground text-sm">
                                Nenhum termo encontrado para "{searchQuery}".
                            </p>
                        </motion.div>
                    ) : (
                        filteredTerms.map((term, i) => (
                            <motion.button
                                key={term.id}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.2, delay: Math.min(i * 0.02, 0.4) }}
                                onClick={() => setSelectedTerm(term)}
                                className="flex items-center justify-between p-4 bg-card rounded-2xl border border-border hover:border-gold/40 transition-all text-left group"
                            >
                                <div className="space-y-1 flex-1 pr-4">
                                    <div className="flex items-center gap-2">
                                        <h3 className="text-base font-serif font-bold text-foreground group-hover:text-gold transition-colors">
                                            {term.term}
                                        </h3>
                                        {term.tags.length > 0 && (
                                            <span className="text-[8px] px-1.5 py-0.5 rounded-md bg-gold/10 text-gold uppercase font-bold tracking-tighter">
                                                {term.tags[0]}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                                        {term.shortDefinition}
                                    </p>
                                </div>
                                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-gold transition-colors shrink-0" />
                            </motion.button>
                        ))
                    )}
                </AnimatePresence>
            </div>

            {/* Term Details Bottom Sheet */}
            <Drawer.Root
                open={selectedTerm !== null}
                onOpenChange={(open) => !open && setSelectedTerm(null)}
                shouldScaleBackground
            >
                <Drawer.Portal>
                    <Drawer.Overlay className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm" />
                    <Drawer.Content className="fixed bottom-0 left-0 right-0 z-50 mt-24 flex h-[80vh] flex-col rounded-t-[20px] bg-background border-t border-border">
                        <div className="flex-1 rounded-t-[20px] bg-background">
                            <div className="mx-auto mt-4 h-1.5 w-12 rounded-full bg-muted" />

                            {selectedTerm && (
                                <>
                                    <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-border">
                                        <div>
                                            <h2 className="text-2xl font-serif font-bold text-gold mb-2">
                                                {selectedTerm.term}
                                            </h2>
                                            <div className="flex flex-wrap gap-2">
                                                {selectedTerm.tags.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="text-[10px] px-2.5 py-1 rounded-full bg-secondary border border-border text-muted-foreground"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => setSelectedTerm(null)}
                                            className="p-2 rounded-full bg-secondary text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            <X className="w-5 h-5" />
                                        </button>
                                    </div>

                                    <div className="overflow-y-auto px-6 py-6 pb-20 h-[calc(100%-120px)] space-y-8">
                                        <div>
                                            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                                                Definição Completa
                                            </h4>
                                            <p className="text-sm text-foreground leading-loose">
                                                {selectedTerm.definition}
                                            </p>
                                        </div>

                                        {selectedTerm.references.length > 0 && (
                                            <div>
                                                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                                                    Referências Bíblicas
                                                </h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {selectedTerm.references.map((ref) => (
                                                        <span
                                                            key={ref}
                                                            className="px-3 py-1.5 rounded-lg bg-gold/10 text-gold-light text-xs font-medium border border-gold/20"
                                                        >
                                                            {ref}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {selectedTerm.relatedTerms.length > 0 && (
                                            <div>
                                                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                                                    Termos Relacionados
                                                </h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {selectedTerm.relatedTerms.map((term) => (
                                                        <span
                                                            key={term}
                                                            className="px-3 py-1.5 rounded-lg bg-secondary border border-border text-muted-foreground text-xs font-medium"
                                                        >
                                                            {term}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    </Drawer.Content>
                </Drawer.Portal>
            </Drawer.Root>
        </div>
    );
}
