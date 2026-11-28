const list = document.querySelector('#servers');
const more = document.querySelector('#moreBtn');
const updated = document.querySelector('#updated');
let cursor = null;
let loading = false;

function safe(text) {
  return String(text ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

async function loadServers(reset = false) {
  if (loading) return;
  loading = true;

  if (reset) {
    cursor = null;
    list.innerHTML = '<div class="loading"><span class="spinner"></span> Requesting public servers…</div>';
  } else {
    list.insertAdjacentHTML('beforeend', '<div class="loading" id="moreLoading"><span class="spinner"></span> Loading…</div>');
  }

  try {
    const query = new URLSearchParams({ limit: '25' });
    if (cursor) query.set('cursor', cursor);

    const response = await fetch(`/api/servers?${query}`);
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Server list unavailable.');

    document.querySelector('#moreLoading')?.remove();
    const rows = result.data || [];
    if (reset) list.innerHTML = '';

    if (!rows.length && reset) {
      list.innerHTML = '<div class="empty">No public servers returned just now. Refresh to try again.</div>';
    }

    for (const s of rows) {
      const row = document.createElement('div');
      row.className = 'server-row';
      const id = safe(s.id);
      const shortId = id.slice(0, 8) + '…' + id.slice(-5);
      const players = `${Number(s.playing) || 0} / ${Number(s.maxPlayers) || '?'}`;
      const ping = Number.isFinite(Number(s.ping)) ? `${Math.round(Number(s.ping))} ms` : '—';

      row.innerHTML = `<span class="server-id"><i></i> ${shortId}</span><span class="players">${players} players</span><span>${ping}</span><a class="join" target="_blank" rel="noopener" href="https://www.roblox.com/games/2753915549/Blox-Fruits">Open Roblox ↗</a>`;
      list.append(row);
    }

    cursor = result.nextPageCursor || null;
    more.hidden = !cursor;
    updated.textContent = `UPDATED ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  } catch (error) {
    document.querySelector('#moreLoading')?.remove();
    if (reset) list.innerHTML = `<div class="empty">${safe(error.message)}</div>`;
    else list.insertAdjacentHTML('beforeend', `<div class="empty">${safe(error.message)}</div>`);
    more.hidden = true;
  } finally {
    loading = false;
  }
}

document.querySelector('#refreshBtn').addEventListener('click', () => loadServers(true));
more.addEventListener('click', () => loadServers(false));

document.querySelector('#reportBtn').addEventListener('click', () => {
  document.querySelector('#reportMessage').textContent =
    'Reports need a trusted community feed. This button is a placeholder for your Discord link.';
});

loadServers(true);
