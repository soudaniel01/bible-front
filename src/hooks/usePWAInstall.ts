import { useState, useEffect } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState(false);
  const [isControlled, setIsControlled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check local storage
    if (localStorage.getItem('pwa_installed') === '1') {
      setIsInstalled(true);
    }

    // Check if standalone
    const checkStandalone = () => {
      const isStandaloneMode = window.matchMedia('(display-mode: standalone)').matches || 
                               (navigator as any).standalone === true;
      setIsStandalone(isStandaloneMode);
      if (isStandaloneMode) {
        setIsInstalled(true);
        localStorage.setItem('pwa_installed', '1');
      }
    };

    checkStandalone();
    window.matchMedia('(display-mode: standalone)').addEventListener('change', checkStandalone);

    // Check if controlled by SW
    const checkControlled = () => {
      setIsControlled(!!navigator.serviceWorker?.controller);
    };
    checkControlled();
    navigator.serviceWorker?.addEventListener('controllerchange', checkControlled);

    // Check iOS
    const ua = navigator.userAgent;
    const isIOSDevice = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    setIsIOS(isIOSDevice);

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handler);

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setIsInstalled(true);
      localStorage.setItem('pwa_installed', '1');
      checkStandalone();
    };

    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.matchMedia('(display-mode: standalone)').removeEventListener('change', checkStandalone);
      navigator.serviceWorker?.removeEventListener('controllerchange', checkControlled);
      window.removeEventListener('beforeinstallprompt', handler);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const promptInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      // We don't set isInstalled here immediately, we wait for appinstalled event
      // or we can set it optimistically if we want to be aggressive
    }
  };

  const dismiss = () => {
    setDeferredPrompt(null);
  };

  const canShowFallback = !isInstalled && !isStandalone && isControlled;

  return { 
    deferredPrompt, 
    isStandalone, 
    isControlled, 
    canShowFallback, 
    isIOS,
    isInstalled,
    promptInstall, 
    dismiss 
  };
}
