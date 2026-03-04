import { useState } from 'react';
import { X, Share, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePWAInstall } from '@/hooks/usePWAInstall';
import logo from '@/assets/logo.png';
import { toast } from 'sonner';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

const PWAInstallPrompt = () => {
  const { 
    deferredPrompt, 
    isStandalone, 
    isControlled,
    canShowFallback, 
    isIOS, 
    isInstalled,
    promptInstall, 
    dismiss 
  } = usePWAInstall();
  
  const [dismissed, setDismissed] = useState(false);

  // Debug Chip (DEV only)
  const renderDebugChip = () => {
    if (!import.meta.env.DEV) return null;
    return (
      <div className="fixed bottom-1 left-1 z-[100] bg-black/80 text-white text-[10px] p-1 rounded pointer-events-none opacity-50 hover:opacity-100 transition-opacity">
        <div>SW: {isControlled ? 'controlled' : 'no'}</div>
        <div>BIP: {deferredPrompt ? 'ready' : 'no-event'}</div>
        <div>Mode: {isStandalone ? 'standalone' : 'browser'}</div>
        <div>Installed: {isInstalled ? 'yes' : 'no'}</div>
      </div>
    );
  };

  // Rule: If installed, don't render anything (except debug chip)
  if (isInstalled) return renderDebugChip();

  // Rule A: If standalone, don't render anything (except debug chip)
  if (isStandalone) return renderDebugChip();

  // If manually dismissed, don't show
  if (dismissed) return renderDebugChip();

  const handleInstall = async () => {
    if (deferredPrompt) {
      await promptInstall();
      // Toast will be shown by the app logic or here if needed, 
      // but usually the OS handles the feedback. 
      // We can show a success toast if we want.
      toast.success("Instalação iniciada");
    }
  };

  const handleDismiss = () => {
    setDismissed(true);
    dismiss();
  };

  // Content for the prompt
  let content = null;

  // Rule B: If deferredPrompt exists (Premium CTA)
  if (deferredPrompt) {
    content = (
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Mapa da Aliança" className="w-12 h-12 rounded-xl flex-shrink-0" />
          <div>
            <h3 className="font-serif font-semibold text-foreground text-sm">
              Instale o App
            </h3>
            <p className="text-xs text-muted-foreground">
              Acesse rapidamente direto da tela inicial
            </p>
          </div>
        </div>
        <button
          onClick={handleInstall}
          className="w-full py-2.5 rounded-xl gradient-gold text-primary-foreground font-semibold text-sm transition-transform active:scale-[0.98]"
        >
          Instalar App
        </button>
      </div>
    );
  } 
  // Rule C: Fallback if no prompt but controlled (heuristic)
  else if (canShowFallback) {
    content = (
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Mapa da Aliança" className="w-12 h-12 rounded-xl flex-shrink-0" />
          <div>
            <h3 className="font-serif font-semibold text-foreground text-sm">
              Instale o App
            </h3>
            <p className="text-xs text-muted-foreground">
              Instale pelo menu do navegador
            </p>
          </div>
        </div>
        
        <div className="flex gap-2">
           <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className="w-full text-xs h-9 border-gold/20 hover:bg-gold/5 hover:text-gold">
                <Info className="w-3 h-3 mr-1.5" />
                Como instalar
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-64 p-3 text-xs" side="top" align="center">
              {isIOS ? (
                <div className="space-y-2">
                   <p className="font-medium text-foreground">No Safari:</p>
                   <p className="flex items-center gap-1.5">
                     1. Toque em <Share className="w-3.5 h-3.5 text-primary inline" /> <span className="font-medium">Compartilhar</span>
                   </p>
                   <p>2. Selecione <span className="font-medium">"Adicionar à Tela de Início"</span></p>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="font-medium text-foreground">No Chrome:</p>
                  <p>1. Toque no menu <span className="font-bold">⋮</span></p>
                  <p>2. Selecione <span className="font-medium">"Instalar aplicativo"</span> ou <span className="font-medium">"Adicionar à tela inicial"</span></p>
                </div>
              )}
            </PopoverContent>
          </Popover>
        </div>
      </div>
    );
  } else {
    // If neither rule applies, just render debug chip
    return renderDebugChip();
  }

  return (
    <>
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 80 }}
          className="fixed bottom-20 left-3 right-3 z-[60] rounded-2xl bg-card border border-border shadow-lg shadow-black/30 p-4"
        >
          <button
            onClick={handleDismiss}
            className="absolute top-3 right-3 p-1 rounded-full hover:bg-secondary transition-colors"
            aria-label="Fechar"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>

          {content}
        </motion.div>
      </AnimatePresence>
      {renderDebugChip()}
    </>
  );
};

export default PWAInstallPrompt;
