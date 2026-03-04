import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Search as SearchIcon, Book, BookOpen, Mic } from 'lucide-react';
import { chronologicalBooks, sampleDevotionals, sampleSermons } from '@/data/sampleData';

interface SearchOverlayProps {
  onClose: () => void;
}

const SearchOverlay = ({ onClose }: SearchOverlayProps) => {
  const [query, setQuery] = useState('');

  const filteredBooks = chronologicalBooks.filter(b =>
    b.name.toLowerCase().includes(query.toLowerCase()) ||
    b.period.toLowerCase().includes(query.toLowerCase())
  );
  const filteredDevotionals = sampleDevotionals.filter(d =>
    d.title.toLowerCase().includes(query.toLowerCase()) ||
    d.category.toLowerCase().includes(query.toLowerCase())
  );
  const filteredSermons = sampleSermons.filter(s =>
    s.title.toLowerCase().includes(query.toLowerCase()) ||
    s.themeTags.some(t => t.toLowerCase().includes(query.toLowerCase()))
  );

  const hasResults = query.length > 0 && (filteredBooks.length > 0 || filteredDevotionals.length > 0 || filteredSermons.length > 0);
  const noResults = query.length > 2 && !hasResults;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-background"
    >
      <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
        <SearchIcon className="w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Buscar livros, devocionais, sermões..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground outline-none text-sm"
          autoFocus
        />
        <button onClick={onClose} className="p-1">
          <X className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      <div className="overflow-y-auto p-4 space-y-6 max-h-[calc(100vh-60px)]">
        {query.length === 0 && (
          <p className="text-muted-foreground text-sm text-center mt-8">
            Digite para buscar na Bíblia, devocionais e sermões
          </p>
        )}

        {filteredBooks.length > 0 && (
          <div>
            <h3 className="text-xs font-semibold text-gold uppercase tracking-wider mb-3 flex items-center gap-2">
              <Book className="w-3.5 h-3.5" /> Livros da Bíblia
            </h3>
            <div className="space-y-2">
              {filteredBooks.slice(0, 5).map(book => (
                <div key={book.id} className="p-3 bg-card rounded-lg border border-border">
                  <p className="text-sm font-medium text-foreground">{book.name}</p>
                  <p className="text-xs text-muted-foreground">{book.period}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {filteredDevotionals.length > 0 && (
          <div>
            <h3 className="text-xs font-semibold text-gold uppercase tracking-wider mb-3 flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5" /> Devocionais
            </h3>
            <div className="space-y-2">
              {filteredDevotionals.slice(0, 5).map(dev => (
                <div key={dev.id} className="p-3 bg-card rounded-lg border border-border">
                  <p className="text-sm font-medium text-foreground">{dev.title}</p>
                  <p className="text-xs text-muted-foreground">{dev.category} · {dev.verseReference}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {filteredSermons.length > 0 && (
          <div>
            <h3 className="text-xs font-semibold text-gold uppercase tracking-wider mb-3 flex items-center gap-2">
              <Mic className="w-3.5 h-3.5" /> Sermões
            </h3>
            <div className="space-y-2">
              {filteredSermons.slice(0, 5).map(sermon => (
                <div key={sermon.id} className="p-3 bg-card rounded-lg border border-border">
                  <p className="text-sm font-medium text-foreground">{sermon.title}</p>
                  <p className="text-xs text-muted-foreground">{sermon.themeTags.join(', ')} · {sermon.keyText}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {noResults && (
          <p className="text-muted-foreground text-sm text-center mt-8">
            Nenhum resultado encontrado para "{query}"
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default SearchOverlay;
