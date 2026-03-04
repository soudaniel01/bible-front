import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Bookmark, Share2, Check, ChevronRight } from 'lucide-react';
import { sampleDevotionals, devotionalCategories } from '@/data/sampleData';
import { Devotional } from '@/types/bible';

const DevotionalsTab = () => {
  const [selectedDevotional, setSelectedDevotional] = useState<Devotional | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const todayDev = sampleDevotionals[0];
  const filtered = selectedCategory
    ? sampleDevotionals.filter(d => d.category === selectedCategory)
    : sampleDevotionals;

  if (selectedDevotional) {
    return <DevotionalDetail devotional={selectedDevotional} onBack={() => setSelectedDevotional(null)} />;
  }

  return (
    <div className="p-4 space-y-6">
      {/* Today's devotional */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <button
          onClick={() => setSelectedDevotional(todayDev)}
          className="w-full bg-card rounded-2xl p-5 border border-gold/20 shadow-gold text-left"
        >
          <p className="text-[10px] text-gold uppercase tracking-widest mb-2">Devocional do Dia</p>
          <h2 className="text-xl font-serif font-bold text-foreground mb-2">{todayDev.title}</h2>
          <p className="text-xs text-muted-foreground mb-3">{todayDev.verseReference}</p>
          <p className="text-sm text-muted-foreground line-clamp-2">{todayDev.content}</p>
          <div className="flex items-center gap-1 mt-3 text-gold text-xs font-medium">
            Ler devocional <ChevronRight className="w-3.5 h-3.5" />
          </div>
        </button>
      </motion.div>

      {/* Categories */}
      <div>
        <h3 className="text-xs font-semibold text-gold uppercase tracking-wider mb-3">Categorias</h3>
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {devotionalCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(selectedCategory === cat.label ? null : cat.label)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat.label
                  ? 'bg-gold text-primary-foreground'
                  : 'bg-card border border-border text-muted-foreground'
              }`}
            >
              <span>{cat.icon}</span> {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Archive */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="w-3.5 h-3.5 text-gold" />
          <h3 className="text-xs font-semibold text-gold uppercase tracking-wider">Arquivo</h3>
        </div>
        <div className="space-y-2">
          {filtered.map((dev, i) => (
            <motion.button
              key={dev.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => setSelectedDevotional(dev)}
              className="w-full flex items-center justify-between p-3.5 bg-card rounded-xl border border-border hover:border-gold/30 transition-all group text-left"
            >
              <div>
                <p className="text-sm font-medium text-foreground group-hover:text-gold transition-colors">{dev.title}</p>
                <p className="text-xs text-muted-foreground">{dev.category} · {dev.date}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

const DevotionalDetail = ({ devotional, onBack }: { devotional: Devotional; onBack: () => void }) => {
  const [isRead, setIsRead] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  return (
    <div className="p-4 space-y-5">
      <button onClick={onBack} className="flex items-center gap-2 text-gold text-sm">
        <ChevronRight className="w-4 h-4 rotate-180" /> Voltar
      </button>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
        <div>
          <span className="text-[10px] text-gold uppercase tracking-widest">{devotional.category}</span>
          <h1 className="text-2xl font-serif font-bold text-foreground mt-1">{devotional.title}</h1>
          <p className="text-xs text-muted-foreground mt-1">{devotional.date}</p>
        </div>

        <div className="bg-gold/10 rounded-xl p-4 border border-gold/20">
          <p className="text-xs text-gold uppercase tracking-wider mb-1">Versículo-base</p>
          <p className="text-sm font-serif italic text-foreground leading-relaxed">"{devotional.verseText}"</p>
          <p className="text-xs text-gold mt-2 font-medium">— {devotional.verseReference}</p>
        </div>

        <p className="text-sm text-foreground leading-relaxed">{devotional.content}</p>

        <div>
          <h3 className="text-xs font-semibold text-gold uppercase tracking-wider mb-2">Aplicação Prática</h3>
          <ul className="space-y-2">
            {devotional.practicalApplication.map((app, i) => (
              <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                <span className="text-gold mt-0.5">•</span>
                <span>{app}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-card rounded-xl p-4 border border-border">
          <h3 className="text-xs font-semibold text-gold uppercase tracking-wider mb-2">Oração Sugerida</h3>
          <p className="text-sm text-muted-foreground italic leading-relaxed">{devotional.suggestedPrayer}</p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setIsSaved(!isSaved)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all ${
              isSaved ? 'bg-gold text-primary-foreground' : 'bg-card border border-border text-muted-foreground'
            }`}
          >
            <Bookmark className="w-4 h-4" /> {isSaved ? 'Salvo' : 'Salvar'}
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium bg-card border border-border text-muted-foreground">
            <Share2 className="w-4 h-4" /> Compartilhar
          </button>
          <button
            onClick={() => setIsRead(!isRead)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all ${
              isRead ? 'bg-gold text-primary-foreground' : 'bg-card border border-border text-muted-foreground'
            }`}
          >
            <Check className="w-4 h-4" /> {isRead ? 'Lido' : 'Marcar'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default DevotionalsTab;
