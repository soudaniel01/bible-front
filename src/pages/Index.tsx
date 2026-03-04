import { ThemeToggle } from '@/components/ThemeToggle';
import { Book, BookOpen, Mic, CalendarCheck, Search, Library, LogOut } from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import BibleTab from '@/components/tabs/BibleTab';
import DevotionalsTab from '@/components/tabs/DevotionalsTab';
import SermonsTab from '@/components/tabs/SermonsTab';
import PlansTab from '@/components/tabs/PlansTab';
import EstudosTab from '@/components/tabs/EstudosTab';
import AnnotationsTab from '@/components/tabs/AnnotationsTab';
import SearchOverlay from '@/components/SearchOverlay';
import PWAInstallPrompt from '@/components/PWAInstallPrompt';
import logo from '@/assets/logo.png';
import { Edit3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/auth/AuthContext';
import { useNavigate } from 'react-router-dom';

const tabs = [
  { id: 'bible', label: 'Bíblia', icon: Book },
  { id: 'annotations', label: 'Anotações', icon: Edit3 },
  { id: 'devotionals', label: 'Devocionais', icon: BookOpen },
  { id: 'sermons', label: 'Sermões', icon: Mic },
  { id: 'estudos', label: 'Estudos', icon: Library },
  { id: 'plans', label: 'Planos', icon: CalendarCheck },
];

const Index = () => {
  const [activeTab, setActiveTab] = useState('bible');
  const [showSearch, setShowSearch] = useState(false);
  const auth = useAuth();
  const navigate = useNavigate();

  const onSignOut = async () => {
    await auth.signOut();
    navigate('/login');
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-xl border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Mapa da Aliança" className="w-8 h-8 rounded-lg" />
            <h1 className="text-lg font-serif font-semibold text-foreground tracking-wide">
              Mapa da Aliança
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="icon" onClick={onSignOut} aria-label="Sair">
              <LogOut className="w-5 h-5 text-gold" />
            </Button>
            <button
              onClick={() => setShowSearch(true)}
              className="p-2 rounded-full hover:bg-secondary transition-colors"
              aria-label="Buscar"
            >
              <Search className="w-5 h-5 text-gold" />
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto pb-20">
        {activeTab === 'bible' && <BibleTab />}
        {activeTab === 'annotations' && <AnnotationsTab />}
        {activeTab === 'devotionals' && <DevotionalsTab />}
        {activeTab === 'sermons' && <SermonsTab />}
        {activeTab === 'estudos' && <EstudosTab />}
        {activeTab === 'plans' && <PlansTab />}
      </main>

      {/* Bottom Tabs */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-xl border-t border-border safe-bottom">
        <div className="flex items-center justify-around px-2 py-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex flex-col items-center gap-0.5 py-2 px-3 min-w-[64px] transition-colors"
              >
                <div className={`p-1.5 rounded-xl transition-all duration-300 ${isActive ? 'bg-gold/20' : ''}`}>
                  <Icon className={`w-5 h-5 transition-colors duration-300 ${isActive ? 'text-gold' : 'text-muted-foreground'}`} />
                </div>
                <span className={`text-[10px] font-medium transition-colors duration-300 ${isActive ? 'text-gold' : 'text-muted-foreground'}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Search Overlay */}
      <AnimatePresence>
        {showSearch && <SearchOverlay onClose={() => setShowSearch(false)} />}
      </AnimatePresence>

      {/* PWA Install Prompt */}
      <PWAInstallPrompt />
    </div>
  );
};

export default Index;
