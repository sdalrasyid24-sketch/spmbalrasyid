import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import { PWA_UPDATE_READY_EVENT } from './components/PWAUpdateNotifier.tsx';
import './index.css';

declare global {
  interface Window {
    __spmbHasUnsavedForm?: boolean;
  }
}

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  let isReloadingForUpdate = false;
  let lastUpdateCheck = 0;

  const triggerReloadOrPrompt = () => {
    if (isReloadingForUpdate) return;
    // Never interrupt an admin who is actively filling out a form
    if (window.__spmbHasUnsavedForm) {
      window.dispatchEvent(new CustomEvent(PWA_UPDATE_READY_EVENT));
      return;
    }
    isReloadingForUpdate = true;
    window.location.reload();
  };

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController) {
      triggerReloadOrPrompt();
    }
  });

  registerSW({
    immediate: true,
    onRegisteredSW(_swUrl, registration) {
      if (!registration) return;

      const checkForUpdate = () => {
        const now = Date.now();
        if (now - lastUpdateCheck < 30 * 1000) return;
        lastUpdateCheck = now;
        if (navigator.onLine) {
          registration.update().catch(() => {
            // Silently ignore transient network failures during background update check
          });
        }
      };

      // Check shortly after launch, periodically every 10 minutes, and when returning to the app
      window.setTimeout(checkForUpdate, 5000);
      window.setInterval(checkForUpdate, 10 * 60 * 1000);
      window.addEventListener('online', checkForUpdate);
      window.addEventListener('focus', checkForUpdate);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          checkForUpdate();
        }
      });
    },
  });
}

createRoot(document.getElementById('root')!).render(<App />);
