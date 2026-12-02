// Cette page distincte reste accessible lorsque l’ancien accueil est en cache.
(async () => {
  'use strict';
  const status = document.getElementById('update-status');
  const button = document.getElementById('apply-update');
  try {
    if (!window.isSecureContext || !navigator.serviceWorker) throw new Error('unsupported');
    const registration = await navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' });
    await registration.update();
    const installing = registration.installing;
    if (installing && !['installed', 'activated', 'redundant'].includes(installing.state)) {
      await new Promise((resolve, reject) => {
        installing.addEventListener('statechange', () => {
          if (['installed', 'activated'].includes(installing.state)) resolve();
          else if (installing.state === 'redundant') reject(new Error('installation failed'));
        });
      });
    }
    await navigator.serviceWorker.ready;
    status.textContent = registration.waiting
      ? 'La mise à jour est prête. Appliquez-la quand vous êtes prêt à recommencer une partie.'
      : 'La version disponible est active. Vous pouvez ouvrir le jeu.';
    button.disabled = false;
    button.addEventListener('click', () => {
      button.disabled = true;
      const waiting = registration.waiting;
      if (!waiting) { window.location.replace('./'); return; }
      status.textContent = 'Application de la mise à jour…';
      navigator.serviceWorker.addEventListener('controllerchange', () => window.location.replace('./'), { once: true });
      waiting.postMessage({ type: 'ACTIVATE_UPDATE' });
    }, { once: true });
  } catch {
    status.textContent = 'La mise à jour n’a pas pu être préparée. Vérifiez votre connexion et rouvrez cette page pour réessayer.';
  }
})();
