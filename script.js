// 3D 기울기 효과
const card = document.getElementById('card');
const wrapper = card.closest('.card-wrapper');

wrapper.addEventListener('mousemove', (e) => {
  const rect = card.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = (e.clientX - cx) / (rect.width / 2);
  const dy = (e.clientY - cy) / (rect.height / 2);
  card.style.transform = `rotateY(${dx * 7}deg) rotateX(${-dy * 5}deg) scale(1.015)`;
  card.style.boxShadow = `
    ${-dx * 18}px ${dy * 14}px 48px rgba(100,130,200,0.18),
    0 2px 8px rgba(160,180,230,0.12),
    inset 0 1.5px 0 rgba(255,255,255,0.95),
    inset 0 -1px 0 rgba(200,210,240,0.3)
  `;
});

wrapper.addEventListener('mouseleave', () => {
  card.style.transform = '';
  card.style.boxShadow = '';
});

// 복사 기능
function copyText(text, item) {
  const btn = item.querySelector('.copy-btn');
  const icon = btn.querySelector('i');

  const done = () => {
    btn.classList.add('copied');
    icon.className = 'fa-solid fa-check';
    showToast(`"${text}" 복사됨!`);
    setTimeout(() => {
      btn.classList.remove('copied');
      icon.className = 'fa-regular fa-copy';
    }, 2000);
  };

  navigator.clipboard?.writeText(text).then(done).catch(() => {
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    done();
  });
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
}
