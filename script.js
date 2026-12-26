(() => {
 const boxes = Array.from(document.querySelectorAll('[data-step]')); if (!boxes.length) return;
 const storageKey = 'sd-creator-blueprint-v1';
 const progress = document.getElementById('progress');
 const progressText = document.getElementById('progress-text');
 const draw = () => { const done = boxes.filter(b => b.checked).length; progress.max = boxes.length; progress.value = done; progressText.textContent = done + ' of ' + boxes.length + ' steps completed'; };
 const save = () => { try { localStorage.setItem(storageKey, JSON.stringify(boxes.filter(b => b.checked).map(b => b.dataset.step))); } catch {} draw(); };
 try { const saved = JSON.parse(localStorage.getItem(storageKey) || '[]'); if (Array.isArray(saved)) boxes.forEach(b => { b.checked = saved.includes(b.dataset.step); }); } catch {}
 boxes.forEach(b => b.addEventListener('change', save));
 document.getElementById('print').addEventListener('click', () => window.print());
 document.getElementById('reset').addEventListener('click', () => { if (window.confirm('Reset your checklist progress?')) { boxes.forEach(b => { b.checked = false; }); save(); } });
 document.getElementById('progress-box').hidden = false; document.getElementById('actions').hidden = false; draw();
})();
