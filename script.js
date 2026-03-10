// 복사 기능
function copyText(text, item) {
  const btn = item.querySelector('.copy-btn');
  const icon = btn.querySelector('i');

  const done = () => {
    btn.classList.add('copied');
    icon.className = 'fa-solid fa-check';
    showToast(`복사됨!`);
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
  setTimeout(() => toast.classList.remove('show'), 2000);
}
