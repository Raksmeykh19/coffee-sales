// Real-time clock updater
setInterval(() => {
  const el = document.getElementById('realtime-clock');
  if (el) el.textContent = new Date().toLocaleTimeString();
}, 1000);
