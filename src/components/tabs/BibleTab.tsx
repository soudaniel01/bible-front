import { useState } from 'react';
import { ChevronRight, BookOpen, Clock } from 'lucide-react';
import { chronologicalBooks } from '@/data/sampleData';
import BookDetail from '@/components/bible/BookDetail';
import ChronologicalTimeline from '@/components/bible/ChronologicalTimeline';

const BibleTab = () => {
  const [viewMode, setViewMode] = useState<'chronological' | 'traditional'>('chronological');
  const [selectedBook, setSelectedBook] = useState<string | null>(null);
  const [showTimeline, setShowTimeline] = useState(false);

  const sortedBooks = [...chronologicalBooks].sort((a, b) =>
    viewMode === 'chronological' ? a.chronologicalOrder - b.chronologicalOrder : a.traditionalOrder - b.traditionalOrder
  );

  // Group by period
  const periods = sortedBooks.reduce((acc, book) => {
    if (!acc[book.period]) acc[book.period] = [];
    acc[book.period].push(book);
    return acc;
  }, {} as Record<string, typeof sortedBooks>);

  if (showTimeline) {
    return <ChronologicalTimeline onBack={() => setShowTimeline(false)} />;
  }

  if (selectedBook) {
    const book = chronologicalBooks.find(b => b.id === selectedBook);
    if (book) return <BookDetail book={book} onBack={() => setSelectedBook(null)} />;
  }

  return (
    <div className="p-4 space-y-6">
      {/* Progress indicator */}
      <div className="bg-card rounded-2xl p-4 border border-border shadow-gold">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-gold" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Período atual</p>
            <p className="text-sm font-serif font-semibold text-foreground">Criação e Patriarcas</p>
          </div>
        </div>
        <div className="w-full bg-secondary rounded-full h-1.5 mt-3">
          <div className="gradient-gold h-1.5 rounded-full" style={{ width: '8%' }} />
        </div>
        <p className="text-[10px] text-muted-foreground mt-1.5">8% concluído</p>
      </div>

      {/* Chronological Timeline CTA */}
      <button
        onClick={() => setShowTimeline(true)}
        className="w-full flex items-center gap-3 p-4 bg-gradient-to-r from-gold/10 to-gold/5 rounded-2xl border border-gold/20 hover:border-gold/40 active:scale-[0.98] transition-all group"
      >
        <div className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center group-hover:bg-gold/30 transition-all">
          <Clock className="w-5 h-5 text-gold" />
        </div>
        <div className="flex-1 text-left">
          <p className="text-sm font-semibold text-foreground group-hover:text-gold transition-colors">
            Linha do Tempo Cronológica
          </p>
          <p className="text-[10px] text-muted-foreground">
            Veja todos os capítulos intercalados na ordem histórica
          </p>
        </div>
        <ChevronRight className="w-4 h-4 text-gold" />
      </button>

      {/* View toggle */}
      <div className="flex bg-card/60 rounded-xl p-1 mb-6 border border-border/40 relative">
        {(['chronological', 'traditional'] as const).map(mode => {
          const isActive = viewMode === mode;
          return (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`relative flex-1 py-2 text-sm font-medium transition-colors z-10 ${isActive ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
            >
              {isActive && (
                <div
                  className="absolute inset-0 bg-gold rounded-lg shadow-sm border border-gold/20 -z-10"
                />
              )}
              {mode === 'chronological' ? 'Cronológica' : 'Tradicional'}
            </button>
          );
        })}
      </div>

      {/* Books list by period */}
      {Object.entries(periods).map(([period, books], i) => (
        <div key={period}>
          <h3 className="text-xs font-semibold text-gold uppercase tracking-wider mb-3">{period}</h3>
          <div className="space-y-2">
            {books.map(book => (
              <button
                key={book.id}
                onClick={() => setSelectedBook(book.id)}
                className="w-full flex items-center justify-between p-3.5 bg-card rounded-xl border border-border hover:border-gold/30 active:scale-[0.98] transition-all group"
              >
                <div className="text-left">
                  <p className="text-sm font-medium text-foreground group-hover:text-gold transition-colors">{book.name}</p>
                  <p className="text-xs text-muted-foreground">{book.chapters} capítulos</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-gold transition-colors" />
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default BibleTab;
