import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight, Bookmark, Filter, Clock,
  Calendar, User, BookOpen, Lightbulb, MessageSquare,
  Target, Heart
} from 'lucide-react';
import { sampleSermons } from '@/data/sermons';
import { Sermon } from '@/types/bible';

const sermonThemes = ['Felicidade', 'Crescimento', 'Espiritualidade', 'Ansiedade', 'Paz', 'Oração', 'Família', 'Relacionamentos', 'Fundamentos'];

const SermonsTab = () => {
  const [selectedSermon, setSelectedSermon] = useState<Sermon | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);

  const filtered = selectedTheme
    ? sampleSermons.filter(s => s.themeTags.includes(selectedTheme))
    : sampleSermons;

  if (selectedSermon) {
    return <SermonDetail sermon={selectedSermon} onBack={() => setSelectedSermon(null)} />;
  }

  return (
    <div className="p-4 space-y-6">
      <div>
        <h2 className="text-xl font-serif font-bold text-foreground mb-1">Sermões</h2>
        <p className="text-xs text-muted-foreground">Mensagens que edificam e transformam</p>
      </div>

      {/* Theme filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        <button
          onClick={() => setSelectedTheme(null)}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${!selectedTheme ? 'bg-gold text-primary-foreground' : 'bg-card border border-border text-muted-foreground hover:border-gold/30'
            }`}
        >
          <Filter className="w-3 h-3" /> Todos
        </button>
        {sermonThemes.map(theme => (
          <button
            key={theme}
            onClick={() => setSelectedTheme(selectedTheme === theme ? null : theme)}
            className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${selectedTheme === theme ? 'bg-gold text-primary-foreground' : 'bg-card border border-border text-muted-foreground hover:border-gold/30'
              }`}
          >
            {theme}
          </button>
        ))}
      </div>

      {/* Sermon list */}
      <div className="space-y-4">
        {filtered.map((sermon, i) => (
          <motion.button
            key={sermon.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.02 }}
            onClick={() => setSelectedSermon(sermon)}
            className="w-full bg-card rounded-2xl overflow-hidden border border-border hover:border-gold/30 transition-all group text-left flex"
          >
            {sermon.thumbnailUrl && (
              <div className="w-24 bg-secondary flex-shrink-0 relative">
                <img src={sermon.thumbnailUrl} alt={sermon.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
              </div>
            )}
            <div className="p-4 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <div className="flex flex-wrap gap-1 mb-1.5">
                    {sermon.themeTags.slice(0, 2).map(tag => (
                      <span key={tag} className="text-[9px] uppercase font-bold text-gold tracking-wider">{tag}</span>
                    ))}
                  </div>
                  <h3 className="text-sm font-serif font-bold text-foreground group-hover:text-gold transition-colors leading-tight">{sermon.title}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    {sermon.preacher && (
                      <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <User className="w-2.5 h-2.5" /> {sermon.preacher}
                      </span>
                    )}
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <Clock className="w-2.5 h-2.5" /> {sermon.duration} min
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-gold transition-colors mt-6" />
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

const SermonDetail = ({ sermon, onBack }: { sermon: Sermon; onBack: () => void }) => {
  const [isSaved, setIsSaved] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-background pb-10">
      <div className="relative h-48 bg-secondary">
        {sermon.thumbnailUrl && (
          <img src={sermon.thumbnailUrl} alt={sermon.title} className="w-full h-full object-cover opacity-50" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <button
          onClick={onBack}
          className="absolute top-4 left-4 p-2 rounded-full bg-background/50 backdrop-blur-md text-foreground border border-white/10"
        >
          <ChevronRight className="w-5 h-5 rotate-180" />
        </button>
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex flex-wrap gap-2 mb-2">
            {sermon.themeTags.map(tag => (
              <span key={tag} className="px-2 py-0.5 rounded-full bg-gold/20 backdrop-blur-md text-[9px] font-bold text-gold uppercase tracking-wider border border-gold/30">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-2xl font-serif font-bold text-foreground leading-tight">{sermon.title}</h1>
        </div>
      </div>

      <div className="px-4 py-6 space-y-8">
        {/* Quick Info & Actions */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {sermon.preacher}</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {sermon.duration} min</span>
            </div>
            {sermon.series && (
              <p className="text-[10px] text-gold font-medium">Série: {sermon.series}</p>
            )}
          </div>
          <button
            onClick={() => setIsSaved(!isSaved)}
            className={`p-3 rounded-xl transition-all ${isSaved ? 'bg-gold/20 text-gold' : 'bg-card border border-border text-muted-foreground'}`}
          >
            <Bookmark className="w-5 h-5" fill={isSaved ? "currentColor" : "none"} />
          </button>
        </div>


        {/* Key Verse Box */}
        <div className="bg-card rounded-2xl p-5 border border-gold/20 shadow-sm relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-20 h-20 bg-gold/5 rounded-full blur-2xl group-hover:bg-gold/10 transition-colors" />
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-4 h-4 text-gold" />
            <p className="text-[10px] text-gold uppercase tracking-widest font-bold">Texto-chave</p>
          </div>
          <p className="text-lg font-serif font-semibold text-foreground leading-relaxed italic">
            "{sermon.keyText}"
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {sermon.supportTexts.map(ref => (
              <span key={ref} className="text-[10px] px-2 py-1 rounded-lg bg-secondary text-muted-foreground">{ref}</span>
            ))}
          </div>
        </div>

        {/* Big Idea */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-gold uppercase tracking-widest flex items-center gap-2">
            <Lightbulb className="w-4 h-4" /> A Grande Ideia
          </h3>
          <p className="text-base text-foreground leading-relaxed font-serif p-4 bg-secondary/30 rounded-xl border-l-4 border-gold italic">
            {sermon.bigIdea}
          </p>
        </div>

        {/* Introduction & Context */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-foreground">Introdução</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{sermon.intro}</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-foreground">Contexto Bíblico</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{sermon.context}</p>
          </div>
        </div>

        {/* Outline */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-gold uppercase tracking-widest flex items-center gap-2">
            <Target className="w-4 h-4" /> Esboço da Mensagem
          </h3>
          <div className="space-y-4">
            {sermon.outline.map((point, idx) => (
              <div key={idx} className="bg-card border border-border rounded-xl p-4 transition-all hover:border-gold/20">
                <h4 className="text-sm font-bold text-foreground mb-2 flex gap-2">
                  <span className="text-gold">{idx + 1}.</span> {point.heading}
                </h4>
                <p className="text-xs text-muted-foreground mb-3 leading-relaxed">{point.explanation}</p>
                {point.illustration && (
                  <div className="mb-3 p-3 bg-secondary/50 rounded-lg border-l-2 border-gold/30 italic text-[11px] text-muted-foreground">
                    <span className="font-bold text-gold non-italic mr-1">Ilustração:</span> {point.illustration}
                  </div>
                )}
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1.5">
                    {point.references.map(ref => (
                      <span key={ref} className="text-[9px] bg-secondary px-1.5 py-0.5 rounded text-gold/80">{ref}</span>
                    ))}
                  </div>
                  <ul className="space-y-1">
                    {point.applications.map((app, i) => (
                      <li key={i} className="text-[11px] text-muted-foreground flex gap-2">
                        <span className="text-gold mt-1 flex-shrink-0 animate-pulse">•</span> {app}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Conclusion & Call to Action */}
        <div className="bg-secondary/20 rounded-2xl p-6 border border-border space-y-4">
          <div>
            <h3 className="text-sm font-bold text-foreground mb-2">Conclusão</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{sermon.conclusion}</p>
          </div>
          <div className="pt-4 border-t border-border">
            <h3 className="text-xs font-bold text-gold uppercase tracking-widest mb-2 flex items-center gap-2">
              <Target className="w-4 h-4" /> Desafio Prático
            </h3>
            <p className="text-sm font-medium text-foreground leading-normal">{sermon.callToAction}</p>
          </div>
        </div>

        {/* Prayer Section */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-gold uppercase tracking-widest flex items-center gap-2">
            <Heart className="w-4 h-4" /> Oração
          </h3>
          <p className="text-sm text-muted-foreground italic leading-relaxed p-4 bg-gold/5 rounded-xl border border-gold/10">
            "{sermon.prayer}"
          </p>
        </div>

        {/* Discussion & Challenges */}
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-card border border-border rounded-xl p-5 space-y-4">
            <h3 className="text-xs font-bold text-gold uppercase tracking-widest flex items-center gap-2">
              <MessageSquare className="w-4 h-4" /> Perguntas para Reflexão
            </h3>
            <div className="space-y-3">
              {sermon.discussionQuestions.map((q, i) => (
                <p key={i} className="text-[12px] text-foreground/80 flex gap-3">
                  <span className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center text-[10px] text-gold font-bold flex-shrink-0">{i + 1}</span>
                  {q}
                </p>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-5 space-y-4">
            <h3 className="text-xs font-bold text-gold uppercase tracking-widest flex items-center gap-2">
              <Calendar className="w-4 h-4" /> Desafio da Semana
            </h3>
            <div className="space-y-2">
              {sermon.weekChallenge.map((c, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="w-5 h-5 rounded border border-gold/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-gold/20 rounded-sm" />
                  </div>
                  <p className="text-[12px] text-foreground/80">{c}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SermonsTab;
