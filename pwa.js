'use strict';

(() => {
  const release = document.querySelector('meta[name="tcmf-release"]').content;
  const connection = $('connection-status');
  const panel = $('update-panel');
  const status = $('update-status');
  const button = $('apply-update');
  const workers = navigator.serviceWorker;
  let registration;
  let currentRelease;
  let requestedController;
  let activating = false;
  let updateFailure = '';
  let lastCheck = 0;
  let checking = false;

  function showConnection() {
    const offline = !navigator.onLine;
    connection.hidden = false;
    connection.toggleAttribute('data-offline', offline);
    connection.textContent = offline ? 'オフライン' : 'オンライン';
  }

  function showUpdate(message) {
    const available = Boolean(registration?.waiting || (currentRelease && release !== currentRelease));
    const text = message || (activating ? '更新しています…' : available ? 'アプリの更新が利用できます。' : updateFailure);
    panel.hidden = !text;
    status.textContent = text;
    button.hidden = !available;
    button.disabled = activating;
  }

  function workerRelease(worker) {
    return new Promise(resolve => {
      if (!worker) {
        resolve(null);
        return;
      }
      const channel = new MessageChannel();
      const finish = version => {
        clearTimeout(timer);
        channel.port1.close();
        resolve(typeof version === 'string' ? version : null);
      };
      const timer = setTimeout(() => finish(null), 2500);
      channel.port1.onmessage = event => finish(event.data);
      try {
        worker.postMessage('TCMF_RELEASE', [channel.port2]);
      } catch {
        finish(null);
      }
    });
  }

  async function syncController() {
    const worker = workers.controller;
    const reported = await workerRelease(worker);
    if (worker !== workers.controller) return;
    currentRelease = reported;
    if (activating && worker && worker !== requestedController) {
      activating = false;
      if (!hasOpenEdit()) {
        location.reload();
        return;
      }
      showUpdate('編集画面を閉じてから更新できます。');
      return;
    }
    showUpdate();
  }

  async function checkForUpdate(force = false) {
    if (!registration || checking || !navigator.onLine || (!force && Date.now() - lastCheck < 60000)) return;
    lastCheck = Date.now();
    checking = true;
    try {
      await registration.update();
    } catch {
      // Offline or transient server failures leave the current release in control.
    } finally {
      checking = false;
      showUpdate();
    }
  }

  button.onclick = () => {
    if (hasOpenEdit()) {
      showUpdate('編集画面を閉じてから更新できます。');
      return;
    }
    const waiting = registration?.waiting;
    if (!waiting) {
      if (currentRelease && release !== currentRelease) location.reload();
      return;
    }
    activating = true;
    requestedController = workers.controller;
    updateFailure = '';
    showUpdate();
    try {
      waiting.postMessage('TCMF_ACTIVATE');
    } catch {
      activating = false;
      syncController();
      return;
    }
    setTimeout(() => {
      if (!activating) return;
      activating = false;
      showUpdate('更新を完了できませんでした。現在の版を使用中です。');
    }, 15000);
  };

  showConnection();
  window.addEventListener('offline', showConnection);
  window.addEventListener('online', () => {
    showConnection();
    checkForUpdate(true);
  });
  if (!workers) return;
  workers.addEventListener('controllerchange', syncController);
  window.addEventListener('focus', () => checkForUpdate());
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) checkForUpdate();
  });

  async function registerWorker() {
    try {
      registration = await workers.register('./sw.js', {scope: './', updateViaCache: 'none'});
    } catch {
      registration = await workers.getRegistration('./').catch(() => null);
      if (!registration) {
        updateFailure = 'オフラインの準備を完了できませんでした。';
        showUpdate();
        return;
      }
    }
    const watch = candidate => {
      if (!candidate) return;
      const hadActive = Boolean(registration.active || workers.controller);
      candidate.addEventListener('statechange', () => {
        if (candidate.state === 'installed') updateFailure = '';
        if (candidate.state === 'redundant' && !registration.waiting) {
          updateFailure = hadActive
            ? '更新を準備できませんでした。現在の版を使用中です。'
            : 'オフラインの準備を完了できませんでした。';
        }
        showUpdate();
      });
    };
    watch(registration.installing);
    registration.addEventListener('updatefound', () => watch(registration.installing));
    syncController();
    setInterval(() => {
      if (!document.hidden) checkForUpdate();
    }, 15 * 60 * 1000);
  }
  registerWorker();
})();
