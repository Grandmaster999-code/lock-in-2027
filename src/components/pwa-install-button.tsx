'use client';

import { useEffect, useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
};

export function PWAInstallButton({ compact = false }: { compact?: boolean }) {
  const [installEvent, setInstallEvent] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent;
    setIsIOS(/iPad|iPhone|iPod/.test(ua) && !('MSStream' in window));
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
    setInstalled(isStandalone);

    const handlePrompt = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as InstallPromptEvent);
    };
    const handleInstalled = () => {
      setInstalled(true);
      setInstallEvent(null);
      setShowHelp(false);
    };

    window.addEventListener('beforeinstallprompt', handlePrompt);
    window.addEventListener('appinstalled', handleInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handlePrompt);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  const install = async () => {
    if (installed) return;
    if (!installEvent) {
      setShowHelp((value) => !value);
      return;
    }

    try {
      await installEvent.prompt();
      const choice = await installEvent.userChoice;
      if (choice.outcome === 'accepted') setInstalled(true);
    } finally {
      setInstallEvent(null);
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={install}
        disabled={installed}
        aria-label={installed ? 'Lock In is installed' : 'Install Lock In app'}
        className={compact
          ? 'inline-flex h-9 items-center gap-2 rounded-xl border border-violet-300/20 bg-violet-300/[.07] px-3 text-xs font-semibold text-violet-100 transition hover:bg-violet-300/[.13] disabled:cursor-default disabled:opacity-55'
          : 'inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/[.07] px-4 py-2.5 text-xs font-bold text-violet-100 transition hover:bg-violet-300/[.13] disabled:cursor-default disabled:opacity-55'}
      >
        {compact ? <Smartphone size={14} /> : <Download size={14} />}
        {installed ? 'Installed' : 'Install app'}
      </button>

      {showHelp && !installed && (
        <div role="dialog" aria-label="Install Lock In" className="absolute right-0 top-12 z-50 w-[min(310px,calc(100vw-2rem))] rounded-2xl border border-white/10 bg-[#111522] p-4 shadow-2xl">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-white">Get Lock In on your device</p>
              <p className="mt-1 text-xs leading-5 text-white/50">
                {isIOS
                  ? 'In Safari, tap Share, then choose “Add to Home Screen”.'
                  : 'Open your browser menu and choose “Install app” or “Add to Home Screen”.'}
              </p>
            </div>
            <button type="button" onClick={() => setShowHelp(false)} aria-label="Close install help" className="rounded-lg p-1 text-white/45 hover:bg-white/10 hover:text-white">
              <X size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
