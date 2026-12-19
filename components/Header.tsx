import React, { useState, useEffect } from 'react';
import {
  Sun,
  Moon,
  Car,
  Database,
  RefreshCw,
  Download,
} from 'lucide-react';
import { ThemeMode, UserProfile } from '@/lib/types';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenProfile: () => void;
  onOpenDatabaseTables?: () => void;
  profile: UserProfile;
  totalBudgets: number;
  isSyncing?: boolean;
  onManualSync?: () => void;
}

export function Header({
  theme,
  onToggleTheme,
  onOpenProfile,
  onOpenDatabaseTables,
  profile,
  totalBudgets,
  isSyncing = false,
  onManualSync,
}: HeaderProps) {
  const isLight = theme !== 'dark-spring';
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isStandalone, setIsStandalone] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true
    );
  });
  const [showIOSModal, setShowIOSModal] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleBeforeInstallPrompt = (e: Event) => {
        e.preventDefault();
        setDeferredPrompt(e);
      };

      window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      return () => {
        window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      };
    }
  }, []);

  const handleInstallClick = async () => {
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (isIOS) {
      setShowIOSModal(true);
      return;
    }

    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
      }
    } else {
      alert(
        'Para instalar o app, abra o menu do seu navegador (três pontos no canto superior direito) e selecione "Instalar aplicativo" ou "Adicionar à tela inicial".'
      );
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b backdrop-blur-md transition-colors ${
        isLight
          ? 'bg-zinc-100/95 border-zinc-300 text-zinc-950 shadow-xs'
          : 'bg-black/90 border-zinc-800 text-zinc-100 shadow-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Brand & Logo: JL Automotive - Clickable to open Profile */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenProfile}
            className="flex items-center gap-3 text-left group cursor-pointer focus:outline-hidden"
            title="Abrir Perfil do Usuário e Configurações"
          >
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center font-black text-lg shadow-sm border transition-all group-hover:scale-105 overflow-hidden ${
                isLight
                  ? 'bg-[#00FF7F] text-black border-emerald-400 font-black shadow-emerald-500/20'
                  : 'bg-gradient-to-br from-emerald-500 to-emerald-700 text-black border-emerald-400/50 shadow-emerald-500/20'
              }`}
            >
              {profile.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={profile.avatarUrl}
                  alt={profile.name || 'Perfil'}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center leading-none">
                  <span className="text-xs font-black tracking-tighter">JL</span>
                  <Car className="w-3.5 h-3.5" />
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg md:text-xl font-black tracking-tight leading-none text-black dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  JL Automotive
                </h1>
                <span
                  className={`hidden sm:inline-block text-[10px] uppercase font-black tracking-wider px-2.5 py-0.5 rounded-full ${
                    isLight
                      ? 'bg-emerald-100 text-emerald-950 border border-emerald-300'
                      : 'bg-emerald-950 text-emerald-300 border border-emerald-800/40'
                  }`}
                >
                  Perfil
                </span>
              </div>
              <p className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400 mt-0.5">
                {profile.name ? `Olá, ${profile.name.split(' ')[0]} • Toque para Perfil` : 'Oficina • Toque para Perfil'}
              </p>
            </div>
          </button>
        </div>

        {/* Right side controls: Install PWA, Theme Switcher, Live Sync, Database Tables */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Install App button (hidden if already in standalone mode) */}
          {!isStandalone && (
            <button
              type="button"
              onClick={handleInstallClick}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black border transition-all cursor-pointer shadow-xs animate-bounce ${
                isLight
                  ? 'bg-emerald-200 border-emerald-500 text-black hover:bg-emerald-300'
                  : 'bg-emerald-500 border-emerald-400 text-black hover:bg-emerald-400'
              }`}
              title="Instalar aplicativo JL Automotive no celular ou computador"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="font-black">Instalar App</span>
            </button>
          )}

          {/* Theme switcher */}
          <button
            type="button"
            onClick={onToggleTheme}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-black border transition-all shadow-xs cursor-pointer ${
              isLight
                ? 'bg-emerald-100/90 border-emerald-400 text-black hover:bg-emerald-200'
                : 'bg-zinc-900 border-zinc-700 text-emerald-400 hover:bg-zinc-800 hover:border-emerald-500/60'
            }`}
            title={
              isLight
                ? 'Ativar Modo Escuro'
                : 'Ativar Modo Claro'
            }
          >
            {isLight ? (
              <>
                <Sun className="w-4 h-4 text-emerald-800" />
                <span className="hidden md:inline text-black font-black">Claro</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-emerald-400" />
                <span className="hidden md:inline">Escuro</span>
              </>
            )}
          </button>

          {/* Live Sync Status & Manual Refresh Button */}
          {onManualSync && (
            <button
              type="button"
              onClick={onManualSync}
              className={`flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-xl text-xs font-black border transition-all cursor-pointer shadow-xs ${
                isSyncing
                  ? 'bg-emerald-500/20 border-emerald-500 text-emerald-500 animate-pulse'
                  : isLight
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                  : 'bg-zinc-900 border-zinc-700 text-emerald-400 hover:border-emerald-500/50'
              }`}
              title={isSyncing ? 'Sincronizando em tempo real...' : 'Sincronizado. Toque para atualizar.'}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-emerald-500' : 'text-emerald-600 dark:text-emerald-400'}`} />
              <span className="hidden xs:inline text-[11px] font-black">
                {isSyncing ? 'Sincronizando...' : 'Ao Vivo'}
              </span>
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 shadow-xs shadow-emerald-400 animate-ping" />
            </button>
          )}

          {/* Database & Tables button */}
          {onOpenDatabaseTables && (
            <button
              type="button"
              onClick={onOpenDatabaseTables}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-black border transition-all cursor-pointer shadow-xs ${
                isLight
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950 hover:bg-emerald-100'
                  : 'bg-emerald-950/40 border-emerald-700/60 text-emerald-300 hover:bg-emerald-950/70'
              }`}
              title="Abrir Banco de Dados e Tabelas"
            >
              <Database className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 animate-pulse" />
              <span className="hidden sm:inline">Banco & Tabelas</span>
            </button>
          )}
        </div>
      </div>

      {/* iOS Safari Install Instructions Modal */}
      {showIOSModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4">
          <div className="bg-zinc-900 border border-emerald-500/50 rounded-3xl p-6 max-w-sm w-full text-zinc-100 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setShowIOSModal(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white"
            >
              ✕
            </button>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-black flex items-center justify-center font-black text-xl">
                JL
              </div>
              <div>
                <h3 className="font-black text-base text-white">Instalar JL Automotive</h3>
                <p className="text-xs text-zinc-400">No iPhone ou iPad (Safari)</p>
              </div>
            </div>
            <ol className="text-xs space-y-3 text-zinc-300 list-decimal pl-4 mb-5">
              <li>
                Toque no botão de Compartilhar <span className="inline-block px-1.5 py-0.5 bg-zinc-800 rounded font-bold">📤</span> na barra inferior do Safari.
              </li>
              <li>
                Role para baixo e selecione <span className="text-emerald-400 font-bold">&quot;Adicionar à Tela de Início&quot;</span>.
              </li>
              <li>
                Confirme tocando em <span className="text-emerald-400 font-bold">&quot;Adicionar&quot;</span> no canto superior direito.
              </li>
            </ol>
            <button
              type="button"
              onClick={() => setShowIOSModal(false)}
              className="w-full py-2.5 rounded-xl bg-[#00FF7F] text-black font-black text-xs hover:bg-[#00e676] transition-colors"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
