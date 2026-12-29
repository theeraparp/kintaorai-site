export const svg = (s) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24">' +
  {
    sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
    moon: '<path d="M21 13.2A9 9 0 1 1 10.8 3 7.2 7.2 0 0 0 21 13.2Z"/>',
    go: '<path d="M6 4c0-1 1-1.7 2-1.1l13 8c.8.5.8 1.7 0 2.2L8 21c-1 .6-2-.1-2-1.1Z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M8 5v14M16 5v14" stroke-width="4.5"/>',
    left: '<path d="m15 5-7 7 7 7"/>',
    right: '<path d="m8 5 7 7-7 7"/>',
    plus: '<path d="M12 4v16M4 12h16"/>',
    more: '<path d="M3 12h17m-7-7 7 7-7 7"/>',
    zoom: '<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',
    back: '<path d="M21 12H4m7-7-7 7 7 7"/>',
  }[s] +
  '</svg>';

export const escapeText = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
export function media(t, lang, picture, caption) {
  const info = (k) => escapeText(caption(k));
  const pic = picture;
  const shotButton = (k) =>
    ' type="button" data-do="shot" data-key="' +
    k +
    '" aria-label="' +
    t('ขยายภาพ', 'Enlarge') +
    ' · ' +
    info(k) +
    '"';
  const phone = (key, fast = false) =>
    '<button class="kn-device"' +
    shotButton(key) +
    '><span class="kn-key"></span><span class="kn-rim"><span class="kn-frame">' +
    pic(key, fast) +
    '</span></span></button>';
  // Label crops are measured fractions of the original Android frame.
  const cropSpecs = {
    lookup: [0.22, 0.389],
    read: [0.539, 0.167],
    pack: [0.306, 0.185, 0.278, 0.187],
    history: [0.241, 0.338],
    transfer: [0.617, 0.173],
    insights: [0.255, 0.263],
  };
  function crop(k) {
    const f = cropSpecs[k],
      p = f.length > 2 && lang === 'th' ? 2 : 0;
    const factor = ['insights', 'lookup'].includes(k) ? 1688 / 780 : 1828 / 780;
    const w = 0.916,
      h = f[p + 1] * factor;
    return (
      '<button class="kn-magnify"' +
      shotButton(k) +
      ' style="aspect-ratio:' +
      w +
      '/' +
      h +
      ';--lens-width:' +
      100 / w +
      '%;--lens-y:' +
      (-100 * f[p]) / f[p + 1] +
      '%;--lens-x:' +
      -4.2 / w +
      '%">' +
      pic(k) +
      '</button>'
    );
  }
  return { shotButton, phone, crop };
}
