import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, RefreshCw, BookOpen, Type, Minus, Plus, MousePointerClick } from 'lucide-react';
import { useBibleChapter } from '@/hooks/use-bible-chapter';
import { bookPortugueseNames } from '@/data/bibleApi';
import { AnnotationBottomSheet } from './AnnotationBottomSheet';
import { createAnnotation } from '@/lib/annotations';
import { toast } from "sonner";

interface ChapterViewerProps {
    bookId: string;
    chapter: number;
    totalChapters: number;
    onBack: () => void;
    onNavigate: (chapter: number) => void;
    initialScrollVerse?: number;
}

const FONT_SIZE_KEY = 'bible-reader-font-size';
const DEFAULT_FONT_SIZE = 18;
const MIN_FONT_SIZE = 14;
const MAX_FONT_SIZE = 28;

const ChapterViewer = ({ bookId, chapter, totalChapters, onBack, onNavigate, initialScrollVerse }: ChapterViewerProps) => {
    const { data, loading, error, retry } = useBibleChapter(bookId, chapter);
    const bookName = bookPortugueseNames[bookId] || bookId;
    const contentRef = useRef<HTMLDivElement>(null);
    const [showSettings, setShowSettings] = useState(false);
    
    // Range selection state
    const [selectionMode, setSelectionMode] = useState<'SINGLE' | 'RANGE'>('SINGLE');
    const [rangeStart, setRangeStart] = useState<number | null>(null);
    const [rangeEnd, setRangeEnd] = useState<number | null>(null);
    const [isSheetOpen, setIsSheetOpen] = useState(false);

    // Persist font size preference
    const [fontSize, setFontSize] = useState(() => {
        const saved = localStorage.getItem(FONT_SIZE_KEY);
        return saved ? parseInt(saved, 10) : DEFAULT_FONT_SIZE;
    });

    useEffect(() => {
        localStorage.setItem(FONT_SIZE_KEY, String(fontSize));
    }, [fontSize]);

    // Reset selection helper
    const resetSelection = () => {
        setRangeStart(null);
        setRangeEnd(null);
        setIsSheetOpen(false);
        setSelectionMode('SINGLE');
    };

    // Scroll to top when chapter changes
    useEffect(() => {
        contentRef.current?.scrollTo({ top: 0 });
        window.scrollTo({ top: 0 });
        
        // Reset selection on chapter change
        resetSelection();
    }, [bookId, chapter]);

    // Handle initial scroll to verse
    useEffect(() => {
        if (!loading && data && initialScrollVerse) {
            // Small timeout to ensure rendering is complete
            setTimeout(() => {
                const element = document.getElementById(`verse-${initialScrollVerse}`);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    // Highlight the verse briefly
                    element.classList.add('bg-gold/20');
                    setTimeout(() => element.classList.remove('bg-gold/20'), 2000);
                }
            }, 500);
        }
    }, [loading, data, initialScrollVerse]);

    const adjustFontSize = (delta: number) => {
        setFontSize(prev => Math.min(MAX_FONT_SIZE, Math.max(MIN_FONT_SIZE, prev + delta)));
    };

    const handleVerseClick = (verseNum: number) => {
        if (selectionMode === 'SINGLE') {
            setRangeStart(verseNum);
            setRangeEnd(verseNum);
            setIsSheetOpen(true);
            return;
        }

        // RANGE MODE
        if (rangeStart === null) {
            // First click: start selection
            setRangeStart(verseNum);
            setRangeEnd(null);
            toast.info("Agora selecione o versículo final", { duration: 2000 });
        } else {
            // Second click: end selection
            const start = Math.min(rangeStart, verseNum);
            const end = Math.max(rangeStart, verseNum);
            setRangeStart(start);
            setRangeEnd(end);
            setIsSheetOpen(true);
        }
    };

    const toggleSelectionMode = () => {
        if (selectionMode === 'SINGLE') {
            setSelectionMode('RANGE');
            setRangeStart(null);
            setRangeEnd(null);
            toast.info("Modo de seleção de trecho ativado", { duration: 2000 });
        } else {
            resetSelection();
        }
    };

    const handleSaveAnnotation = async (annotationData: { text: string; isPrivate: boolean }) => {
        if (!rangeStart || !rangeEnd) return;
        
        try {
            await createAnnotation({
                bookId,
                chapter,
                verseStart: rangeStart,
                verseEnd: rangeEnd,
                text: annotationData.text,
                visibility: annotationData.isPrivate ? 'PRIVATE' : 'PUBLIC',
            });
            
            toast.success("Anotação salva com sucesso!");
            resetSelection();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Erro ao salvar anotação.");
            throw error;
        }
    };

    return (
        <div className="flex flex-col min-h-[calc(100vh-120px)]">
            {/* ─── STICKY HEADER ─────────────────────────────────── */}
            <div className="sticky top-0 z-30 bg-background/95 backdrop-blur-lg border-b border-border/50">
                <div className="px-4 py-3 flex items-center justify-between">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gold/15 border border-gold/30 text-gold text-sm font-semibold hover:bg-gold/25 active:scale-95 transition-all"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Voltar
                    </button>

                    {/* Chapter title — center */}
                    <div className="text-center flex-1 mx-3">
                        <h2 className="text-sm sm:text-base font-serif font-bold text-foreground truncate">
                            {bookName} {chapter}
                        </h2>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center gap-1">
                        <button
                            onClick={toggleSelectionMode}
                            className={`p-2 rounded-lg transition-all ${selectionMode === 'RANGE' ? 'bg-gold/20 text-gold' : 'text-muted-foreground hover:text-foreground'}`}
                            aria-label={selectionMode === 'RANGE' ? "Cancelar seleção de trecho" : "Selecionar trecho"}
                            title="Selecionar trecho"
                        >
                            <MousePointerClick className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setShowSettings(!showSettings)}
                            className={`p-2 rounded-lg transition-all ${showSettings ? 'bg-gold/20 text-gold' : 'text-muted-foreground hover:text-foreground'
                                }`}
                            aria-label="Ajustar tamanho da fonte"
                        >
                            <Type className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* ─── FONT SIZE PANEL ───────────────────────────────── */}
                {showSettings && (
                    <div className="px-4 pb-3 flex items-center justify-center gap-4">
                        <span className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium">Fonte</span>
                        <div className="flex items-center gap-2 bg-card rounded-xl border border-border px-2 py-1.5">
                            <button
                                onClick={() => adjustFontSize(-1)}
                                disabled={fontSize <= MIN_FONT_SIZE}
                                className="p-1 rounded-md text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
                            >
                                <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-medium text-foreground w-8 text-center tabular-nums">
                                {fontSize}
                            </span>
                            <button
                                onClick={() => adjustFontSize(1)}
                                disabled={fontSize >= MAX_FONT_SIZE}
                                className="p-1 rounded-md text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
                            >
                                <Plus className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* ─── CHAPTER NAVIGATION BAR ────────────────────────── */}
            <div className="px-4 pt-4 pb-2 flex items-center justify-between">
                <button
                    onClick={() => onNavigate(chapter - 1)}
                    disabled={chapter <= 1}
                    className="flex items-center gap-1 text-xs text-muted-foreground hover:text-gold disabled:opacity-0 transition-all"
                >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Cap. {chapter - 1}
                </button>
                <span className="text-[11px] font-medium text-muted-foreground/60 tabular-nums">
                    {chapter} de {totalChapters}
                </span>
                <button
                    onClick={() => onNavigate(chapter + 1)}
                    disabled={chapter >= totalChapters}
                    className="flex items-center gap-1 text-xs text-muted-foreground hover:text-gold disabled:opacity-0 transition-all"
                >
                    Cap. {chapter + 1}
                    <ChevronRight className="w-3.5 h-3.5" />
                </button>
            </div>

            {/* ─── CONTENT AREA ──────────────────────────────────── */}
            <div ref={contentRef} className="flex-1 px-4 pb-6">

                {/* Loading */}
                {loading && (
                    <div className="flex flex-col items-center justify-center py-20 gap-5">
                        <div className="relative">
                            <div className="w-10 h-10 border-2 border-gold/20 rounded-full" />
                            <div className="w-10 h-10 border-2 border-transparent border-t-gold rounded-full animate-spin absolute inset-0" />
                        </div>
                        <p className="text-sm text-muted-foreground font-light">Carregando texto bíblico...</p>
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div className="rounded-2xl p-8 border border-red-500/15 bg-red-500/5 text-center space-y-5 mt-4">
                        <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center mx-auto">
                            <BookOpen className="w-7 h-7 text-red-400" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-foreground">Não foi possível carregar</p>
                            <p className="text-xs text-muted-foreground mt-1.5 max-w-xs mx-auto">{error}</p>
                        </div>
                        <button
                            onClick={retry}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold/15 text-gold text-sm font-medium hover:bg-gold/25 transition-all"
                        >
                            <RefreshCw className="w-4 h-4" />
                            Tentar novamente
                        </button>
                    </div>
                )}

                {/* ─── BIBLE TEXT ────────────────────────────────────── */}
                {data && data.verses.length > 0 && (
                    <article className="bible-reader-article">
                        {/* Decorative chapter number */}
                        <div className="text-center pt-2 pb-6 sm:pb-8">
                            <div className="inline-flex flex-col items-center gap-2">
                                <span className="text-4xl sm:text-5xl font-serif font-light text-gold/30 select-none leading-none">
                                    {chapter}
                                </span>
                                <div className="w-12 h-px bg-gold/20" />
                            </div>
                        </div>

                        {/* Verses container */}
                        <div
                            className="bible-text-container max-w-[680px] mx-auto pb-8 text-justify leading-relaxed"
                            style={{ fontSize: `${fontSize}px` }}
                        >
                            {data.verses.map((verse) => {
                                const isSelected = rangeStart !== null && rangeEnd !== null && verse.number >= rangeStart && verse.number <= rangeEnd;
                                const isSelectingStart = selectionMode === 'RANGE' && rangeStart === verse.number && rangeEnd === null;
                                
                                return (
                                    <span
                                        key={verse.number}
                                        id={`verse-${verse.number}`}
                                        className={`
                                            verse-span 
                                            cursor-pointer 
                                            transition-colors 
                                            px-0.5 
                                            rounded-sm
                                            ${isSelected 
                                                ? 'bg-gold/20' 
                                                : isSelectingStart
                                                    ? 'bg-gold/10 ring-1 ring-gold'
                                                    : 'hover:bg-secondary/30'
                                            }
                                        `}
                                        onClick={() => handleVerseClick(verse.number)}
                                    >
                                        <sup 
                                            className="font-bold mr-1 text-gold select-none"
                                            style={{ fontSize: '0.6em', verticalAlign: 'super' }}
                                        >
                                            {verse.number}
                                        </sup>
                                        {verse.text}{' '}
                                    </span>
                                );
                            })}
                        </div>

                        {/* End ornament */}
                        <div className="flex items-center justify-center gap-3 pt-8 sm:pt-10 pb-2">
                            <div className="w-6 h-px bg-gold/15" />
                            <span className="text-gold/25 text-xs select-none">✦</span>
                            <div className="w-6 h-px bg-gold/15" />
                        </div>
                    </article>
                )}

                {/* Empty state */}
                {data && data.verses.length === 0 && !loading && !error && (
                    <div className="rounded-2xl p-8 border border-border text-center mt-4">
                        <BookOpen className="w-8 h-8 text-muted-foreground/40 mx-auto mb-3" />
                        <p className="text-sm text-muted-foreground">
                            Texto não disponível para {bookName} {chapter}.
                        </p>
                    </div>
                )}
            </div>

            {/* ─── BOTTOM NAVIGATION ─────────────────────────────── */}
            {!loading && data && data.verses.length > 0 && selectionMode === 'SINGLE' && (
                <div className="sticky bottom-0 z-20 bg-background/95 backdrop-blur-lg border-t border-border/50 px-4 py-3">
                    <div className="flex gap-3 max-w-[680px] mx-auto">
                        <button
                            onClick={() => onNavigate(chapter - 1)}
                            disabled={chapter <= 1}
                            className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gold/10 border-2 border-gold/30 text-sm font-bold text-gold disabled:opacity-20 disabled:border-border disabled:text-muted-foreground hover:bg-gold/20 active:scale-[0.97] transition-all"
                        >
                            <ChevronLeft className="w-5 h-5" />
                            Cap. {chapter > 1 ? chapter - 1 : ''}
                        </button>
                        <button
                            onClick={() => onNavigate(chapter + 1)}
                            disabled={chapter >= totalChapters}
                            className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gold/10 border-2 border-gold/30 text-sm font-bold text-gold disabled:opacity-20 disabled:border-border disabled:text-muted-foreground hover:bg-gold/20 active:scale-[0.97] transition-all"
                        >
                            Cap. {chapter < totalChapters ? chapter + 1 : ''}
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            )}

            {/* ─── SELECTION BANNER ──────────────────────────────── */}
            {selectionMode === 'RANGE' && rangeEnd === null && (
                <div className="sticky bottom-0 z-40 bg-background/95 backdrop-blur-lg border-t border-gold/30 px-4 py-4 shadow-[0_-4px_12px_rgba(0,0,0,0.1)] animate-in slide-in-from-bottom-5">
                    <div className="max-w-[680px] mx-auto flex items-center justify-between gap-4">
                        <div className="flex-1 min-w-0">
                            {rangeStart === null ? (
                                <p className="text-sm font-medium text-foreground truncate">
                                    <span className="text-gold font-bold">Modo Trecho:</span> Toque no versículo inicial.
                                </p>
                            ) : (
                                <>
                                    <p className="text-sm font-medium text-foreground truncate">
                                        <span className="text-gold font-bold">Início:</span> {bookName} {chapter}:{rangeStart}
                                    </p>
                                    <p className="text-xs text-muted-foreground mt-0.5 truncate">
                                        Selecione o versículo final (ou o mesmo).
                                    </p>
                                </>
                            )}
                        </div>
                        <button
                            onClick={resetSelection}
                            className="shrink-0 px-4 py-2.5 rounded-lg bg-secondary hover:bg-secondary/80 text-sm font-medium text-foreground transition-colors border border-border"
                        >
                            Cancelar
                        </button>
                    </div>
                </div>
            )}

            <AnnotationBottomSheet
                isOpen={isSheetOpen}
                onClose={resetSelection}
                bookId={bookId}
                bookName={bookName}
                chapter={chapter}
                verseStart={rangeStart ?? 1}
                verseEnd={rangeEnd ?? 1}
                onSave={handleSaveAnnotation}
            />
        </div>
    );
};

export default ChapterViewer;
