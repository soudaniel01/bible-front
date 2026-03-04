import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Filter, BookOpen, Clock, Lightbulb, Bookmark } from 'lucide-react';
import { sampleStudies } from '@/data/sampleData';
import { BibleStudy } from '@/types/bible';

const studyCategories = ['Antigo Testamento', 'Novo Testamento', 'Temas Cristãos'];

const EstudosTab = () => {
    const [selectedStudy, setSelectedStudy] = useState<BibleStudy | null>(null);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const filtered = selectedCategory
        ? sampleStudies.filter(s => s.category === selectedCategory)
        : sampleStudies;

    if (selectedStudy) {
        return <StudyDetail study={selectedStudy} onBack={() => setSelectedStudy(null)} />;
    }

    return (
        <div className="p-4 space-y-6">
            <div>
                <h2 className="text-xl font-serif font-bold text-foreground mb-1">Estudos Bíblicos</h2>
                <p className="text-xs text-muted-foreground">Aprofunde seu conhecimento nas Escrituras</p>
            </div>

            {/* Category filters */}
            <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
                <button
                    onClick={() => setSelectedCategory(null)}
                    className={`flex flex-shrink-0 items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${!selectedCategory ? 'bg-gold text-primary-foreground' : 'bg-card border border-border text-muted-foreground hover:border-gold/30'
                        }`}
                >
                    <Filter className="w-3 h-3" /> Todos
                </button>
                {studyCategories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                        className={`flex flex-shrink-0 items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${selectedCategory === cat ? 'bg-gold text-primary-foreground' : 'bg-card border border-border text-muted-foreground hover:border-gold/30'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Studies list */}
            <div className="space-y-3">
                {filtered.map((study, i) => (
                    <motion.button
                        key={study.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04 }}
                        onClick={() => setSelectedStudy(study)}
                        className="w-full bg-card rounded-xl p-4 border border-border hover:border-gold/30 transition-all group text-left"
                    >
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-all">
                                <BookOpen className="w-5 h-5 text-gold" />
                            </div>
                            <div className="flex-1">
                                <span className="text-[10px] uppercase font-bold text-gold tracking-wider">{study.theme}</span>
                                <p className="text-sm font-serif font-bold text-foreground group-hover:text-gold transition-colors mt-0.5 leading-snug">{study.title}</p>
                                <div className="flex items-center gap-3 mt-2 text-[10px] text-muted-foreground">
                                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {study.duration}</span>
                                    <span>•</span>
                                    <span>{study.category}</span>
                                </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-gold transition-colors opacity-0 group-hover:opacity-100 flex-shrink-0 mt-3" />
                        </div>
                    </motion.button>
                ))}
                {filtered.length === 0 && (
                    <div className="text-center py-10 opacity-50">
                        <BookOpen className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm">Nenhum estudo encontrado nesta categoria.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

const StudyDetail = ({ study, onBack }: { study: BibleStudy; onBack: () => void }) => {
    const [isSaved, setIsSaved] = useState(study.isCompleted || false);

    return (
        <div className="p-4 space-y-5">
            <button onClick={onBack} className="flex items-center gap-2 text-gold text-sm font-medium hover:text-gold-light transition-colors">
                <ChevronRight className="w-4 h-4 rotate-180" /> Voltar
            </button>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                {/* Header */}
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-gold/10 text-gold uppercase tracking-wider">{study.theme}</span>
                        <span className="text-[10px] text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" /> {study.duration}</span>
                    </div>
                    <h1 className="text-2xl font-serif font-bold text-foreground leading-tight">{study.title}</h1>
                    <p className="text-sm text-muted-foreground mt-3 italic">{study.description}</p>
                </div>

                {/* Base Text */}
                <div className="bg-gradient-to-br from-gold/10 to-gold/5 rounded-2xl p-4 border border-gold/20 flex items-start gap-3">
                    <BookOpen className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-[10px] text-gold uppercase tracking-wider font-semibold mb-1">Texto Base</p>
                        <p className="text-sm font-serif font-medium text-foreground">{study.baseText}</p>
                    </div>
                </div>

                {/* Content Paragraphs */}
                <div className="space-y-4">
                    <h3 className="text-sm font-bold text-foreground flex items-center gap-2 border-b border-border pb-2">
                        <Lightbulb className="w-4 h-4 text-gold" /> Desenvolvimento
                    </h3>
                    <div className="space-y-4 text-sm text-foreground/80 leading-relaxed font-serif">
                        {study.content.map((paragraph, index) => (
                            <p key={index} className="text-justify">{paragraph}</p>
                        ))}
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-4 flex gap-3">
                    <button
                        onClick={() => setIsSaved(!isSaved)}
                        className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-medium transition-all ${isSaved ? 'bg-gold text-primary-foreground shadow-lg shadow-gold/20' : 'bg-card border border-border text-foreground hover:border-gold/40'
                            }`}
                    >
                        <Bookmark className="w-4 h-4" /> {isSaved ? 'Estudo Concluído' : 'Marcar como Concluído'}
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default EstudosTab;
