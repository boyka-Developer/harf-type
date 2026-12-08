const FONTS = [
  { id: 'amiri', name: 'Amiri — نسخ كلاسيكي', css: "'Amiri', serif", weight: 400 },
  { id: 'cairo', name: 'Cairo — هندسي حديث', css: "'Cairo', sans-serif", weight: 600 },
  { id: 'reem', name: 'Reem Kufi — كوفي معاصر', css: "'Reem Kufi', sans-serif", weight: 400 },
  { id: 'naskh', name: 'Noto Naskh — نسخ للنصوص الطويلة', css: "'Noto Naskh Arabic', serif", weight: 400 },
  { id: 'almarai', name: 'Almarai — واجهات نظيفة', css: "'Almarai', sans-serif", weight: 400 },
  { id: 'rubik', name: 'Rubik — لاتيني/عربي مختلط', css: "'Rubik', sans-serif", weight: 400 },
];

const COLORS = ['#141414', '#2b4bff', '#b9673f', '#2f6b57', '#8b5cf6', '#c2452f'];

const PRESETS = [
  { label: 'عنوان مجلة', font: 'amiri', size: 72, weight: 700, line: 1.25, track: 0, align: 'right', color: '#141414' },
  { label: 'واجهة تطبيق', font: 'cairo', size: 44, weight: 900, line: 1.4, track: -0.5, align: 'right', color: '#141414' },
  { label: 'كوفي عريض', font: 'reem', size: 60, weight: 600, line: 1.5, track: 2, align: 'center', color: '#2b4bff' },
  { label: 'نص طويل', font: 'naskh', size: 24, weight: 400, line: 1.9, track: 0, align: 'right', color: '#141414' },
];

const state = {
  font: 'amiri',
  size: 56,
  weight: 400,
  line: 1.6,
  track: 0,
  align: 'right',
  color: '#141414',
  dir: 'rtl',
};

const el = {
  sample: document.getElementById('sample'),
  stage: document.getElementById('stage'),
  meta: document.getElementById('meta'),
  css: document.getElementById('cssOut'),
  toast: document.getElementById('toast'),
};

function fontById(id) {
  return FONTS.find((f) => f.id === id) || FONTS[0];
}

function apply() {
  const font = fontById(state.font);
  el.sample.style.fontFamily = font.css;
  el.sample.style.fontSize = `${state.size}px`;
  el.sample.style.fontWeight = String(state.weight);
  el.sample.style.lineHeight = String(state.line);
  el.sample.style.letterSpacing = `${state.track}px`;
  el.sample.style.textAlign = state.align;
  el.sample.style.color = state.color;
  el.sample.style.direction = state.dir;

  document.getElementById('sizeVal').textContent = `${state.size}px`;
  document.getElementById('weightVal').textContent = String(state.weight);
  document.getElementById('lineVal').textContent = state.line.toFixed(2);
  document.getElementById('trackVal').textContent = `${state.track}`;

  document.getElementById('size').value = state.size;
  document.getElementById('weight').value = state.weight;
  document.getElementById('line').value = state.line;
  document.getElementById('track').value = state.track;
  document.getElementById('font').value = state.font;

  const words = el.sample.textContent.trim().split(/\s+/).filter(Boolean).length;
  el.meta.textContent = `${words} كلمة · ${state.size}px · ${state.weight}`;

  el.css.textContent = [
    `font-family: ${font.css};`,
    `font-size: ${state.size}px;`,
    `font-weight: ${state.weight};`,
    `line-height: ${state.line.toFixed(2)};`,
    `letter-spacing: ${state.track}px;`,
    `text-align: ${state.align};`,
    `color: ${state.color};`,
  ].join('\n');

  document.querySelectorAll('#dir button').forEach((b) => b.classList.toggle('is-on', b.dataset.dir === state.dir));
  document.querySelectorAll('#align button').forEach((b) => b.classList.toggle('is-on', b.dataset.align === state.align));
  document.querySelectorAll('.swatch').forEach((b) => b.classList.toggle('is-on', b.dataset.color === state.color));
}

function buildControls() {
  document.getElementById('font').innerHTML = FONTS
    .map((f) => `<option value="${f.id}">${f.name}</option>`).join('');

  document.getElementById('swatches').innerHTML = COLORS
    .map((c) => `<button class="swatch" type="button" data-color="${c}" style="background:${c}" aria-label="لون ${c}"></button>`).join('');

  document.getElementById('presets').innerHTML = PRESETS
    .map((p, i) => `<button class="preset" type="button" data-preset="${i}">${p.label}</button>`).join('');
}

function toast(message) {
  el.toast.textContent = message;
  el.toast.classList.add('is-on');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.toast.classList.remove('is-on'), 1800);
}

function bind() {
  document.getElementById('font').addEventListener('change', (e) => { state.font = e.target.value; apply(); });
  document.getElementById('size').addEventListener('input', (e) => { state.size = Number(e.target.value); apply(); });
  document.getElementById('weight').addEventListener('input', (e) => { state.weight = Number(e.target.value); apply(); });
  document.getElementById('line').addEventListener('input', (e) => { state.line = Number(e.target.value); apply(); });
  document.getElementById('track').addEventListener('input', (e) => { state.track = Number(e.target.value); apply(); });

  document.getElementById('dir').addEventListener('click', (e) => {
    const b = e.target.closest('[data-dir]');
    if (!b) return;
    state.dir = b.dataset.dir;
    el.sample.setAttribute('dir', state.dir);
    apply();
  });

  document.getElementById('align').addEventListener('click', (e) => {
    const b = e.target.closest('[data-align]');
    if (!b) return;
    state.align = b.dataset.align;
    apply();
  });

  document.getElementById('swatches').addEventListener('click', (e) => {
    const b = e.target.closest('.swatch');
    if (!b) return;
    state.color = b.dataset.color;
    apply();
  });

  document.getElementById('presets').addEventListener('click', (e) => {
    const b = e.target.closest('[data-preset]');
    if (!b) return;
    Object.assign(state, PRESETS[Number(b.dataset.preset)]);
    delete state.label;
    apply();
    toast('تم تطبيق النمط');
  });

  document.getElementById('randomize').addEventListener('click', () => {
    const font = FONTS[Math.floor(Math.random() * FONTS.length)];
    state.font = font.id;
    state.size = 32 + Math.floor(Math.random() * 60);
    state.weight = [300, 400, 500, 600, 700, 900][Math.floor(Math.random() * 6)];
    state.line = Math.round((1.1 + Math.random() * 1.1) * 20) / 20;
    state.track = Math.round((Math.random() * 8 - 1) * 2) / 2;
    state.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    state.align = ['right', 'center', 'left'][Math.floor(Math.random() * 3)];
    apply();
    toast('شكل عشوائي جديد');
  });

  document.getElementById('copyCss').addEventListener('click', async () => {
    const text = el.css.textContent;
    try {
      await navigator.clipboard.writeText(text);
      toast('الـ CSS اتنسخ');
    } catch (error) {
      const range = document.createRange();
      range.selectNodeContents(el.css);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      toast('حدد النص وانسخه يدوي');
    }
  });

  el.sample.addEventListener('input', apply);
}

buildControls();
bind();
apply();
