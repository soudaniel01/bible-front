import { useState } from 'react';
import { ArrowLeft, Clock, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { BibleBook } from '@/types/bible';
import { getBookChaptersInChronologicalOrder, ChronologicalReading } from '@/data/chronologicalChapters';
import ChapterViewer from './ChapterViewer';
import { BookIntroduction } from './BookIntroduction';

interface BookDetailProps {
  book: BibleBook;
  onBack: () => void;
}

const BookDetail = ({ book, onBack }: BookDetailProps) => {
  const [viewMode, setViewMode] = useState<'chronological' | 'traditional'>('chronological');
  const [expandedSection, setExpandedSection] = useState<number | null>(null);
  const [openChapter, setOpenChapter] = useState<number | null>(null);

  const { sections, totalSections } = getBookChaptersInChronologicalOrder(book.id);

  const toggleSection = (order: number) => {
    setExpandedSection(prev => prev === order ? null : order);
  };

  // Se um capítulo está aberto, mostra o viewer
  if (openChapter !== null) {
    return (
      <ChapterViewer
        bookId={book.id}
        chapter={openChapter}
        totalChapters={book.chapters}
        onBack={() => setOpenChapter(null)}
        onNavigate={(ch) => {
          if (ch >= 1 && ch <= book.chapters) setOpenChapter(ch);
        }}
      />
    );
  }

  return (
    <div className="p-4 space-y-6">
      <button onClick={onBack} className="flex items-center gap-2 text-gold text-sm">
        <ArrowLeft className="w-4 h-4" /> Voltar
      </button>

      <div>
        <div className="bg-card rounded-2xl p-5 border border-border shadow-gold">
          <p className="text-xs text-gold uppercase tracking-wider mb-1">{book.period}</p>
          <h2 className="text-2xl font-serif font-bold text-foreground mb-2">{book.name}</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">{book.periodDescription}</p>
          <div className="flex gap-2 mt-3 flex-wrap">
            {book.tags.map(tag => (
              <span key={tag} className="px-2.5 py-1 text-[10px] font-medium bg-gold/10 text-gold rounded-full border border-gold/20">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* View toggle for chapters */}
      {sections.length > 0 && (
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('chronological')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium transition-all ${viewMode === 'chronological' ? 'bg-gold text-primary-foreground' : 'bg-secondary text-muted-foreground'
              }`}
          >
            <Clock className="w-3.5 h-3.5" />
            Cronológica
          </button>
          <button
            onClick={() => setViewMode('traditional')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium transition-all ${viewMode === 'traditional' ? 'bg-gold text-primary-foreground' : 'bg-secondary text-muted-foreground'
              }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Tradicional
          </button>
        </div>
      )}

      {viewMode === 'chronological' && sections.length > 0 ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-xs font-semibold text-gold uppercase tracking-wider">
              Capítulos em Ordem Cronológica
            </h3>
            <span className="text-[10px] text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
              {totalSections} {totalSections === 1 ? 'seção' : 'seções'}
            </span>
          </div>
          <p className="text-[11px] text-muted-foreground leading-relaxed -mt-1 mb-2">
            Os capítulos estão organizados na ordem em que os eventos aconteceram historicamente.
          </p>

          {sections.map((section: ChronologicalReading) => (
            <div key={section.order}>
              <div className="bg-card rounded-xl border border-border overflow-hidden hover:border-gold/30 transition-all">
                <button
                  onClick={() => toggleSection(section.order)}
                  className="w-full flex items-center gap-3 p-3.5 group"
                >
                  <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-gold/15 flex items-center justify-center border border-gold/20">
                    <span className="text-xs font-bold text-gold">{section.order}</span>
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <p className="text-sm font-medium text-foreground group-hover:text-gold transition-colors truncate">
                      {section.context}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] text-gold/80 font-medium">{section.dateEstimate}</span>
                      <span className="text-[10px] text-muted-foreground">•</span>
                      <span className="text-[10px] text-muted-foreground">
                        Cap. {section.chapters.length === 1
                          ? section.chapters[0]
                          : `${section.chapters[0]}–${section.chapters[section.chapters.length - 1]}`}
                      </span>
                    </div>
                  </div>
                  <div className="flex-shrink-0 flex items-center gap-2">
                    <span className="text-[10px] font-medium text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
                      {section.chapters.length} cap{section.chapters.length > 1 ? 's' : ''}
                    </span>
                    {expandedSection === section.order
                      ? <ChevronUp className="w-4 h-4 text-muted-foreground" />
                      : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                  </div>
                </button>

                {expandedSection === section.order && (
                  <div className="px-3.5 pb-3.5 pt-0.5">
                    <div className="border-t border-border/50 pt-3">
                      <p className="text-[10px] text-muted-foreground mb-2 italic">
                        {section.period} — {section.context}
                      </p>
                      <div className="grid grid-cols-5 gap-2">
                        {section.chapters.map((ch: number) => (
                          <button
                            key={ch}
                            onClick={() => setOpenChapter(ch)}
                            className="aspect-square flex items-center justify-center bg-gold/5 rounded-xl border border-gold/20 text-sm font-medium text-foreground hover:bg-gold/15 hover:border-gold/40 hover:text-gold active:scale-95 transition-all"
                          >
                            {ch}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <h3 className="text-xs font-semibold text-gold uppercase tracking-wider mb-3">Capítulos</h3>
          <div className="grid grid-cols-5 gap-2">
            {Array.from({ length: book.chapters }, (_, i) => (
              <button
                key={i}
                onClick={() => setOpenChapter(i + 1)}
                className="aspect-square flex items-center justify-center bg-card rounded-xl border border-border text-sm font-medium text-foreground hover:border-gold/30 hover:text-gold transition-all"
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      )}

      <BookIntroduction book={book} />

      {sections.length > 0 && (
        <div className="bg-card rounded-2xl p-5 border border-border">
          <h3 className="text-sm font-serif font-semibold text-foreground mb-2">Leitura Cronológica</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            📖 Na leitura cronológica, este livro é dividido em {totalSections} {totalSections === 1 ? 'seção' : 'seções'} que se intercalam com outros livros para manter a ordem histórica dos eventos.
          </p>
        </div>
      )}
    </div>
  );
};

export default BookDetail;
