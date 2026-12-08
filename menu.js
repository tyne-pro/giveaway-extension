const open = (url) => { chrome.tabs.create({ url }); window.close(); };
document.getElementById('giveaway').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const params = new URLSearchParams({ autostart: '1' });
  if (tab && tab.url && /instagram\.com/.test(tab.url)) params.set('sourceUrl', tab.url);
  open(chrome.runtime.getURL(`giveaway.html?${params}`));
});
document.getElementById('gbp').addEventListener('click', () => open('https://cp.tyne.pro/tools/gbp'));
document.getElementById('leads').addEventListener('click', () => open('https://cp.tyne.pro/tools/leads'));
document.getElementById('cabinet').addEventListener('click', () => open('https://cp.tyne.pro/user'));
// A newer version is already in the folder (unpacked install): offer to reload now.
chrome.runtime.sendMessage({ type: 'update-status' }, (s) => {
  if (chrome.runtime.lastError || !s || !s.disk || s.disk === s.running) return;
  const button = document.getElementById('update');
  document.getElementById('update-info').textContent = `${s.running} → ${s.disk}${s.busy ? ' · зараз іде збір, він перерветься' : ''}`;
  button.hidden = false;
  button.addEventListener('click', () => chrome.runtime.sendMessage({ type: 'update-now' }));
});
