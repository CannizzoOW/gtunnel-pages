const toast = document.getElementById('toast');
const showToast = message => {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
};

document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    const source = document.getElementById(button.dataset.copy);
    const value = source.textContent.replace(/\s+/g, ' ').trim();
    try { await navigator.clipboard.writeText(value); showToast(`${value} er kopiert`); }
    catch { showToast('Kunne ikke kopiere automatisk'); }
  });
});

let remaining = 2 * 3600 + 47 * 60 + 18;
const countdown = document.getElementById('countdown');
setInterval(() => {
  if (remaining > 0) remaining--;
  const h = String(Math.floor(remaining / 3600)).padStart(2, '0');
  const m = String(Math.floor((remaining % 3600) / 60)).padStart(2, '0');
  const s = String(remaining % 60).padStart(2, '0');
  countdown.textContent = `${h}:${m}:${s}`;
}, 1000);

const stopButton = document.getElementById('stopButton');
stopButton.addEventListener('click', () => {
  const stopped = document.body.classList.toggle('stopped');
  stopButton.textContent = stopped ? 'Start tunnel' : 'Stopp tunnel';
  document.querySelector('.live-pill').lastChild.textContent = stopped ? ' Tunnel stoppet' : ' Tunnel aktiv';
  document.querySelector('.status-line span').lastChild.textContent = stopped ? 'Frakoblet' : 'Tilkoblet';
  document.querySelector('.status-line b').textContent = stopped ? 'Stoppet' : 'Stabil';
  showToast(stopped ? 'Tunnelen er stoppet' : 'Tunnelen er startet');
});

document.getElementById('themeButton').addEventListener('click', () => {
  document.documentElement.style.setProperty('--green', getComputedStyle(document.documentElement).getPropertyValue('--green').trim() === '#62f59a' ? '#6ee7ff' : '#62f59a');
});
