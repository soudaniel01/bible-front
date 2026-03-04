import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Check, Flame, Trophy, ArrowLeft } from 'lucide-react';
import { samplePlans } from '@/data/sampleData';
import { ReadingPlan } from '@/types/bible';

const PlansTab = () => {
  const [selectedPlan, setSelectedPlan] = useState<ReadingPlan | null>(null);
  const [completedDays, setCompletedDays] = useState<Set<string>>(new Set());

  if (selectedPlan) {
    return (
      <PlanDetail
        plan={selectedPlan}
        completedDays={completedDays}
        onComplete={(key) => {
          const next = new Set(completedDays);
          next.has(key) ? next.delete(key) : next.add(key);
          setCompletedDays(next);
        }}
        onBack={() => setSelectedPlan(null)}
      />
    );
  }

  return (
    <div className="p-4 space-y-6">
      <div>
        <h2 className="text-xl font-serif font-bold text-foreground mb-1">Planos de Leitura</h2>
        <p className="text-xs text-muted-foreground">Escolha seu ritmo e caminhe com propósito</p>
      </div>

      {/* Streak */}
      <div className="bg-card rounded-2xl p-4 border border-gold/20 shadow-gold flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center">
          <Flame className="w-6 h-6 text-gold" />
        </div>
        <div>
          <p className="text-2xl font-serif font-bold text-foreground">{completedDays.size}</p>
          <p className="text-xs text-muted-foreground">dias de leitura</p>
        </div>
        <div className="ml-auto flex gap-1.5">
          {[7, 30, 90].map(badge => (
            <div
              key={badge}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold ${completedDays.size >= badge
                  ? 'gradient-gold text-primary-foreground'
                  : 'bg-secondary text-muted-foreground'
                }`}
            >
              {badge}
            </div>
          ))}
        </div>
      </div>

      {/* Plans */}
      <div className="space-y-3">
        {samplePlans.map((plan, i) => (
          <motion.button
            key={plan.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => setSelectedPlan(plan)}
            className="w-full bg-card rounded-xl p-4 border border-border hover:border-gold/30 transition-all group text-left"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{plan.icon}</span>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground group-hover:text-gold transition-colors">{plan.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{plan.totalWeeks} semanas · {plan.description}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

const PlanDetail = ({
  plan, completedDays, onComplete, onBack
}: {
  plan: ReadingPlan;
  completedDays: Set<string>;
  onComplete: (key: string) => void;
  onBack: () => void;
}) => {
  const [expandedWeek, setExpandedWeek] = useState<number | null>(0);

  const totalDaysInView = plan.weeks.reduce((sum, w) => sum + w.days.length, 0);
  const completedCount = plan.weeks.reduce((sum, w) =>
    sum + w.days.filter(d => completedDays.has(`${plan.id}-${d.dayNumber}`)).length, 0
  );
  const progress = totalDaysInView > 0 ? (completedCount / totalDaysInView) * 100 : 0;

  return (
    <div className="p-4 space-y-5">
      <button onClick={onBack} className="flex items-center gap-2 text-gold text-sm">
        <ArrowLeft className="w-4 h-4" /> Voltar
      </button>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
        <div className="bg-card rounded-2xl p-5 border border-border shadow-gold">
          <span className="text-3xl">{plan.icon}</span>
          <h1 className="text-xl font-serif font-bold text-foreground mt-2">{plan.title}</h1>
          <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
          <div className="mt-4">
            <div className="flex justify-between text-xs text-muted-foreground mb-1">
              <span>{completedCount} de {totalDaysInView} dias</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-secondary rounded-full h-2">
              <div className="gradient-gold h-2 rounded-full transition-all" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>

        {/* Weeks */}
        <div className="space-y-2">
          {plan.weeks.map((week) => {
            const isExpanded = expandedWeek === week.weekNumber;
            const weekCompleted = week.days.every(d => completedDays.has(`${plan.id}-${d.dayNumber}`));

            return (
              <div key={week.weekNumber} className="bg-card rounded-xl border border-border overflow-hidden">
                <button
                  onClick={() => setExpandedWeek(isExpanded ? null : week.weekNumber)}
                  className="w-full flex items-center justify-between p-3.5 text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold ${weekCompleted ? 'gradient-gold text-primary-foreground' : 'bg-secondary text-muted-foreground'
                      }`}>
                      {weekCompleted ? <Check className="w-3.5 h-3.5" /> : week.weekNumber}
                    </div>
                    <span className="text-sm font-medium text-foreground">{week.title}</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 text-muted-foreground transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                </button>

                {isExpanded && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    className="border-t border-border"
                  >
                    <div className="p-3 space-y-1.5">
                      {week.days.map(day => {
                        const key = `${plan.id}-${day.dayNumber}`;
                        const done = completedDays.has(key);
                        return (
                          <button
                            key={day.dayNumber}
                            onClick={() => onComplete(key)}
                            className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-secondary/50 transition-colors text-left"
                          >
                            <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${done ? 'bg-gold border-gold' : 'border-border'
                              }`}>
                              {done && <Check className="w-3 h-3 text-primary-foreground" />}
                            </div>
                            <div className="flex-1">
                              <p className={`text-sm ${done ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                                Dia {day.dayNumber}
                              </p>
                              <p className="text-xs text-muted-foreground">{day.readings[0]}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

export default PlansTab;
