import { useState, useMemo, useCallback } from 'react';
import { Clock, ChevronDown, ChevronUp, Filter } from 'lucide-react';
import { chronologicalReadings, ChronologicalReading } from '@/data/chronologicalChapters';
import { allBibleBooks } from '@/data/allBooks';
import ChapterViewer from './ChapterViewer';

interface ChronologicalTimelineProps {
    onBack: () => void;
}

const ChronologicalTimeline = ({ onBack }: ChronologicalTimelineProps) => {
    const [expandedSection, setExpandedSection] = useState<number | null>(null);
    const [filterPeriod, setFilterPeriod] = useState<string | null>(null);
    const [showFilter, setShowFilter] = useState(false);
    const [openChapter, setOpenChapter] = useState<{ bookId: string; chapter: number; totalChapters: number } | null>(null);

    // Get unique periods
    const periods = useMemo(() => {
        const uniquePeriods = new Map<string, number>();
        chronologicalReadings.forEach(r => {
            uniquePeriods.set(r.period, (uniquePeriods.get(r.period) || 0) + 1);
        });
        return Array.from(uniquePeriods.entries()).map(([name, count]) => ({ name, count }));
    }, []);

    const filteredReadings = useMemo(() => {
        if (!filterPeriod) return chronologicalReadings;
        return chronologicalReadings.filter(r => r.period === filterPeriod);
    }, [filterPeriod]);

    // Group by period for visual separation
    const groupedByPeriod = useMemo(() => {
        const groups: { period: string; readings: ChronologicalReading[] }[] = [];
        let currentPeriod = '';
        filteredReadings.forEach(reading => {
            if (reading.period !== currentPeriod) {
                currentPeriod = reading.period;
                groups.push({ period: currentPeriod, readings: [] });
            }
            groups[groups.length - 1].readings.push(reading);
        });
        return groups;
    }, [filteredReadings]);

    const totalChapters = useMemo(() => {
        return filteredReadings.reduce((acc, r) => acc + r.chapters.length, 0);
    }, [filteredReadings]);

    const toggleSection = useCallback((order: number) => {
        setExpandedSection(prev => prev === order ? null : order);
    }, []);

    // Color mapping for books to make timeline visually distinct
    const bookColors: Record<string, string> = {
        genesis: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400',
        job: 'bg-amber-500/15 border-amber-500/30 text-amber-400',
        exodus: 'bg-red-500/15 border-red-500/30 text-red-400',
        leviticus: 'bg-purple-500/15 border-purple-500/30 text-purple-400',
        numbers: 'bg-blue-500/15 border-blue-500/30 text-blue-400',
        deuteronomy: 'bg-teal-500/15 border-teal-500/30 text-teal-400',
        joshua: 'bg-orange-500/15 border-orange-500/30 text-orange-400',
        judges: 'bg-rose-500/15 border-rose-500/30 text-rose-400',
        ruth: 'bg-pink-500/15 border-pink-500/30 text-pink-400',
        psalms: 'bg-yellow-500/15 border-yellow-500/30 text-yellow-400',
        proverbs: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-400',
        matthew: 'bg-indigo-500/15 border-indigo-500/30 text-indigo-400',
        mark: 'bg-sky-500/15 border-sky-500/30 text-sky-400',
        luke: 'bg-violet-500/15 border-violet-500/30 text-violet-400',
        john: 'bg-fuchsia-500/15 border-fuchsia-500/30 text-fuchsia-400',
        acts: 'bg-lime-500/15 border-lime-500/30 text-lime-400',
        romans: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400',
        revelation: 'bg-red-500/15 border-red-500/30 text-red-400',
    };

    const getBookColor = (bookId: string) => bookColors[bookId] || 'bg-gold/15 border-gold/30 text-gold';

    return (
        <div className="p-4 space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <button onClick={onBack} className="text-gold text-sm flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    Linha do Tempo
                </button>
                <button
                    onClick={() => setShowFilter(!showFilter)}
                    className={`p-2 rounded-xl transition-all ${showFilter ? 'bg-gold/20 text-gold' : 'bg-secondary text-muted-foreground'}`}
                >
                    <Filter className="w-4 h-4" />
                </button>
            </div>

            {/* Stats bar */}
            <div className="bg-card rounded-2xl p-4 border border-border shadow-gold">
                <div className="flex items-center justify-between mb-2">
                    <div>
                        <p className="text-xs text-muted-foreground">Leitura Cronológica Completa</p>
                        <p className="text-lg font-serif font-bold text-foreground">
                            {filteredReadings.length} Seções · {totalChapters} Capítulos
                        </p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center">
                        <Clock className="w-6 h-6 text-gold" />
                    </div>
                </div>
                {filterPeriod && (
                    <div className="flex items-center gap-2 mt-2">
                        <span className="text-[10px] text-muted-foreground">Filtrado por:</span>
                        <span className="text-[10px] font-medium text-gold bg-gold/10 px-2 py-0.5 rounded-full border border-gold/20">
                            {filterPeriod}
                        </span>
                        <button
                            onClick={() => setFilterPeriod(null)}
                            className="text-[10px] text-muted-foreground hover:text-gold transition-colors underline"
                        >
                            Limpar
                        </button>
                    </div>
                )}
            </div>

            {/* Filter Panel */}
            {showFilter && (
                <div className="bg-card rounded-xl border border-border p-3 space-y-2">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Filtrar por período</p>
                    <div className="flex flex-wrap gap-1.5">
                        <button
                            onClick={() => setFilterPeriod(null)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-medium transition-all ${!filterPeriod ? 'bg-gold text-primary-foreground' : 'bg-secondary text-muted-foreground hover:text-foreground'}`}
                        >
                            Todos
                        </button>
                        {periods.map(p => (
                            <button
                                key={p.name}
                                onClick={() => setFilterPeriod(p.name)}
                                className={`px-3 py-1.5 rounded-lg text-[10px] font-medium transition-all ${filterPeriod === p.name ? 'bg-gold text-primary-foreground' : 'bg-secondary text-muted-foreground hover:text-foreground'}`}
                            >
                                {p.name} ({p.count})
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Timeline */}
            {groupedByPeriod.map((group, gi) => (
                <div key={`${group.period}-${gi}`} className="space-y-2">
                    {/* Period Header */}
                    <div className="flex items-center gap-2 mt-2">
                        <div className="w-2 h-2 rounded-full bg-gold flex-shrink-0" />
                        <h3 className="text-xs font-semibold text-gold uppercase tracking-wider">{group.period}</h3>
                        <div className="flex-1 h-px bg-gold/20" />
                    </div>

                    {/* Readings in this period */}
                    <div className="space-y-1.5 ml-1 border-l-2 border-gold/10 pl-4">
                        {group.readings.map((reading) => {
                            const colorClasses = getBookColor(reading.bookId);
                            return (
                                <div key={reading.order}>
                                    <div className="bg-card rounded-xl border border-border overflow-hidden hover:border-gold/20 transition-all">
                                        <button
                                            onClick={() => toggleSection(reading.order)}
                                            className="w-full flex items-center gap-3 p-3 group"
                                        >
                                            {/* Order number */}
                                            <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-gold/10 flex items-center justify-center">
                                                <span className="text-[10px] font-bold text-gold">{reading.order}</span>
                                            </div>

                                            {/* Book badge */}
                                            <div className={`flex-shrink-0 px-2 py-0.5 rounded-md border text-[10px] font-semibold ${colorClasses}`}>
                                                {reading.bookName}
                                            </div>

                                            {/* Info */}
                                            <div className="flex-1 text-left min-w-0">
                                                <p className="text-xs text-foreground truncate group-hover:text-gold transition-colors">
                                                    {reading.context}
                                                </p>
                                                <p className="text-[10px] text-muted-foreground">
                                                    {reading.dateEstimate} · Cap. {reading.chapters.length === 1
                                                        ? reading.chapters[0]
                                                        : `${reading.chapters[0]}–${reading.chapters[reading.chapters.length - 1]}`
                                                    }
                                                </p>
                                            </div>

                                            {expandedSection === reading.order ? (
                                                <ChevronUp className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                                            ) : (
                                                <ChevronDown className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                                            )}
                                        </button>

                                        {/* Expanded */}
                                        {expandedSection === reading.order && (
                                            <div className="px-3 pb-3 pt-0.5">
                                                <div className="border-t border-border/50 pt-2.5">
                                                    <div className="grid grid-cols-7 gap-1.5">
                                                        {reading.chapters.map(ch => {
                                                            const bookData = allBibleBooks.find(b => b.id === reading.bookId);
                                                            const totalChap = bookData?.chapters || 1;
                                                            return (
                                                                <button
                                                                    key={ch}
                                                                    onClick={() => setOpenChapter({ bookId: reading.bookId, chapter: ch, totalChapters: totalChap })}
                                                                    className="aspect-square flex items-center justify-center bg-gold/5 rounded-lg border border-gold/20 text-xs font-medium text-foreground hover:bg-gold/15 hover:text-gold transition-all"
                                                                >
                                                                    {ch}
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            ))}

            {/* ChapterViewer Overlay */}
            {openChapter !== null && (
                <div className="fixed inset-0 z-[100] bg-background overflow-y-auto">
                    <ChapterViewer
                        bookId={openChapter.bookId}
                        chapter={openChapter.chapter}
                        totalChapters={openChapter.totalChapters}
                        onBack={() => setOpenChapter(null)}
                        onNavigate={(ch) => {
                            if (ch >= 1 && ch <= openChapter.totalChapters) {
                                setOpenChapter({ ...openChapter, chapter: ch });
                            }
                        }}
                    />
                </div>
            )}
        </div>
    );
};

export default ChronologicalTimeline;
