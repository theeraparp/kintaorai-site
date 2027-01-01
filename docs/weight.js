// These examples use fixed sample screens. No visitor measurements are collected.
function connectWeightStory(root, onSelect) {
  const controls = root.querySelector('.wp-switch');
  const buttons = [...controls.querySelectorAll('button')];
  const pictures = root.querySelectorAll('picture');
  const paragraphs = root.querySelectorAll('.wp-copy p');
  function select(index) {
    if (!buttons[index]) return;
    root.dataset.index = index;
    buttons.forEach((button,i) => {
      button.setAttribute('aria-pressed', String(i === index));
      paragraphs[i].setAttribute('aria-hidden', String(i !== index));
      pictures[i].hidden = i !== index;
    });
  }
  controls.hidden = false;
  const device = root.querySelector('.wp-device');
  const viewer = root.querySelector('.wp-view');
  if (viewer.showModal) {
    device.disabled = false;
    device.addEventListener('click', () => {
      const selected = pictures[Number(root.dataset.index)].querySelector('img');
      const image = selected.cloneNode();
      image.loading = 'eager';
      image.src = selected.currentSrc || selected.src;
      viewer.append(image);
      viewer.showModal();
    });
    viewer.addEventListener('click', () => viewer.close());
    viewer.addEventListener('close', () => viewer.querySelector('img')?.remove());
  }
  buttons.forEach((button,i) => button.addEventListener('click', () => {
    select(i);
    onSelect?.(i);
  }));
  return select;
}

for (const root of document.querySelectorAll('.wp-stage')) {
  const key = 'kintaorai-site:' + root.id;
  const select = connectWeightStory(root, i => {
    try { sessionStorage.setItem(key, String(i)); } catch {}
  });
  try {
    const saved = sessionStorage.getItem(key);
    if (saved !== null) select(Number(saved));
  } catch {}
}
