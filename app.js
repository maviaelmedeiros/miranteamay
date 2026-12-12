/* === CLOUDFLARE KV AUTO-SYNC === */
(function initCloudSync() {
  const SYNC_URL = '/api/sync';
  const LS_KEY = 'mirante_amay_db_v1';
  const TS_KEY = 'mirante_amay_sync_ts';
  let lastSyncedTs = Number(localStorage.getItem(TS_KEY) || 0);
  let isApplyingRemote = false;
  let pushTimer = null;

  function updateBadge(state, label) {
    let badge = document.getElementById('kv-sync-badge');
    if (!badge) {
      const target = document.querySelector('header .flex, nav .flex, .top-actions, header') || document.body;
      badge = document.createElement('span');
      badge.id = 'kv-sync-badge';
      badge.style.cssText = 'display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:600;margin-left:8px;cursor:pointer;';
      badge.title = 'Clique para forçar sincronização agora';
      badge.onclick = () => pullFromCloud(true);
      target.appendChild(badge);
    }
    const styles = {
      ok: 'background:#dcfce7;color:#166534;border:1px solid #86efac;',
      syncing: 'background:#fef9c3;color:#854d0e;border:1px solid #fde047;',
      err: 'background:#fee2e2;color:#991b1b;border:1px solid #fca5a5;'
    };
    badge.style.cssText += (styles[state] || styles.syncing);
    badge.textContent = label;
  }

  async function pushToCloud() {
    if (isApplyingRemote) return;
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return;
    updateBadge('syncing', '⏳ A sincronizar...');
    try {
      const updatedAt = Date.now();
      const res = await fetch(SYNC_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ updatedAt, db: JSON.parse(raw) })
      });
      const data = await res.json();
      if (data.ok) {
        lastSyncedTs = data.updatedAt || updatedAt;
        localStorage.setItem(TS_KEY, String(lastSyncedTs));
        updateBadge('ok', '☁️ Sincronizado');
      } else {
        updateBadge('err', '⚠️ Erro Sync');
      }
    } catch (e) {
      updateBadge('err', '⚠️ Offline');
    }
  }

  async function pullFromCloud(forceReload = false) {
    updateBadge('syncing', '⏳ A verificar nuvem...');
    try {
      const res = await fetch(SYNC_URL + '?t=' + Date.now());
      const data = await res.json();
      if (!data.ok) {
        updateBadge('err', '⚠️ Erro KV');
        return;
      }
      if (data.empty || !data.db) {
        if (localStorage.getItem(LS_KEY)) await pushToCloud();
        else updateBadge('ok', '☁️ Sincronizado');
        return;
      }
      if (data.updatedAt > lastSyncedTs || forceReload) {
        isApplyingRemote = true;
        localStorage.setItem(LS_KEY, JSON.stringify(data.db));
        localStorage.setItem(TS_KEY, String(data.updatedAt));
        lastSyncedTs = data.updatedAt;
        updateBadge('ok', '☁️ Sincronizado');
        location.reload();
        return;
      }
      updateBadge('ok', '☁️ Sincronizado');
    } catch (e) {
      updateBadge('err', '⚠️ Offline');
    }
  }

  const origSetItem = localStorage.setItem.bind(localStorage);
  localStorage.setItem = function(k, v) {
    origSetItem(k, v);
    if (k === LS_KEY && !isApplyingRemote) {
      clearTimeout(pushTimer);
      pushTimer = setTimeout(pushToCloud, 800);
    }
  };

  window.addEventListener('DOMContentLoaded', () => pullFromCloud(false));
})();
