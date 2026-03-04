import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Edit3, Trash2, Calendar, Archive, ArchiveRestore, MoreHorizontal, BookOpen } from "lucide-react";
import { 
    Annotation, 
    listAnnotations, 
    listAnnotationReferences,
    deleteAnnotation, 
    archiveAnnotation, 
    unarchiveAnnotation,
    updateAnnotation,
    AnnotationReference
} from "@/lib/annotations";
import { EmptyState } from "@/components/ui/EmptyState";
import { parseReferences } from "@/lib/referenceParser";
import { bookPortugueseNames } from "@/data/bibleApi";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AnnotationBottomSheet } from "@/components/bible/AnnotationBottomSheet";

const AnnotationsTab = () => {
    const navigate = useNavigate();
    const [annotations, setAnnotations] = useState<Annotation[]>([]);
    const [references, setReferences] = useState<AnnotationReference[]>([]);
    const [loading, setLoading] = useState(false);
    
    // Filters
    const [status, setStatus] = useState<"ACTIVE" | "ARCHIVED">("ACTIVE");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedReference, setSelectedReference] = useState<string>(""); // "bookId:chapter"

    // Editing
    const [editingAnnotation, setEditingAnnotation] = useState<Annotation | null>(null);

    const loadReferences = async () => {
        const refs = await listAnnotationReferences(status);
        const grouped = refs.reduce((acc, ref) => {
            const key = `${ref.bookId}:${ref.chapter}`;
            if (!acc[key]) {
                acc[key] = { ...ref, count: 0 };
            }
            acc[key].count += ref.count;
            return acc;
        }, {} as Record<string, AnnotationReference>);
        setReferences(Object.values(grouped));
    };

    useEffect(() => {
        loadReferences().catch(() => {});
    }, [status]);

    // Load annotations
    useEffect(() => {
        loadAnnotations();
    }, [status, searchQuery, selectedReference]);

    const loadAnnotations = async () => {
        setLoading(true);
        try {
            const [bookId, chapter] = selectedReference.split(":");
            const data = await listAnnotations({
                status,
                search: searchQuery,
                bookId: bookId || undefined,
                chapter: chapter ? parseInt(chapter) : undefined
            });
            setAnnotations(data);
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Erro ao carregar anotações");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm("Tem certeza que deseja excluir permanentemente esta anotação? Isso não pode ser desfeito.")) {
            try {
                const res = await deleteAnnotation(id);
                toast.success(res?.message ?? "Anotação excluída com sucesso");
                loadAnnotations();
                loadReferences();
            } catch (error) {
                toast.error(error instanceof Error ? error.message : "Erro ao excluir anotação");
            }
        }
    };

    const handleArchive = async (id: string) => {
        try {
            await archiveAnnotation(id);
            toast.success("Anotação arquivada");
            loadAnnotations();
            loadReferences();
        } catch (error) {
            toast.error("Erro ao arquivar");
        }
    };

    const handleUnarchive = async (id: string) => {
        try {
            await unarchiveAnnotation(id);
            toast.success("Anotação desarquivada");
            loadAnnotations();
            loadReferences();
        } catch (error) {
            toast.error("Erro ao desarquivar");
        }
    };

    const handleUpdate = async (data: { text: string; isPrivate: boolean }) => {
        if (!editingAnnotation) return;
        try {
            await updateAnnotation(editingAnnotation.id, {
                text: data.text,
                visibility: data.isPrivate ? "PRIVATE" : "PUBLIC"
            });
            toast.success("Anotação atualizada");
            loadAnnotations();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Erro ao atualizar anotação");
            throw error;
        }
    };

    const handleReferenceClick = (
        bookAbbrev: string,
        chapter: number,
        verseStart: number,
        verseEnd?: number
    ) => {
        // Need to map abbrev to ID if possible, or just ignore for now if not strictly required
        // But the requirement says: "Clique na referência (ex: “Josué 7:2–5”) deve: abrir o leitor..."
        // The parser gives us abbrev, we might need to map it.
        // For now, let's assume we can navigate if we have the book ID.
        // But parseReferences might not give book ID.
        // Wait, the Requirement says "Clique na referência" referring to the Annotation Card header?
        // "Card de anotação deve ter botões... Clique na referência (ex: “Josué 7:2–5”) deve..."
        // Ah, clicking the header of the card! Not the text inside.
        // "Navegação ao clicar referência (AnnotationsTab -> leitor + scroll)"
    };

    const handleCardHeaderClick = (note: Annotation) => {
        navigate(`/bible/${note.bookId}/${note.chapter}?verse=${note.verseStart}`);
    };

    return (
        <div className="p-4 space-y-4">
            {/* Filters */}
            <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm pb-2 pt-2 -mt-2 space-y-3">
                <div className="flex gap-2">
                    <button
                        onClick={() => setStatus("ACTIVE")}
                        className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${
                            status === "ACTIVE" 
                                ? "bg-gold text-primary-foreground" 
                                : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                        }`}
                    >
                        Ativas
                    </button>
                    <button
                        onClick={() => setStatus("ARCHIVED")}
                        className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${
                            status === "ARCHIVED" 
                                ? "bg-gold text-primary-foreground" 
                                : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                        }`}
                    >
                        Arquivadas
                    </button>
                </div>

                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Buscar texto..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 text-sm bg-secondary/50 border border-border rounded-xl focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold transition-all"
                    />
                </div>

                {/* References Dropdown */}
                {references.length > 0 && (
                    <div className="relative">
                        <select
                            value={selectedReference}
                            onChange={(e) => setSelectedReference(e.target.value)}
                            className="w-full appearance-none pl-9 pr-8 py-2.5 text-sm bg-secondary/50 border border-border rounded-xl focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold transition-all"
                        >
                            <option value="">Todas as passagens</option>
                            {references.map((ref) => {
                                const bookName = bookPortugueseNames[ref.bookId] || ref.bookId;
                                return (
                                    <option key={`${ref.bookId}:${ref.chapter}`} value={`${ref.bookId}:${ref.chapter}`}>
                                        {bookName} {ref.chapter} ({ref.count})
                                    </option>
                                );
                            })}
                        </select>
                        <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                            <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                )}
            </div>

            <AnimatePresence mode="popLayout">
                {loading && annotations.length === 0 ? (
                     <div className="text-center py-12">
                        <div className="w-8 h-8 border-2 border-gold/20 border-t-gold rounded-full animate-spin mx-auto mb-3" />
                        <p className="text-sm text-muted-foreground">Carregando anotações...</p>
                     </div>
                ) : annotations.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="mt-8"
                    >
                        <EmptyState
                            icon={Edit3}
                            title={status === "ACTIVE" ? "Sem anotações ativas" : "Arquivo vazio"}
                            description={
                                status === "ACTIVE" 
                                    ? "Suas reflexões e estudos bíblicos salvos aparecerão aqui."
                                    : "Anotações arquivadas aparecerão aqui."
                            }
                        />
                    </motion.div>
                ) : (
                    <div className="space-y-4">
                        {annotations.map((note) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                key={note.id}
                                className="bg-card rounded-2xl p-5 border border-border shadow-sm hover:border-gold/30 transition-all flex flex-col group"
                            >
                                {/* Header: Book + Actions */}
                                <div className="flex items-center justify-between mb-3">
                                    <button 
                                        onClick={() => handleCardHeaderClick(note)}
                                        className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                                    >
                                        <div className="px-2.5 py-1 rounded-md bg-gold/10 text-gold-light text-xs font-semibold uppercase tracking-wider">
                                            {bookPortugueseNames[note.bookId] || note.bookId} {note.chapter}:{note.verseStart}
                                            {note.verseEnd && note.verseEnd !== note.verseStart ? `-${note.verseEnd}` : ''}
                                        </div>
                                    </button>
                                    
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <button className="p-1.5 rounded-lg text-muted-foreground hover:bg-secondary transition-colors">
                                                <MoreHorizontal className="w-4 h-4" />
                                            </button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem onClick={() => setEditingAnnotation(note)}>
                                                <Edit3 className="w-4 h-4 mr-2" />
                                                Editar
                                            </DropdownMenuItem>
                                            {status === "ACTIVE" ? (
                                                <DropdownMenuItem onClick={() => handleArchive(note.id)}>
                                                    <Archive className="w-4 h-4 mr-2" />
                                                    Arquivar
                                                </DropdownMenuItem>
                                            ) : (
                                                <DropdownMenuItem onClick={() => handleUnarchive(note.id)}>
                                                    <ArchiveRestore className="w-4 h-4 mr-2" />
                                                    Desarquivar
                                                </DropdownMenuItem>
                                            )}
                                            <DropdownMenuItem 
                                                onClick={() => handleDelete(note.id)}
                                                className="text-destructive focus:text-destructive"
                                            >
                                                <Trash2 className="w-4 h-4 mr-2" />
                                                Excluir
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>

                                {/* Body Content */}
                                <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap flex-1 mb-4">
                                    {parseReferences(note.text, () => {})}
                                </p>

                                {/* Footer: Date */}
                                <div className="flex items-end justify-between mt-auto">
                                    <div className="flex items-center gap-2">
                                        {note.visibility === "PRIVATE" && (
                                            <span className="text-[10px] px-1.5 py-0.5 bg-secondary rounded text-muted-foreground border border-border/50">
                                                Privado
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground whitespace-nowrap">
                                        <Calendar className="w-3 h-3" />
                                        {new Date(note.createdAt).toLocaleDateString("pt-BR", {
                                            day: "2-digit",
                                            month: "short",
                                            year: "numeric",
                                        })}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </AnimatePresence>

            {/* Edit Sheet */}
            {editingAnnotation && (
                <AnnotationBottomSheet
                    isOpen={true}
                    onClose={() => setEditingAnnotation(null)}
                    bookId={editingAnnotation.bookId}
                    bookName={bookPortugueseNames[editingAnnotation.bookId] || editingAnnotation.bookId}
                    chapter={editingAnnotation.chapter}
                    verseStart={editingAnnotation.verseStart}
                    verseEnd={editingAnnotation.verseEnd}
                    initialText={editingAnnotation.text}
                    initialIsPrivate={editingAnnotation.visibility === "PRIVATE"}
                    title="Editar Anotação"
                    submitLabel="Salvar alterações"
                    onSave={handleUpdate}
                />
            )}
        </div>
    );
};

export default AnnotationsTab;
