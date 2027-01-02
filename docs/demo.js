// Shared static and interactive homepage. Keep rendering independent of browser APIs.
import { foods } from './foods.js?v=2';

// The last item is a fictional carton for the label demo, outside search results.
const last = foods.length;
const items = [
  ...foods,
  ['kinsoy', 'นมถั่วเหลือง KinSoy', 'KinSoy soy milk', 20, 'carton', 250, 140, 8, 18, 4, ''],
];
// The breakfast stays fixed while visitors build their lunch. Both use catalog portions.
const breakfast = ['ktr-th-dd5675e832', 'banana-raw'].map((key) => [foods.findIndex((f) => f[0] === key), 1]);
const spriteKeys = new Set(foods.slice(6).map((food) => food[0]));
export function createDemo(lang, base) {
  const s = {
    lang,
    shot: 0,
    order: [
      [0, 1],
      [1, 1],
    ],
    q: null,
    limit: 5,
    prices: {},
    measured: {},
    draftPrice: null,
    choice: 0,
    qty: 1,
    byGram: false,
    scan: 0,
    share: 0,
  };
  const t = (th, en) => (lang === 'th' ? th : en);
  const fmt = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 2 });
  const rounded = (n) => Math.round(n * 100) / 100;
  const esc = (s) =>
    String(s)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  const foodName = (id) => items[id][t(1, 2)];
  const pic = (id, c = '') => img(items[id][0], c);

  // The still is the final frame. It also reserves space before the player is available.
  function mascot(clip, classes) {
    return `<ktr-mascot class="${classes}" data-clip="${clip}" aria-hidden="true"><img alt="" draggable="false" src="${base}assets/motion/${clip}.svg"></ktr-mascot>`;
  }

  function img(key, c = '', alt = '') {
    // A single sprite covers every additional food, regardless of the visitor's search.
    if (spriteKeys.has(key))
      return (
        '<svg class="food-pixel ' +
        c +
        '" aria-hidden="true"><use href="' +
        base +
        'assets/food-samples.svg?v=2#' +
        key +
        '"></use></svg>'
      );
    return (
      '<img alt="' + alt + '" draggable="false" class="' + c + '" src="' + base + 'assets/' + key + '.svg">'
    );
  }
  function widget(name, alt) {
    const src = base + 'assets/' + name + '-' + lang + '-';
    return (
      '<picture data-widget="' +
      src +
      '"><source media="(prefers-color-scheme: dark)" srcset="' +
      src +
      'dark.png"><img alt="' +
      alt +
      '" class="native-preview" loading="lazy" width="704" height="370" src="' +
      src +
      'day.png"></picture>'
    );
  }
  const targets = {
    lunch: '#kw-lunch',
    lookup: '#kw-lookup',
    measure: '#kw-measure',
    recaps: '#kw-recaps',
    features: 'features/',
    recapGuide: 'features/#recaps',
    badgeGuide: 'features/#progress',
    faq: 'faq/',
    privacy: 'privacy/',
  };
  const link = (key, c, content) => '<a class="' + c + '" href="' + targets[key] + '">' + content + '</a>';
  const pressed = (on) => 'aria-pressed="' + on + '"';
  const btn = (key, c, content, extra = '') =>
    '<button type="button" class="' + c + '" data-do="' + key + '" ' + extra + '>' + content + '</button>';
  const glyph = (key, c, ic, label, attrs = '') =>
    btn(key, c, icon(ic), 'aria-label="' + label + '" ' + attrs);
  const units = {
    plate: ['จาน', 'plate'],
    egg: ['ฟอง', 'egg'],
    bowl: ['ชาม', 'bowl'],
    glass: ['แก้ว', 'glass', 'glasses'],
    banana: ['ลูก', 'banana'],
    skewer: ['ไม้', 'skewer'],
    pack: ['ซอง', 'pack'],
    carton: ['กล่อง', 'carton'],
  };
  const unit = (id, q = 1) => {
    const u = units[items[id][4]];
    return t(u[0], q <= 1 ? u[1] : u[2] || u[1] + 's');
  };
  const weightUnit = (id) => (['glass', 'carton'].includes(items[id][4]) ? t('มล.', 'ml') : t('ก.', 'g'));
  const countText = (n) => (n > 0 && n < 0.01 ? n.toFixed(3) : fmt(n));
  const num = (n, id) => countText(n) + ' ' + unit(id, n);
  const gram = (n, id) => fmt(Math.round(n * items[id][5])) + ' ' + weightUnit(id);
  const nf = (id, amount, k) => Math.round(items[id][k] * amount);
  const price = (id) => s.prices[id] ?? items[id][3];
  const cost = (id, q, fixed = false) => rounded((fixed ? items[id][3] : price(id)) * q);
  const volume = (id) => ['glass', 'carton'].includes(items[id][4]);
  const perHundred = (id) =>
    Math.round((100 * items[id][6]) / items[id][5]) +
    t(' kcal ต่อ 100 ', ' kcal per 100 ') +
    (volume(id) ? t('มล.', 'ml') : t('กรัม', 'g'));
  const compactMacros = (values) => values.map((v, j) => 'PCF'[j] + ' ' + v + ' ' + t('ก.', 'g')).join(' · ');
  const qtyOf = (id) => s.order.find((row) => row[0] === id)?.[1] || 0;
  const energy = (id) => nf(id, 1, 6);
  function mealTotals(rows) {
    const sum = rounded(rows.reduce((a, [id, q]) => a + cost(id, q), 0));
    const [kcal, ...values] = [6, 7, 8, 9].map((k) => rows.reduce((a, [id, q]) => a + nf(id, q, k), 0));
    return { sum, kcal, values };
  }
  const morning = mealTotals(breakfast);
  function totals() {
    const lunch = mealTotals(s.order);
    return {
      sum: lunch.sum,
      kcal: lunch.kcal,
      calories: morning.kcal + lunch.kcal,
      spent: rounded(morning.sum + lunch.sum),
      values: morning.values.map((v, i) => v + lunch.values[i]),
    };
  }
  const labels = () => [t('โปรตีน', 'Protein'), t('คาร์บ', 'Carbs'), t('ไขมัน', 'Fat')];
  const figures = (nums) =>
    '<div class="nutri">' +
    nums.map((v, j) => '<div>' + labels()[j] + '<b>' + v + ' ' + t('ก.', 'g') + '</b></div>').join('') +
    '</div>';
  const money = (n) => fmt(n) + ' THB';
  const brand = () => t('กินเท่าไหร่', 'KinTaoRai');
  const bowl = {
    bowl: 'M346.933 349.518C335.708 362.018 329.155 368.146 315.808 378.252C306.437 384.205 300.411 388.374 290.04 393.326C273.216 400.942 259.006 405.324 240.526 407.791C230.486 408.608 224.697 408.883 214.522 408.717C200.82 408.173 180.195 404.765 167.509 399.297C165.269 398.187 160.797 396.584 158.118 395.353C150.032 391.714 142.369 387.199 135.264 381.894C106 360 88 328 77.088 294.011C74.001 285.661 62.938 255.037 66.047 247.768C67.9 243.9 71.7 243.8 77.471 243.156L148.32 234.251L288.808 217.209L376.526 206.483C385.3 205.5 389.2 210.6 390.222 216.24C396.068 239.392 388.773 272.279 380.449 293.777C376.68 303.437 372.125 312.768 366.826 321.683C361.005 331.512 354.349 340.825 346.933 349.518Z',
    rice: 'M187.86 107.351C200.173 90.51 218.781 79.375 239.441 76.487C258.827 73.591 278.558 78.654 294.156 90.526C303.969 97.864 308.85 104.414 315.083 114.639C319.579 115.221 324.623 115.617 328.944 116.88C356.357 124.893 373.254 147.23 376.858 174.977C391.364 181.955 400.756 191.007 405.99 206.751Q418 222 399 232L72 271Q45 266 47.119 252.761L47.257 252.392C48.745 248.275 48.255 243.193 49.478 238.639C51.027 232.874 54.114 228.984 56.167 223.65C56.834 221.92 56.482 217.754 56.841 215.824C59.013 192.103 74.96 169.801 96.132 159.184C100.06 157.215 104.4 156.011 108.413 154.433C110.814 149.557 113.319 144.37 116.305 139.824C125.485 126.079 138.94 115.745 154.586 110.423C165.908 106.558 176.105 106.133 187.86 107.351Z',
    rim: 'M245.516 94.584C254.042 93.402 267.412 96.261 275.051 100.195C290.217 108.008 298.615 118.29 304.017 134.085C309.735 133.002 315.61 133.027 321.319 134.158C333.622 136.694 344.413 144.018 351.315 154.515C355.864 161.448 358.663 169.382 359.47 177.636C360.396 186.399 358.52 186.3 351.507 187.101C339.967 188.419 342.99 185.539 340.381 177.007C339.544 174.289 338.405 171.673 336.985 169.208C328.569 154.682 312.995 148.633 297.42 152.81C295.151 153.345 290.903 153.994 289.876 151.158C287.835 145.52 286.714 140.52 283.585 135.201C277.858 125.25 268.336 118.054 257.201 115.262C239.428 110.824 218.937 120.428 210.117 135.628C198.035 156.448 205.037 150.218 185.307 144.719C163.103 139.529 144.727 153.713 138.268 174.562C136.596 178.597 137.837 187.441 132.062 188.3C129.234 188.72 126.219 188.386 123.115 188.936C109.438 191.359 97.697 200.851 92.946 213.976C91.253 218.653 92.688 224.752 85.736 225.13C72.97 227.884 72.928 220.838 75.757 210.992C82.194 188.581 99.13 174.017 122.083 170.982C122.44 169.281 122.883 167.598 123.41 165.941C128.271 150.769 138.997 138.172 153.199 130.956C166.717 124.207 180.631 123.948 194.795 128.655C205.981 108.81 222.454 96.519 245.516 94.584Z',
    mouth:
      'M260.88 298.728C264.261 298.19 267.779 300.915 268.125 304.24C270.778 329.939 251.583 357.895 224.025 341.433C223.736 341.232 223.448 341.031 223.164 340.824C216.769 336.196 212.718 328.439 211.644 320.752C211.042 316.444 210.121 310.279 212.993 306.648C213.778 305.498 215.953 304.566 217.271 304.311C222.043 303.397 227.072 302.882 231.896 302.273C241.549 301.015 251.21 299.835 260.88 298.728Z',
    eyes: 'M187.469 259.588C197.538 258.638 201.656 266.298 202.19 274.967C202.853 285.739 208.188 299.701 193.805 303.991C180.112 305.441 178.879 293.917 177.994 283.943C177.091 273.757 174.39 263.043 187.469 259.588ZM279.292 248.971C293.426 247.624 294.322 258.738 295.254 268.999C296.142 278.78 298.763 289.955 286.046 293.256C273.379 294.825 271.264 283.685 270.642 274.265C269.956 263.933 266.273 253.327 279.292 248.971Z',
    left: 'M60.877 294.017C67.238 292.002 70.78 291.958 77.089 294.011C83.731 297.659 86.684 300.23 90.54 306.958C93.012 311.269 95.858 315.81 98.627 319.929C106.644 331.76 115.678 342.87 125.627 353.13C129.233 356.876 132.833 360.352 136.618 363.838C138.912 365.95 142.799 368.968 144.26 371.444C146.909 375.941 143.276 379.814 138.932 380.87C137.777 381.152 136.281 381.497 135.264 381.894C134.802 381.702 125.883 382.237 124.054 382.137C117.598 381.773 111.364 380.486 105.211 378.447C82.429 370.888 61.31 351.787 50.096 330.739C46.465 323.923 45.052 315.704 47.643 308.363C50.138 301.295 54.213 297.233 60.877 294.017Z',
    other:
      'M315.808 378.252C329.155 368.145 335.707 362.018 346.933 349.518C349.737 351.677 352.518 354.234 355.133 356.225C365.913 365.766 383.963 383.139 384.957 398.332C385.374 404.728 383.244 411.034 379.032 415.865C370.483 425.618 355.112 426.819 345.291 418.094C339.47 412.918 335.562 405.039 330.965 398.803C326.167 392.021 321.091 384.657 315.808 378.252Z',
    legs: 'M240.525 407.793C259.005 405.325 273.216 400.944 290.039 393.328L281.422 456.685C283.549 458.95 284.179 459.982 285.998 462.288C286.122 462.938 286.803 464.632 287.075 465.35C291.648 476.193 284.543 490.2 272.521 491.586C261.286 492.879 243.708 493.423 236.075 483.404C230.601 476.221 232.4 467.15 233.348 459.042C234.034 456.547 235.299 445.257 235.723 442.098C237.239 430.804 239.254 419.063 240.525 407.793ZM167.509 399.297C180.195 404.764 200.819 408.173 214.521 408.717C211.4 420.576 207.495 432.377 204.012 444.136C202.582 448.966 200.891 454.068 199.707 458.93C196.546 469.119 194.968 484.286 184.326 489.121C166.43 497.252 135.975 490.152 144.318 464.732C144.546 464.036 144.78 463.346 145.021 462.66C152.396 441.494 159.892 420.374 167.509 399.297Z',
    marks: [
      'M309.874 0.146C319.169 0.263 325.89 6.005 325.242 15.662C324.197 30.244 322.248 44.785 320.574 59.308C320.169 62.826 319.707 67.493 317.84 70.556C315.879 73.779 312.41 75.802 308.824 76.644C307.386 76.775 305.789 76.932 304.363 76.699C291.185 74.545 293.501 61.76 293.962 52.071L294.93 32.937C295.166 28.506 295.536 23.697 295.678 19.295C296.033 8.452 298.737 2.447 309.874 0.146ZM35.148 246.501C42.936 241.408 44.634 246.337 47.12 252.76C48.709 257.169 52.524 265.918 52.626 270.291C51.131 273.164 47.422 276.143 44.365 274.149C38.957 270.622 37.74 258.528 34.427 252.952C33.209 250.902 34.312 248.198 35.148 246.501Z',
      'M378.919 17.678C381.836 17.488 384.368 17.7 387.054 18.925C390.551 20.542 393.24 23.508 394.509 27.144C397.313 35.396 391.681 41.217 387.229 47.499L375.281 64.243L363.62 80.631C359.697 86.082 358.082 89.899 351.391 92.161C348.545 92.893 343.886 92.406 341.475 90.722C334.373 85.762 334.26 78.563 338.446 71.914C348.856 55.372 358.863 38.686 369.734 22.491C371.435 19.956 376.174 18.395 378.919 17.678ZM13.601 259.29C14.094 259.263 16.083 259.308 16.477 259.559C22.726 263.778 28.801 269.237 34.582 274.166C39.569 278.418 37.558 283.376 31.965 285.403C31.189 285.415 29.652 285.361 28.969 284.953C23.404 281.879 18.694 276.666 13.569 273.092C7.949 269.172 4.726 261.722 13.601 259.29Z',
      'M418.97 71.49C421.479 71.469 423.321 71.704 425.623 72.774C429.053 74.359 431.673 77.289 432.866 80.87C434.569 85.8 432.709 92.855 428.515 95.858C422.93 99.853 416.41 103.499 410.535 107.11C402.333 112.153 394.14 117.143 385.862 122.05C384.86 122.645 383.484 123.099 382.372 123.455C378.647 123.956 375.19 123.668 372.066 121.353C369.519 119.467 367.809 116.725 367.389 113.568C366.999 110.611 367.705 107.031 369.572 104.67C372.096 101.474 409.19 74.895 413.376 72.827C415.038 72.003 417.142 71.72 418.97 71.49ZM4.58 290.973C8.997 290.372 20.199 292.961 25.158 293.425C31.617 294.029 33.72 301.547 26.73 305.358C24.426 305.603 18.703 304.89 16.204 304.405C10.309 303.257 -1.506 304.399 0.74 294.985C1.252 292.84 2.864 291.911 4.58 290.973Z',
    ],
  };
  const logo =
    '<svg aria-hidden="true" viewBox="-39 0 512 512"><ellipse fill="#ffc7ba" cx="217" cy="472" rx="170" ry="32"/><path d="' +
    bowl.legs +
    bowl.other +
    bowl.left +
    '" fill="var(--leg)"/><path d="' +
    bowl.rice +
    '" fill="white"/><path d="' +
    bowl.rim +
    bowl.marks.join('') +
    '" fill="#de3525"/><path d="' +
    bowl.bowl +
    '" fill="#de3525" stroke="#fffcfa" stroke-width="5"/><path d="' +
    bowl.mouth +
    bowl.eyes +
    '" fill="white"/></svg>';
  const paths = {
    download: 'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
    home: 'M3 10l9-7 9 7v11h-7v-7h-4v7H3z',
    search: 'M16 10a6.8 6.8 0 1 1-13.6 0 6.8 6.8 0 0 1 13.6 0Zm-1.7 5.1L21 22',
    close: 'M5 5l14 14M19 5 5 19',
    pencil: 'M4 16 15.5 4.5a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L8 20H4zM13 7l4 4',
    ruler: 'M3 6h18v12H3ZM7 6v5m5-5v3m5-3v5',
    wallet: 'M20 9H6a3 3 0 0 1 0-6h12v6M3 6v12q0 3 3 3h14V9m0 4h-6v4h6',
    chart: 'M4 20V10m8 10V4m8 16v-8',
    award: 'M17 9a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM9 14l-1 8 4-3 4 3-1-8',
    up: 'M5 13l7-7 7 7M12 6v15',
    leaf: 'M5 19Q-1 5 21 3Q21 24 5 19ZM3 22 15 10',
    sun: 'M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',
    moon: 'M20.7 14a9 9 0 0 1-10.9-11 9.1 9.1 0 1 0 10.9 11Z',
    globe:
      'M21.7 12a9.7 9.7 0 1 1-19.4 0 9.7 9.7 0 1 1 19.4 0M2.3 12h19.4M12 2.3c6 5.5 6 13.9 0 19.4-6-5.5-6-13.9 0-19.4',
    right: 'M4 12h16m-7-7 7 7-7 7',
    left: 'M20 12H4m7-7-7 7 7 7',
    down: 'm6 9 6 6 6-6',
    next: 'm9 5 7 7-7 7',
    camera: 'M3 6.5h5L10 4h4l2 2.5h5v13H3z M15.5 13a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0',
    shield: 'M12 22s8-3 8-10V5l-8-3-8 3v7c0 7 8 10 8 10ZM8.5 12l2.2 2.2L16 9',
    check: 'm5 12 4.5 4.5L19 7',
    plus: 'M12 4v16M4 12h16',
    more: 'M4 5h16M4 12h16M4 19h16',
    device: 'M8 2h8q3 0 3 3v14q0 3-3 3H8q-3 0-3-3V5q0-3 3-3M11 18h2',
    reset: 'M3 3v6h6M3 9a9 9 0 1 1 .7 8',
    bell: 'M5 9a7 7 0 1 1 14 0c0 5 2 7 2 8H3c0-1 2-3 2-8M10 21h4',
    eye: 'M2 12Q12-3 22 12 12 27 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    file: 'M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9ZM13 2v7h7M8 13h8M8 17h6',
    mail: 'M3 4h18v16H3ZM3 6l9 7 9-7',
    time: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
    book: 'M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14',
    heart: 'M12 21 3.8 13C-2.5 6.4 6 .3 12 6.5c6-6.2 14.5-.1 8.2 6.5Z',
    scan: 'M3 7V3h4m10 0h4v4M3 17v4h4m10 0h4v-4M7 8v8m3-8v8m3-8v8m4-8v8',
    lunch: 'M3 3v5a4 4 0 0 0 8 0V3M7 3v18M20 3q-5 3-5 11h5M20 3v18',
    arrow: 'M4.5 12h15m-6.5-7 7 7-7 7',
    box: 'M3 4h18v5H3zm2 5v11h14V9m-9 4h4',
  };
  const icon = (k) =>
    '<svg aria-hidden="true" class="ic" viewBox="0 0 24 24"><path d="' + paths[k] + '"/></svg>';

  const sparkle =
    '<svg class="shine sh1" viewBox="0 0 40 44" aria-hidden="true"><path d="M17 0Q18 17 34 21 19 24 17 42 14 24 0 21 15 17 17 0ZM34 0Q35 6 40 7 35 8 34 14 33 8 28 7 33 6 34 0Z"/></svg>';
  const shines = sparkle + sparkle.replace('sh1', 'sh2');
  const android =
    '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 17.8a9 9 0 0 1 18 0H3Z" fill="currentColor"/><path d="m5 5 3 5m11-5-3 5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="8" cy="14" r="1" fill="var(--paper)"/><circle cx="16" cy="14" r="1" fill="var(--paper)"/></svg>';
  const earlyAccess = t('ทดลองใช้ฟรี · Android 10 ขึ้นไป', 'Free early access · Android 10+');
  const releases = 'https://github.com/theeraparp/kintaorai-site/releases/latest';
  const download =
    '<a class="primary apk" href="' +
    releases +
    '/download/KinTaoRai.apk">' +
    icon('download') +
    t('ดาวน์โหลดสำหรับ Android', 'Download for Android') +
    '</a>';
  const status =
    '<div class="status"><span>12:42</span><span class="lens"></span><svg width="17%" viewBox="0 0 46 13" aria-hidden="true"><path d="M0 11 10 1v10zM14 4q6-5 12 0l-6 7zM29 2h14v9H29ZM44 5h1v3h-1z" fill="currentColor"/></svg></div>';
  // Phone illustration, linked to the current lunch.
  function phone() {
    const day = totals(),
      { calories, spent, values } = day,
      gr = t('ก.', 'g'),
      order = s.order;
    const main =
      '<div class="appTop between"><span>' +
      logo +
      brand() +
      '</span><span>' +
      t('วันนี้', 'Today') +
      icon('down') +
      '</span></div>';
    function metric(label, used, max, unit) {
      const remaining = fmt(rounded(Math.abs(max - used)));
      const size = remaining.length > 7 ? 'longer-value' : remaining.length > 5 ? 'long-value' : '';
      const filled = Math.min(20, Math.ceil((20 * used) / max));
      return `<div class="metric"><span>${label}</span>
        <div class="metric-value"><b class="${size}">${remaining}</b> ${unit}</div>
        <div class="seg" style="--n:${filled * 5}%"></div>
        <small>${fmt(used)} / ${fmt(max)} ${unit}</small></div>`;
    }
    function summary() {
      const energyTitle = calories > 2200 ? t('เกินเป้า', 'Over goal') : t('แคลอรีที่เหลือ', 'Calories left');
      const budgetTitle = spent > 300 ? t('เกินงบ', 'Over budget') : t('งบคงเหลือ', 'Budget left');
      const macros = labels().map((label, i) => {
        const rate = (spent / values[i]).toFixed(2);
        return `<div><span>${label}</span><b>${fmt(values[i])} / ${[120, 270, 71][i]} ${gr}</b>
          <small>${rate} THB / ${gr}</small></div>`;
      });
      return `<div class="daily-balance">
        <div class="sum">${metric(energyTitle, calories, 2200, 'kcal')}${metric(budgetTitle, spent, 300, 'THB')}</div>
        <div class="macros">${macros.join('')}</div></div>`;
    }
    function foodRow([id, q], index, rows) {
      const nutrients = labels().map((label, i) => [t(label, 'PCF'[i]), nf(id, q, 7 + i), gr].join('&nbsp;'));
      return `<div class="meal-food">${pic(id)}
        <div><div class="food-amount"><span>${foodName(id)}</span><b>${fmt(nf(id, q, 6))} kcal · ${money(cost(id, q, rows === breakfast))}</b></div>
          <div class="food-detail"><span>${rows !== breakfast && s.measured[id] ? gram(q, id) : num(q, id)}</span><span>${nutrients.join(' · ')}</span></div>
        </div></div>`;
    }
    function meal(name, time, rows, { kcal, sum }) {
      const count = rows.length + t(' รายการ', rows.length === 1 ? ' food item' : ' food items');
      return `<div class="meal">
        <div class="between"><span><b>${name}</b> <small>${time}</small></span><div class="picture">${icon('camera')}</div></div>
        <div class="between meal-subtotal"><small>${count}</small><b>${fmt(kcal)} kcal · ${money(sum)}</b></div>
        ${rows.map(foodRow).join('')}</div>`;
    }
    const head = (title) =>
      '<div class="appTop screen-title"><span><i>' + icon('left') + '</i>' + title + '</span></div>';

    if (!s.shot)
      return (
        main +
        summary() +
        meal(t('มื้อเช้า', 'Breakfast'), '08:15', breakfast, morning) +
        (order.length ? meal(t('มื้อกลางวัน', 'Lunch'), '12:15', order, day) : '')
      );
    if (s.shot === 1) {
      const i = s.choice,
        q = s.qty;
      return (
        head(t('ปริมาณอาหาร', 'Food portion')) +
        `<div class="hero-dish row">${pic(i)}<div><b>${foodName(i)}</b><small>${perHundred(i)}</small></div></div>
        <div class="between unit-heading"><b>${t('เลือกหน่วย', 'Serving unit')}</b><span>${icon('pencil')}${editUnit(i)}</span></div>
        <div class="pBox">${unitCards(i, true)}</div>
        <div class="ruler"><div class="between"><span>${t('จำนวน', 'Quantity')} · ${portionLabels()[1]}</span><span class="step">${icon('pencil')} ${t('แก้ไข', 'Edit')}</span></div>
        <span class="rNum">${quantityText()}</span>
        <div class="dial" style="--q:${q * 50}%">${ticks()}</div>${trackLabels()}</div>
        <b>${priceLabel()}</b><div class="sample-field between">${fmt(fieldPrice())}<span>THB</span></div>
        <small>${t('(ไม่บังคับ)', '(optional)')}</small><div class="portion-total">${portionNumbers()}</div>`
      );
    }
    return (
      head(t('สรุปวันนี้', 'Daily recap')) +
      `<div class="hero-recap">${sticker(true)}</div><div class="hero-actions">${t('แชร์รูปภาพ', 'Share image')}</div>`
    );
  }
  const mealCount = () => (s.order.length ? t('2 มื้อ', '2 meals') : t('1 มื้อ', '1 meal'));
  const dayFood = () => {
    const ids = [...breakfast, ...s.order].map(([id]) => id);
    const visible = ids.slice(0, ids.length > 6 ? 5 : 6);
    return (
      visible.map((i) => pic(i)).join('') +
      (visible.length < ids.length ? '<b>+' + (ids.length - visible.length) + '</b>' : '')
    );
  };
  function balance() {
    const titles = [
      [t('กินไปเท่าไหร่', 'What you eat.'), t('จ่ายไปเท่าไหร่', 'What you spend.')],
      [t('จานเล็กหรือใหญ่', 'One plate.'), t('ก็จดได้พอดี', 'Or just half.')],
      [t('วันนี้กินอะไร', 'Your day,'), t('ดูได้ในรูปเดียว', 'in one picture.')],
    ];
    const copy = [
      t(
        '<span>จดอาหารแต่ละมื้อ แล้วดูแคลอรี สารอาหาร</span> <span>และงบค่าอาหารที่เหลือได้ในที่เดียว</span>',
        'Log your meals and see calories, macros and your remaining food budget at a glance.',
      ),
      t(
        'เลือกหน่วยที่คุ้นเคย เลื่อนให้ตรงกับที่กิน แล้วใส่ราคาได้ถ้าจำได้',
        'Pick a plate, bowl or glass, slide to the amount you ate, then add the price if you know it.',
      ),
      t(
        'ย้อนดูมื้ออาหารและค่าใช้จ่าย เลือกรูปที่ชอบแล้วแชร์สรุปได้เมื่ออยากแชร์',
        'Look back at your meals and spending. Add a favorite photo and share a recap if you like.',
      ),
    ];
    const strips = [
      ['th-doh-1-6-20', t('ภาพรวมวันนี้', 'Daily balance'), t('แคลอรีและงบที่เหลือ', 'Calories and budget')],
      ['egg-boiled', t('ปริมาณอาหาร', 'Portions'), t('เลือกหน่วยได้ตามมื้อ', 'Log by plate or gram')],
      ['coffee-black', t('สรุปมื้ออาหาร', 'Recaps'), t('ดูย้อนหลังหรือแชร์', 'Look back or share')],
    ];
    return (
      '<div class="explore cut ribbon"><div class="lead"><div class="eyebrow">' +
      android +
      earlyAccess +
      '</div><div aria-live="polite"><h1 class="title">' +
      '<span>' + titles[s.shot][0] + '</span>' + t('', ' ') +
      '<span class="em">' +
      titles[s.shot][1] +
      '</span></h1><p class="desc">' +
      copy[s.shot] +
      '</p></div><div class="get-app">' +
      download +
      link(
        ['lunch', 'measure', 'recaps'][s.shot],
        'inline try-demo',
        [
          t('ลองจดมื้อกลางวัน', 'Try logging lunch'),
          t('ลองปรับปริมาณ', 'Try the slider'),
          t('ดูสรุปของวันนี้', 'See today’s recap'),
        ][s.shot] + icon('right'),
      ) +
      '</div><div class="apk-meta">' +
      t('ไฟล์ APK จาก GitHub · ยังไม่มีใน Google Play', 'APK from GitHub · Not yet on Google Play') +
      '<a class="setup-link" href="#install">' +
      t('วิธีติดตั้ง', 'How to install') +
      icon('down') +
      '</a></div>' +
      '<div class="row micro">' +
      icon('shield') +
      t('ไม่ต้องสมัครสมาชิก · จดได้แม้ออฟไลน์', 'No sign-up · Log meals offline') +
      '</div></div>' +
      '<div class="showcase" aria-hidden="true">' +
      shines +
      img('banana-raw', 'float f1') +
      img('th-doh-1-6-20', 'float f2') +
      '<div class="phone"><div class="display">' +
      status +
      '<div class="preview-content">' +
      phone() +
      '</div></div></div>' +
      mascot(['morning', 'nutrition-route', 'next-step'][s.shot], 'float f3') +
      '</div></div>' +
      '<div class="strip">' +
      strips
        .map(([k, a, b], i) =>
          btn(
            'shot' + i,
            '',
            img(k) + '<span><strong>' + a + '</strong><small>' + b + '</small></span>',
            pressed(s.shot === i),
          ),
        )
        .join('') +
      '</div>'
    );
  }

  const intro = (ic, eyebrow, head, tail, copy) =>
    '<div class="story"><div class="eyebrow">' +
    icon(ic) +
    eyebrow +
    '</div><h2 class="title">' +
    head +
    '<span class="accent">' +
    tail +
    '</span></h2><p class="desc">' +
    copy +
    '</p></div>';
  // Editable lunch receipt.
  function ticket() {
    const { sum, kcal, values } = mealTotals(s.order);
    const rows = s.order
      .map(
        ([id, q]) => `<div class="between item">
      <span class="row">${pic(id)}<span>${foodName(id)}<small>${num(q, id)} · ${gram(q, id)}</small></span></span>
      <span class="item-end"><span>${money(cost(id, q))}<small>${fmt(nf(id, q, 6))} kcal</small></span>
      ${glyph('cut-' + id, 'cut-item', 'close', t('เอาออก ', 'Remove ') + foodName(id))}</span></div>`,
      )
      .join('');
    return `<div class="between"><h3>${t('มื้อกลางวัน', 'Lunch')} <small>12:15</small></h3>
      ${btn('clear', 'clear', icon('reset') + t('ล้างรายการ', 'Clear'), rows ? '' : 'disabled')}</div>
      <div class="items">${rows || '<p class="empty">' + t('เลือกเมนูเพื่อดูยอดรวมของมื้อนี้', 'Choose a food to start your receipt.') + '</p>'}</div>
      <div class="total" aria-live="polite" aria-atomic="true"><div class="between"><b>${t('รวมทั้งมื้อ', 'Meal total')}</b><b class="money">${money(sum)}</b></div>
      <div class="between"><b>${fmt(kcal)} kcal</b><span>${compactMacros(values)}</span></div></div>
      <div class="bar"></div><p class="smallnote">${t('ราคาตัวอย่าง · ไม่มีการบันทึกลงแอป', 'Sample prices · Nothing is logged in the app')}</p>`;
  }
  function compactSum() {
    const { kcal, sum } = totals();
    return icon('book') + fmt(kcal) + ' kcal · ' + money(sum) + icon('down');
  }
  function market() {
    return (
      '<section class="market" id="kw-lunch"><div>' +
      intro(
        'lunch',
        t('ลองจดมื้ออาหาร', 'Try the meal diary'),
        t('มื้อนี้', 'What’s for '),
        t('เท่าไหร่?', 'lunch?'),
        t(
          'แตะเมนูเพื่อเพิ่มหรือเอาออก ดูแคลอรีและค่าอาหารบนใบเสร็จได้ทันที',
          'Tap a food to add or remove it. Watch the calories and cost change on your receipt.',
        ),
      ) +
      '<div class="menu">' +
      [0, 1, 2, 3, 4, 5]
        .map((i) =>
          btn(
            'food-' + i,
            '',
            pic(i) +
              '<span>' +
              [
                t('กะเพราไก่', 'Basil chicken'),
                foodName(1),
                foodName(2),
                t('ไก่ย่างแดง', 'BBQ chicken'),
                foodName(4),
                foodName(5),
              ][i] +
              '</span><small>' +
              money(price(i)) +
              '</small><span class="add">' +
              icon(qtyOf(i) ? 'check' : 'plus') +
              '</span>',
            pressed(!!qtyOf(i)),
          ),
        )
        .join('') +
      '</div>' +
      btn('to-ticket', 'quick-sum', compactSum(), 'aria-controls="kw-ticket"') +
      link('lookup', 'inline', icon('search') + t('ค้นหาเมนูอื่น', 'Find another dish') + icon('right')) +
      '</div><div class="till" id="kw-ticket">' +
      sparkle +
      mascot('receipt-keeper', 'clerk') +
      '<div class="ticket">' +
      ticket() +
      '</div></div></section>'
    );
  }
  // Local bilingual search.
  function normalize(txt) {
    return txt
      .normalize('NFC')
      .toLowerCase()
      .replace(/[\s._'’–-]/g, '')
      .replace(/กระเพรา|กะเพา|กระเพา|กะเพาะ/g, 'กะเพรา')
      .replace(/krapow|gaprao|krapao|kaprao|kapow|kraprao|krapau/g, 'krapao')
      .replace(/ผัดไท$/, 'ผัดไทย');
  }
  const sampleQueries = () => [
    t('กะเพรา', 'Pad kra pao'),
    t('ส้มตำ', 'Som tam'),
    t('ผัดไทย', 'Pad Thai'),
    t('ข้าวมันไก่', 'Chicken rice'),
  ];
  const query = () => s.q ?? sampleQueries()[0];
  function results() {
    const q = query(),
      k = normalize(q),
      thai = /[ก-ฮ]/.test(q),
      eng = /[a-z]/i.test(q);
    const matches = [],
      parts = q.trim().split(/\s+/).map(normalize).filter(Boolean);
    items.slice(0, last).forEach((d, i) => {
      const a = [d[1], d[2], d[10]].map(normalize).join(' ');
      if (
        !k ||
        a.includes(k) ||
        (parts.length > 1 && parts.every((part) => a.includes(part))) ||
        a.replace(/ข้าวกะเพรา/g, 'ผัดกะเพรา').includes(k) ||
        (k === 'กะเพรา' && d[1].includes('กะเพรา'))
      )
        matches.push(i);
    });
    const expanded = s.limit === last && matches.length > 5;
    const more = matches.length > 5 && !expanded;
    const rows = matches
      .slice(0, s.limit)
      .map((i) => {
        const name = thai ? items[i][1] : eng ? items[i][2] : foodName(i);
        const selected = !!qtyOf(i);
        return `<div class="food-result">
        ${btn(
          'choose-' + i,
          'match-main',
          pic(i) +
            '<span><span class="match-title">' +
            name +
            '</span><small>' +
            energy(i) +
            ' kcal / ' +
            unit(i) +
            (items[i][0].startsWith('ktr-th-') || !i ? t(' · ค่าประมาณ', ' · Estimated') : '') +
            '</small></span>',
        )}
        ${btn('pick-' + i, 'match-pick', box(selected), pressed(selected) + ' aria-label="' + name + '"')}</div>`;
      })
      .join('');
    return (
      (expanded
        ? btn('more-results', 'back-results', icon('left') + t('กลับไปที่ผลการค้นหา', 'Back to results'))
        : '') +
      `<div class="result-card"><div class="between found"><strong>${t('อาหาร', 'Foods')}</strong>
        ${more ? btn('more-results', 'all-results', t('ดูทั้งหมด', 'View all') + icon('next')) : '<span>' + matches.length + t(' รายการ', matches.length === 1 ? ' match' : ' matches') + '</span>'}
        </div>${
          rows ||
          '<p class="no-match">' +
            t(
              'ในตัวอย่างนี้ยังไม่มีเมนูนี้ ลองค้นหา “ข้าวผัด” หรือ “ไก่”',
              'That dish isn’t in this sample. Try “chicken” or “fried rice”.',
            ) +
            '</p>'
        }</div>`
    );
  }
  function searchAction() {
    return query()
      ? glyph('clear-q', 'clear-q', 'close', t('ล้างคำค้น', 'Clear search'))
      : glyph('scan-q', 'clear-q', 'scan', t('สแกนบาร์โค้ด', 'Scan barcode'));
  }
  function lookup() {
    return (
      '<section class="chapter finder" id="kw-lookup"><div>' +
      intro(
        'search',
        t('ค้นหาอาหารไทย', 'Thai food search'),
        t('ชอบกะเพรา', 'Which pad kra pao'),
        t('แบบไหน?', ' do you order?'),
        t(
          'ไก่ หมูกรอบ หรือกุ้ง? แตะชื่อเมนูเพื่อปรับปริมาณ หรือเลือกช่องด้านขวาเพื่อเพิ่มลงในมื้อกลางวัน',
          'Chicken, crispy pork or shrimp? Search in Thai or English. Tap a dish to adjust the portion, or tick the box to add it to lunch.',
        ),
      ) +
      '<div class="mosaic" aria-hidden="true">' +
      [20, 25, 31, 39, 16, 35].map((i) => pic(i)).join('') +
      '</div></div><div class="search-case panel"><div class="search-line">' +
      icon('search') +
      '<input type="search" id="dish-query" autocomplete="off" maxlength="80" aria-label="' +
      t('ค้นหาอาหาร', 'Search foods') +
      '" placeholder="' +
      t('ค้นหาอาหาร', 'Search foods') +
      '" value="' +
      esc(query()) +
      '">' +
      searchAction() +
      '</div><div class="examples">' +
      sampleQueries()
        .map((x, i) => btn('example-' + i, '', x, pressed(query() === x)))
        .join('') +
      '</div><div class="results" aria-live="polite">' +
      results() +
      '</div><p class="caption">' +
      t('ลองค้นหาได้จาก ' + last + ' รายการ เช่น คิทแคท', 'Try ' + last + ' sample foods, including KitKat') +
      '<br><a href="https://world.openfoodfacts.org/data" rel="noopener" target="_blank">' + t('ข้อมูลสินค้าจาก Open Food Facts (ODbL)', 'Product data from Open Food Facts (ODbL)') + '</a>' +
      '</p></div></section>'
    );
  }
  // Simulate a barcode lookup followed by reading the nutrition label.
  const labelFacts = () => [
    [t('ปริมาณต่อหน่วย', 'Serving size'), gram(1, last)],
    [t('แคลอรี', 'Calories'), energy(last) + ' kcal'],
    ...labels().map((l, i) => [l, items[last][7 + i] + ' ' + t('ก.', 'g')]),
  ];
  function carton(back) {
    const brandMark = '<div class="soy-brand">' + logo + '<b>KinSoy</b></div>';
    return (
      '<div class="carton" aria-hidden="true"><div class="pack-side"></div><div class="pack-top"></div><div class="pack-label">' +
      brandMark +
      (back
        ? '<div class="panel-print"><b>' +
          t('ข้อมูลโภชนาการ', 'Nutrition facts') +
          '</b>' +
          labelFacts()
            .map(([n, v]) => '<div><span>' + n + '</span><strong>' + v + '</strong></div>')
            .join('') +
          '</div>'
        : '<div class="soy-name">' +
          t('นมถั่วเหลือง', 'Soy milk') +
          '</div><div class="bean"><i></i><i></i><i></i></div><div class="barcode"><div></div><span>2 001234 567893</span></div>') +
      '</div></div>'
    );
  }
  function scanner() {
    const n = s.scan,
      facts = labelFacts(),
      found = n === 3;
    const heading = [
      t('สแกนอาหาร', 'Scan food'),
      t('พบสินค้า', 'Product found'),
      t('กำลังอ่านฉลาก', 'Reading label'),
      t('หยุดสแกนแล้ว', 'Scan paused'),
      t('ตรวจข้อมูลโภชนาการ', 'Review nutrition facts'),
      t('เพิ่มในมื้อกลางวันแล้ว', 'Added to lunch'),
    ][n];
    const header = `<div class="between scan-head"><h3>${heading}</h3>${n ? glyph('again', 'replay', 'reset', t('สแกนใหม่', 'Restart scan')) : ''}</div>`;
    const action = (label, symbol) => btn('progress', 'primary', (symbol ? icon(symbol) : '') + label);
    const product = `<div class="scan-product">${pic(last)}<span><b>${foodName(last)}</b><small>2001234567893</small></span>${icon('check')}</div>`;
    const readings = (review) =>
      `<div class="facts ${review ? 'scan-review' : ''}">${facts
        .slice(review ? 1 : 0)
        .map(
          ([k, v], j) =>
            `<div class="between"><span>${k}</span><b>${n === 2 && j >= 2 ? t('กำลังอ่าน', 'Reading') : v}</b></div>`,
        )
        .join('')}</div>`;
    if (n === 4)
      return (
        header +
        product +
        `<div class="label-basis"><span>${t('แสดงค่าต่อ', 'Values shown')}<b>${t('ต่อหน่วยบริโภค', 'Per serving')}</b></span>
      <span>${facts[0][0]}<b>${facts[0][1]}</b></span></div>${readings(true)}
      <p class="caption">${t('1 กล่อง · ราคาตัวอย่าง 20 THB', 'One carton · Sample price 20 THB')}</p>` +
        action(t('เลือกปริมาณ', 'Choose portion')) +
        btn('see-label', 'read-again', t('ดูฉลาก', 'View label'))
      );
    if (n === 5)
      return (
        header +
        `<div class="scan-success">${mascot('midday', 'lunch-mascot')}<b>${foodName(last)}</b>
       <span>${gram(qtyOf(last), last)} · ${nf(last, qtyOf(last), 6)} kcal · ${money(cost(last, qtyOf(last)))}</span></div>` +
        action(t('ดูใบเสร็จ', 'View receipt'), 'book')
      );
    const view = `<div class="viewfinder ${n === 2 ? 'reading' : ''}"><span class="camera-tag">${found ? 'Ⅱ ' + t('หยุดภาพ', 'Paused') : icon('camera') + t('ภาพจำลอง', 'Simulation')}</span>
      ${found ? '' : '<i class="crosshair"></i>'}${carton(n >= 2)}${n === 2 ? '<span class="ray"></span>' : ''}</div>`;
    const title = [
      t('เล็งกล้องไปที่บาร์โค้ด', 'Line up the barcode'),
      t('ให้กล้องเห็นฉลากโภชนาการ', 'Show the nutrition label'),
      t('อ่านได้แล้ว 2 จาก 5 ค่า', '2 of 5 values found'),
      t('อ่านครบทั้ง 5 ค่าแล้ว', 'Found all 5 values'),
    ][n];
    const detail = [
      t('ลองสแกนกล่องตัวอย่างโดยไม่ต้องเปิดกล้อง', 'Try the sample carton. Your camera stays off.'),
      t(
        'ยังไม่มีข้อมูลโภชนาการ พลิกกล่องให้เห็นฉลากและปริมาณต่อหน่วย',
        'Nutrition details are missing. Turn the carton to show the label and serving size.',
      ),
      t('ให้เห็นทั้งแคลอรีและปริมาณต่อหน่วย', 'Keep the calories and serving size in view.'),
      t('วางสินค้าได้เลย', 'You can put the pack down.'),
    ][n];
    return (
      header +
      view +
      `<div class="scan-inner"><h3>${title}</h3><p>${detail}</p>
      ${n === 1 ? product : n >= 2 ? readings(false) : ''}
      ${
        [
          action(t('สแกนบาร์โค้ด', 'Scan barcode'), 'scan'),
          action(t('พลิกกล่องอ่านฉลาก', 'Flip to read the label'), 'reset'),
          '<div class="capture-line"><i></i></div>',
          action(t('ตรวจข้อมูลโภชนาการ', 'Review nutrition facts')),
        ][n]
      }</div>`
    );
  }
  function camera() {
    return (
      '<section id="kw-camera" class="chapter reverse scan-chapter">' +
      intro(
        'scan',
        t('บาร์โค้ดและฉลาก', 'Barcodes & labels'),
        t('สแกนบาร์โค้ด', 'Scan the barcode.'),
        t(' พลิกกล่องอ่านฉลาก', ' Read the label.'),
        t(
          'สแกนบาร์โค้ดเพื่อค้นหาสินค้า ถ้าข้อมูลไม่ครบ แค่พลิกกล่องให้แอปอ่านฉลาก แล้วตรวจปริมาณ แคลอรี และสารอาหารก่อนจด ใช้ได้แม้ออฟไลน์',
          'Scan a barcode to find a product. Missing nutrition details? Turn it around. KinTaoRai reads the serving size, calories and macros for you to check, even offline.',
        ),
      ) +
      '<div class="scanner panel" aria-live="polite">' +
      scanner() +
      '</div></section>'
    );
  }
  // Shared portion ruler for search results and the example menu.
  const box = (checked) =>
    '<i aria-hidden="true" class="box' +
    (checked ? ' checked' : '') +
    '">' +
    (checked ? icon('check') : '') +
    '</i>';
  const editUnit = (i) =>
    t(
      'แก้ไข' + (volume(i) ? 'ปริมาตรต่อ' : 'น้ำหนักต่อ') + unit(i),
      'Edit ' + unit(i) + (volume(i) ? ' volume' : ' weight'),
    );
  const priceLabel = () =>
    s.byGram
      ? t('ราคาสำหรับปริมาณนี้', 'Cost for this portion')
      : t('ราคาต่อ' + unit(s.choice), 'Price per ' + unit(s.choice));
  const fieldPrice = () => rounded((s.draftPrice ?? price(s.choice)) * (s.byGram ? s.qty : 1));
  function updatePrice(number) {
    if (Number.isFinite(number) && number >= 0 && number <= 9999)
      s.draftPrice = Math.min(9999, number / (s.byGram ? s.qty : 1));
  }
  function savePortion() {
    if (s.draftPrice !== null) s.prices[s.choice] = s.draftPrice;
    setFood(s.choice, s.qty, s.byGram);
    if (s.choice === last) s.scan = 5;
    s.draftPrice = null;
  }
  function portionNumbers() {
    const i = s.choice,
      q = s.qty;
    return `<div class="between"><b>${t('รวม', 'Portion total')}</b><strong>${money(rounded(q * (s.draftPrice ?? price(i))))}</strong></div>
      <div class="between"><b>${fmt(nf(i, q, 6))} kcal</b><span>${compactMacros([7, 8, 9].map((j) => nf(i, q, j)))}</span></div>`;
  }
  function actionForPortion() {
    const logged = qtyOf(s.choice);
    return logged === s.qty && fieldPrice() === rounded(price(s.choice) * (s.byGram ? s.qty : 1))
      ? btn('to-ticket', 'primary', t('ดูใบเสร็จ', 'View lunch receipt') + icon('right'))
      : btn(
          'save-portion',
          'primary',
          logged ? t('อัปเดตปริมาณ', 'Update portion') : t('เพิ่มในมื้อกลางวัน', 'Add to lunch'),
        );
  }
  const portionLabels = () =>
    s.byGram ? [gram(s.qty, s.choice), num(s.qty, s.choice)] : [num(s.qty, s.choice), gram(s.qty, s.choice)];
  function quantityText() {
    const [n, u] = portionLabels()[0].split(' ');
    return n + ' <small>' + u + '</small>';
  }
  function unitCards(i, preview = false) {
    const named = unit(i),
      label = named[0].toUpperCase() + named.slice(1);
    const info = [
      [
        volume(i) ? t('มล.', 'ml') : t('กรัม', 'Grams'),
        volume(i) ? t('ตามปริมาตร', 'By volume') : t('ตามน้ำหนัก', 'By weight'),
      ],
      [
        label,
        (items[i][0].startsWith('ktr-th-') || i === 0 ? '≈ ' : '') +
          gram(1, i) +
          t(' ต่อ' + named, ' per ' + named),
      ],
    ];
    return info
      .map(([name, sub], j) => {
        const selected = j !== +s.byGram;
        const content = `<span class="between">${name}${box(selected)}</span><small>${sub}</small>`;
        return preview
          ? `<span aria-pressed="${selected}">${content}</span>`
          : btn('qty-unit-' + (1 - j), '', content, pressed(selected));
      })
      .join('');
  }
  function ticks() {
    return '<div class="rail" aria-hidden="true">' + '<i></i>'.repeat(s.byGram ? 21 : 9) + '</div>';
  }
  function trackLabels() {
    const base = s.byGram ? items[s.choice][5] : 1;
    return (
      '<div class="dial-nums">' +
      [0, 0.5, 1, 1.5, 2]
        .map(
          (x) => '<span>' + fmt(Math.round(x * base * (s.byGram ? 1 : 2)) / (s.byGram ? 1 : 2)) + '</span>',
        )
        .join('') +
      '</div>'
    );
  }
  function planner() {
    const i = s.choice,
      w = items[i][5],
      base = s.byGram ? w : 1;
    const choices = [0, 25, 5, 3],
      options = [...new Set([...(choices.includes(i) ? [] : [i]), ...choices])];
    const quantity = s.byGram ? Math.round(s.qty * w) : s.qty;
    return `<div class="dish-pick"><label for="kt-dish">${pic(i)}</label><div>
      <select id="kt-dish" aria-label="${t('เลือกเมนูตัวอย่าง', 'Choose an example food')}">
        ${options.map((x) => `<option value="${x}" ${x === i ? 'selected' : ''}>${foodName(x)}</option>`).join('')}</select>
      <div class="food-label" aria-hidden="true"><span>${foodName(i)}</span>${icon('down')}</div><small>${perHundred(i)}</small>
      </div></div><div class="unit-caption">${t('เลือกหน่วย', 'Serving unit')}</div>
      <div class="units">${unitCards(i)}</div>
      <div class="slide-panel"><div class="between"><label for="qty-range">${t('จำนวน', 'Quantity')} · <span id="other-unit">${portionLabels()[1]}</span></label>
      ${btn('exact', 'step', icon('pencil') + t('แก้ไข', 'Edit'))}</div>
      <output for="qty-range" id="qty-main">${quantityText()}</output>
      <div class="dial">${ticks()}<input id="qty-range" type="range" min="0" max="${2 * base}" step="${s.byGram ? 1 : 0.05}"
        value="${quantity}" aria-valuetext="${portionLabels().join(' · ')}"></div>${trackLabels()}</div>
      <label class="price-caption" for="unit-price">${priceLabel()}</label>
      <label class="sample-field"><input id="unit-price" type="number" min="0" max="9999" step=".01" inputmode="decimal" value="${fieldPrice()}"><span>THB</span></label>
      <small>${t('(ไม่บังคับ)', '(optional)')}</small>
      <div class="portion-total" id="portion-values" aria-live="polite">${portionNumbers()}</div>
      <div class="portion-action">${actionForPortion()}</div>`;
  }
  function portion() {
    return (
      '<section id="kw-measure" class="chapter portion-chapter"><div>' +
      intro(
        'ruler',
        t('ปริมาณและราคา', 'Portions & prices'),
        t('กินครึ่งจาน', 'Half a plate?'),
        t(' ก็จดครึ่งจาน', ' Log half a plate.'),
        t(
          'เลื่อนให้ตรงกับที่กินจริง จะนับเป็นจาน ชาม แก้ว หรือชั่งเป็นกรัมก็ได้ ดูแคลอรี สารอาหาร และราคาตามปริมาณที่เลือก',
          'Slide to the amount you ate. Choose a plate, bowl or glass, or switch to grams or millilitres. Calories, macros and cost change together.',
        ),
      ) +
      link(
        'lookup',
        'inline',
        icon('search') + t('เลือกเมนูอื่น', 'Choose a different food') + icon('right'),
      ) +
      '</div><div class="planner panel">' +
      planner() +
      '</div></section>'
    );
  }
  // Additional feature sections.
  function compare() {
    const lunch = mealTotals(s.order);
    const row = (name, time, foods, { sum, values }) => {
      const protein = values[0];
      return `<div class="meal-value">
        <div class="between"><b>${name} <small>${time}</small></b><b>${money(sum)}</b></div>
        ${foods.map(([id, q]) => `<div class="priced-dish">${pic(id)}<span>${foodName(id)}</span><span>${money(cost(id, q, foods === breakfast))}</span></div>`).join('')}
        <div class="between rate"><span>${t('โปรตีน ', '')}${protein}${t(' ก.', ' g protein')}</span>
        <b>${protein ? (sum / protein).toFixed(2) + t(' THB / ก.', ' THB / g') : t('ไม่มีโปรตีน', 'No protein')}</b></div></div>`;
    };
    const diff = lunch.values[0]
      ? rounded(morning.sum / morning.values[0]) - rounded(lunch.sum / lunch.values[0])
      : null;
    const note =
      diff === null
        ? t('ลองเพิ่มมื้อกลางวันที่มีโปรตีนเพื่อเปรียบเทียบ', 'Add a lunch with protein to compare.')
        : !diff
          ? t('ทั้งสองมื้อมีราคาต่อกรัมเท่ากัน', 'Both meals cost the same per gram.')
          : (diff > 0 ? t('มื้อกลางวัน', 'Lunch') : t('มื้อเช้า', 'Breakfast')) +
            t('ถูกกว่ากรัมละ ', ' costs ') +
            money(rounded(Math.abs(diff))) +
            t('', ' less per gram of protein.');
    return `<h3>${t('ราคาต่อกรัมโปรตีน', 'Cost per gram of protein')}</h3>
      ${row(t('มื้อเช้า', 'Breakfast'), '08:15', breakfast, morning)}
      ${s.order.length ? row(t('มื้อกลางวัน', 'Lunch'), '12:15', s.order, lunch) : ''}
      <div class="finding">${icon('chart')}<span>${note}</span></div>`;
  }
  function budgeting() {
    return (
      '<section class="chapter reverse budget">' +
      intro(
        'wallet',
        t('โปรตีนกับงบอาหาร', 'Protein on a budget'),
        t('มื้อไหนได้โปรตีน', 'Which meal gives you '),
        t('คุ้มกว่า?', 'more protein per baht?'),
        t(
          'เทียบค่าอาหารต่อโปรตีนหนึ่งกรัมจากมื้อที่จดไว้ ตั้งงบวันทำงานกับวันหยุดแยกกัน หรือเลือกจดแค่ค่าอาหารก็ได้',
          'Compare what you spent per gram of protein across meals. Set separate weekday and weekend budgets, or track spending on its own.',
        ),
      ) +
      '<div class="compare panel">' +
      compare() +
      '</div></section>'
    );
  }
  const signature = (year) => `<div class="signature"><span>${logo}${brand()}</span>
    <span>${year ? t('25 ธ.ค. 2569', '25 Dec 2026') : t('· 25 ธ.ค.', '· 25 Dec')}</span></div>`;
  function recapSummary() {
    const { calories, spent, values } = totals();
    return (
      fmt(calories) +
      ' kcal · ' +
      t('โปรตีน ' + values[0] + ' ก.', values[0] + ' g protein') +
      ' · ' +
      money(spent)
    );
  }
  function sticker(hero = false) {
    return `${hero ? '<img class="journal-mascot" src="' + base + 'assets/balanced-plate.png" alt="">' : mascot('evening', 'journal-mascot')}
      <strong>${mealCount()}</strong><div class="foodline">${dayFood()}</div>
      <div class="recap-summary">${recapSummary()}</div>${signature(false)}`;
  }
  function miniReceipt() {
    const { calories, spent, values } = totals();
    const rows = [...breakfast, ...s.order]
      .map(
        ([id, q], index) =>
          `<div class="journal">${pic(id)}<span>${foodName(id)}</span><i></i><b>${money(cost(id, q, index < breakfast.length))}</b></div>`,
      )
      .join('');
    return `${signature(true)}<div class="journal-list">${rows}</div>
      <div class="between journal-total">${t('รวม', 'Total')}<strong>${money(spent)}</strong></div>
      <div class="journal-split"><span>${mealCount()}</span><span>${fmt(calories)} kcal</span>
      <span>${t('โปรตีน ' + values[0] + ' ก.', values[0] + ' g protein')}</span></div><div class="perforation"></div>`;
  }
  function receiptArt() {
    return `<div class="share-bg ${s.share ? 'is-strip' : ''}"><div class="share-print">
      ${s.share ? miniReceipt() : sticker()}</div></div>`;
  }
  function recaps() {
    return (
      '<section class="chapter share" id="kw-recaps"><div>' +
      intro(
        'award',
        t('สรุปและความสำเร็จ', 'Recaps & achievements'),
        t('เรื่องราวของวันนี้', 'Your day,'),
        t(' ในรูปเดียว', ' in one picture.'),
        t(
          'ดูใบเสร็จรายวัน เลือกดูมื้อในแต่ละสัปดาห์ หรือดูค่าอาหารทั้งเดือนบนปฏิทิน จะแชร์สรุปบนรูปโปรดหรือเก็บเป็นสติกเกอร์พื้นใสก็ได้',
          'Browse a daily receipt, a week of meals or a month of spending. Share a recap over a favorite photo or save a transparent sticker.',
        ),
      ) +
      '<div class="switcher">' +
      [t('สติกเกอร์มาสคอต', 'Mascot sticker'), t('ใบเสร็จย่อ', 'Mini receipt')]
        .map((a, i) => btn('style-' + i, '', a, pressed(i === s.share)))
        .join('') +
      '</div><div class="recap-guides">' +
      link('recapGuide', 'inline', t('ดูตัวอย่างสรุป', 'Explore recaps') + icon('right')) +
      link('badgeGuide', 'inline', t('ดูสถิติและเหรียญ', 'Records & badges') + icon('right')) +
      '</div></div><div><div id="sample-recap">' +
      receiptArt() +
      '</div><p class="caption">' +
      t('ตัวอย่างจากมื้อเช้าและมื้อที่คุณลองจด', 'A sample breakfast plus your lunch choices') +
      '</p></div></section>'
    );
  }
  function widgets() {
    return (
      '<section class="chapter reverse homescreen"><div>' +
      intro(
        'device',
        t('วิดเจ็ต Android', 'Android widgets'),
        t('วางไว้บนหน้าจอหลัก', 'Right on your '),
        t(' จดได้ทันที', 'home screen.'),
        t(
          'ดูแคลอรีและงบที่เหลือด้วยวิดเจ็ตวันนี้ หรือแตะบันทึกด่วนเพื่อจดเมนูประจำ สแกนบาร์โค้ด ค้นหา ถ่ายรูป หรือจดมื้อเดิมอีกครั้ง',
          'Check your remaining calories and budget with Today. Use Quick Log to reach your usual foods, scan, search, take a photo or repeat a meal.',
        ),
      ) +
      '</div><div class="wallpaper">' +
      wallpaper +
      '<div class="native-previews">' +
      ['today', 'quick']
        .map((x, i) =>
          widget(
            x,
            i
              ? t('ตัวอย่างวิดเจ็ตบันทึกด่วน', 'Quick Log widget preview')
              : t('ตัวอย่างวิดเจ็ตวันนี้', 'Today widget preview'),
          ),
        )
        .join('') +
      '</div></div></section>'
    );
  }
  const wallpaper =
    '<svg class="hills" viewBox="0 0 400 540" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="ktr-sky" x2="0" y2="1"><stop stop-color="#6187ba"/><stop offset=".33" stop-color="#f9c89f"/><stop offset=".58" stop-color="#ee8c58"/><stop offset="1" stop-color="#854f7c"/></linearGradient></defs><path fill="url(#ktr-sky)" d="M0 0h400v540H0z"/><circle cx="76" cy="102" r="60" fill="#fff5d4"/><path fill="#fff2da" opacity=".53" d="M150 68q30-6 43-4 16-12 45-3 31 1 34 8zM16 152q18-9 49-6 13-6 23-1 29 3 31 7zM226 32q15-6 26-3 16-11 32-3 38 7 46 12z"/><path fill="#ad6974" d="M0 140l130 96 87-50 62-6 30-21 26-7 65-70v458H0z"/><path fill="#825a77" d="M0 212l80-34 96 77 135-62 89-23v370H0z"/><path fill="#5c5473" d="M400 208l-75 16-80 65-142-30L0 205v335h400z"/><path fill="#3d3b5c" d="M0 263q36 4 87 67l140 50 124-62 49-5v228H0z"/><path fill="#27243c" d="M400 328q-40 14-89 64l-155 80L0 396v144h400z"/><path fill="#141832" d="M0 451l130 39 35 18 22-3 33 9 22-17 29-8 56-29 36-6 37-41v127H0z"/></svg>';
  const demos = () => [
    ['lunch', 'lunch', t('จดมื้อกลางวัน', 'Build a lunch')],
    ['lookup', 'search', t('ค้นหาอาหารไทย', 'Search Thai food')],
    ['camera', 'scan', t('สแกนฉลาก', 'Scan a label')],
    ['measure', 'ruler', t('ปรับปริมาณ', 'Adjust a portion')],
  ];
  function features() {
    const all = [
      [
        'lunch',
        t('จดมื้ออาหาร', 'Logging meals'),
        t(
          'ค้นหาทั้งภาษาไทยและอังกฤษ จดมื้อเดิมอีกครั้ง เพิ่มรูป สร้างเมนูส่วนตัว หรือวางแผนมื้อล่วงหน้า',
          'Search in Thai or English, repeat a recent meal, attach photos, create a food or plan a meal ahead.',
        ),
      ],
      [
        'heart',
        t('แคลอรีและสารอาหาร', 'Calories & macros'),
        t(
          'ให้แอปปรับเป้าตามแนวโน้มน้ำหนักหรือใช้เป้าคงที่ ตั้งสารอาหารเป็นกรัมหรือเปอร์เซ็นต์ได้',
          'Adapt your daily targets to your weight trend or keep them fixed. Set macros in grams or percentages.',
        ),
      ],
      [
        'wallet',
        t('งบและค่าใช้จ่าย', 'Budget & spending'),
        t(
          'ใส่ราคาที่ซื้อจริง คำนวณค่าอาหารตามปริมาณที่กิน ดูงบย้อนหลัง และเปลี่ยนสกุลเงินได้',
          'Enter the purchase price, calculate the cost of what you ate, review past budgets and switch currencies.',
        ),
      ],
      [
        'scan',
        t('บาร์โค้ดและฉลากโภชนาการ', 'Barcode & nutrition scanning'),
        t(
          'สแกนบาร์โค้ด อ่านฉลากจากกล้องหรือรูปในเครื่อง ตรวจทานและแก้ไขข้อมูลก่อนจด',
          'Look up barcodes and read nutrition labels from the camera or a saved photo. Check and correct the numbers before logging.',
        ),
      ],
      [
        'award',
        t('ความก้าวหน้าและสรุป', 'Progress & recaps'),
        t(
          'ดูแนวโน้มน้ำหนัก สถิติส่วนตัว และเหรียญที่ได้รับ ย้อนดูและแชร์สรุปรายวัน รายสัปดาห์ หรือรายเดือน',
          'Track weight, personal records and achievements. Revisit or share daily, weekly and monthly recaps.',
        ),
      ],
      [
        'bell',
        t('ตั้งค่าให้เหมาะกับคุณ', 'Personal touches'),
        t(
          'ปรับโปรไฟล์ ตั้งเวลาเตือนมื้ออาหารและสรุป เลือกธีมสว่างหรือมืด เปลี่ยนภาษา และวางวิดเจ็ตบนหน้าจอหลัก',
          'Personalize your profile, schedule meal and recap reminders, switch languages and themes, and add home screen widgets.',
        ),
      ],
      [
        'box',
        t('ข้อมูลและการสำรอง', 'Your data'),
        t(
          'สำรองและกู้คืนข้อมูลด้วยไฟล์ ZIP ส่งออกรายการเป็น CSV หรือลบข้อมูลออกจากโทรศัพท์',
          'Save or restore a ZIP backup, export meal records to CSV or clear your local data.',
        ),
      ],
    ];
    return (
      '<section class="directory" id="kw-features"><div>' +
      intro(
        'book',
        t('ฟีเจอร์ทั้งหมด', 'Features'),
        t('มีอะไรให้ใช้', 'What else '),
        t('อีกบ้าง?', 'can I do?'),
        t('เลือกดูทีละเรื่องได้เลย', 'Explore the app by topic.'),
      ) +
      link('features', 'inline', t('ดูฟีเจอร์ทั้งหมด', 'Explore all features') + icon('right')) +
      '</div><div class="folds">' +
      all
        .map(
          ([ic, q, a]) =>
            '<details><summary>' +
            icon(ic) +
            '<span>' +
            q +
            '</span>' +
            icon('down') +
            '</summary><div class="article">' +
            a +
            '</div></details>',
        )
        .join('') +
      '</div></section>'
    );
  }
  function endPage() {
    return (
      '<section class="trust">' +
      img('startLog') +
      '<div><h2>' +
      t('ข้อมูลของคุณ อยู่กับคุณ', 'Your diary stays yours.') +
      '</h2><p>' +
      t(
        'จดมื้ออาหาร ค้นหาและสแกนได้แม้ออฟไลน์ ไม่ต้องสมัครสมาชิก ข้อมูลมื้ออาหารเก็บอยู่ในโทรศัพท์ของคุณ',
        'Log, search and scan offline without signing up. Your diary stays on your phone. You choose what to share.',
      ) +
      '</p>' +
      link('privacy', 'inline', t('อ่านนโยบายความเป็นส่วนตัว', 'Read the privacy policy') + icon('right')) +
      '</div></section>' +
      features() +
      '<section class="closing" id="install" aria-labelledby="get-title"><div class="eyebrow">' +
      android +
      earlyAccess +
      '</div><h2 class="title" id="get-title">' +
      t('วิธีติดตั้งบน', 'How to install on') + ' <span class="em">Android</span>' +
      '</h2>' +
      download +
      '<a class="build-link" href="' +
      releases +
      '">' +
      t('ดูเวอร์ชันล่าสุดและรหัส SHA-256 บน GitHub', 'Check the latest version and SHA-256 on GitHub') +
      icon('right') +
      '</a>' +
      '</section>' +
      installation()
    );
  }

  function installation() {
    const steps = [
      [
        t('เปิดไฟล์ที่ดาวน์โหลด', 'Open your download'),
        t(
          'ดาวน์โหลดจากหน้านี้บนโทรศัพท์ แล้วแตะไฟล์ KinTaoRai.apk ในโฟลเดอร์ดาวน์โหลด',
          'Download the APK on your Android phone using the button above. Open KinTaoRai.apk in Downloads.',
        ),
      ],
      [
        t('ตรวจสอบสิทธิ์ติดตั้ง', 'Check the install permission'),
        t(
          'หาก Android ขอสิทธิ์ ให้แตะการตั้งค่า แล้วเปิด “อนุญาตจากแหล่งที่มานี้” เฉพาะเบราว์เซอร์หรือแอปจัดการไฟล์ที่ใช้เปิดไฟล์',
          'If Android asks, tap Settings and turn on “Allow from this source” for the browser or file manager you used.',
        ),
      ],
      [
        t('กลับไปแตะติดตั้ง', 'Go back and tap Install'),
        t(
          'เมื่อติดตั้งเสร็จ ให้ปิดสิทธิ์ที่เพิ่งเปิดไว้ หาก Play Protect บล็อกไฟล์ ให้หยุดติดตั้ง',
          'Once installed, turn that permission back off. Keep Play Protect on and stop if it blocks the file.',
        ),
      ],
    ];
    return (
      '<section class="install-guide" aria-label="' +
      t('ขั้นตอนการติดตั้ง', 'Installation steps') +
      '">' +
      '<ol>' +
      steps
        .map(
          ([title, copy], i) =>
            '<li><span aria-hidden="true">' +
            (i + 1) +
            '</span><h3>' +
            title +
            '</h3><p>' +
            copy +
            '</p></li>',
        )
        .join('') +
      '</ol>' +
      '<div class="install-note">' +
      icon('box') +
      '<div><h3>' +
      t('มีแอปอยู่แล้ว?', 'Already using KinTaoRai?') +
      '</h3>' +
      '<p>' +
      t(
        'อัปเดตด้วยไฟล์ล่าสุดจากหน้านี้ได้เลยโดยไม่ต้องถอนการติดตั้ง แนะนำให้สำรองข้อมูลเป็นไฟล์ ZIP ก่อนอัปเดต',
        'For updates, download the latest APK here and install it over the public version. Save a ZIP backup first.',
      ) +
      '</p>' +
      '<p>' +
      t(
        '<strong>ถ้าใช้รุ่นทดสอบภายใน (QA)</strong> รุ่นนี้ติดตั้งทับไม่ได้ ไปที่ “ข้อมูลและการสำรองข้อมูล” แล้วเลือก “ไฟล์สำรองข้อมูลทั้งหมด (ZIP)” ตรวจดูว่าไฟล์ถูกเก็บไว้นอกแอปแล้วก่อนถอนการติดตั้งรุ่นเดิม เมื่อติดตั้งรุ่นสาธารณะแล้ว ให้เลือก “กู้คืนข้อมูลสำรอง”',
        '<strong>Switching from a private QA build?</strong> The two versions use different signatures. In Data &amp; backup, choose Full backup (ZIP file). Check that the ZIP is saved outside the app before uninstalling the old version. Install the public version, then choose Restore a backup.',
      ) +
      '</p></div></div></section>'
    );
  }
  function home(plans = '', calendar = '') {
    return [
      '<div id="daily">' + balance() + '</div>',
      plans,
      market(),
      lookup(),
      camera(),
      portion(),
      budgeting(),
      recaps(),
      calendar,
      widgets(),
      endPage(),
    ].join('\n');
  }
  function setFood(id, q, measured = false) {
    if (q && measured) s.measured[id] = true;
    else delete s.measured[id];
    const at = s.order.findIndex(([i]) => i === id);
    if (at !== -1) {
      if (q) s.order[at][1] = q;
      else s.order.splice(at, 1);
    } else if (q) s.order.push([id, q]);
    if (!qtyOf(last) && s.scan === 5) s.scan = 0;
  }
  function choose(id) {
    s.choice = id;
    s.draftPrice = null;
    s.qty = qtyOf(id) || 1;
    s.byGram = false;
  }
  function setQuantity(value) {
    const step = s.byGram ? 1 : 0.05;
    const amount = Math.min(2 * (s.byGram ? items[s.choice][5] : 1), Math.max(step, value));
    s.qty = s.byGram ? amount / items[s.choice][5] : amount;
    return amount;
  }
  // Save only predefined choices in this tab. Never store free-text search terms.
  function snapshot() {
    const { shot, order, choice, qty, byGram, scan, share } = s;
    return {
      shot,
      order,
      choice,
      qty,
      byGram,
      prices: s.prices,
      measures: order.filter(([id]) => s.measured[id]).map(([id]) => id),
      draftPrice: s.draftPrice,
      scan: scan === 2 ? 3 : scan,
      share,
      example: sampleQueries().indexOf(query()),
    };
  }
  function restore(saved) {
    if (!saved || !Array.isArray(saved.order) || saved.order.length > items.length) return false;
    const seen = new Set();
    for (const pair of saved.order) {
      if (!Array.isArray(pair) || pair.length !== 2) return false;
      const [id, q] = pair;
      if (
        !Number.isInteger(id) ||
        id < 0 ||
        id > last ||
        seen.has(id) ||
        !Number.isFinite(q) ||
        q <= 0 ||
        q > 2
      )
        return false;
      seen.add(id);
    }
    const validPrice = (p) => Number.isFinite(p) && p >= 0 && p <= 9999;
    const prices = Object.entries(saved.prices ?? {});
    if (
      !prices.every(
        ([k, p]) => String(+k) === k && Number.isInteger(+k) && +k >= 0 && +k <= last && validPrice(p),
      )
    )
      return false;
    s.prices = Object.fromEntries(prices);
    s.draftPrice = validPrice(saved.draftPrice) ? saved.draftPrice : null;
    s.order = saved.order.map(([id, q]) => [id, q]);
    s.measured = {};
    if (Array.isArray(saved.measures)) {
      for (const [id] of s.order) if (saved.measures.includes(id)) s.measured[id] = true;
    }
    if ([0, 1, 2].includes(saved.shot)) s.shot = saved.shot;
    if ([0, 1, 3, 4, 5].includes(saved.scan)) s.scan = saved.scan;
    if (s.scan === 5 && !qtyOf(last)) s.scan = 0;
    s.share = Number(saved.share === 1);
    if (Number.isInteger(saved.choice) && saved.choice >= 0 && saved.choice <= last) s.choice = saved.choice;
    if (Number.isFinite(saved.qty) && saved.qty > 0 && saved.qty <= 2) s.qty = saved.qty;
    s.byGram = saved.byGram === true;
    if (Number.isInteger(saved.example)) s.q = sampleQueries()[saved.example] ?? null;
    return true;
  }
  return {
    s,
    t,
    icon,
    brand,
    logo,
    android,
    img,
    home,
    demos,
    market,
    balance,
    phone,
    ticket,
    compactSum,
    compare,
    fieldPrice,
    price,
    updatePrice,
    savePortion,
    searchAction,
    receiptArt,
    planner,
    scanner,
    results,
    sampleQueries,
    query,
    portionLabels,
    quantityText,
    portionNumbers,
    actionForPortion,
    qtyOf,
    setFood,
    choose,
    setQuantity,
    totals,
    snapshot,
    restore,
    last,
  };
}
