/**
 * Quran Reel Studio - Main Application
 * Professional Islamic Content Creator
 * Version: 2.0.0
 */

// ═══════════════════════════════════════════════════════════════
// DATA CONSTANTS
// ═══════════════════════════════════════════════════════════════

const RECITERS = [
  { id: 'ar.alafasy', n: 'مشاري العفاسي' },
  { id: 'ar.abdurrahmaansudais', n: 'عبد الرحمن السديس' },
  { id: 'ar.husary', n: 'محمود خليل الحصري' },
  { id: 'ar.minshawi', n: 'محمد صديق المنشاوي' },
  { id: 'ar.saoodshuraym', n: 'سعود الشريم' },
  { id: 'ar.mahermuaiqly', n: 'ماهر المعيقلي' },
  { id: 'ar.abdullahbasfar', n: 'عبد الله بصفر' },
  { id: 'ar.abdusamad', n: 'عبد الباسط عبد الصمد' },
  { id: 'ar.ahmedajamy', n: 'أحمد العجمي' },
  { id: 'ar.hanirifai', n: 'هاني الرفاعي' },
  { id: 'ar.shaatree', n: 'أبو بكر الشاطري' },
  { id: 'ar.ibrahimakhdar', n: 'إبراهيم الأخضر' },
];

const THEMES = [
  { id: 'gold', n: 'الذهبي', s: 'radial-gradient(135deg,#c9a84c,#060810)' },
  { id: 'light', n: 'المنوّر', s: 'radial-gradient(135deg,#e8dfc8,#8b6914)' },
  { id: 'emerald', n: 'الزمردي', s: 'radial-gradient(135deg,#2daa6b,#000c06)' },
  { id: 'navy', n: 'الليلي', s: 'radial-gradient(135deg,#4a90d9,#000818)' },
  { id: 'rose', n: 'الوردي', s: 'radial-gradient(135deg,#d97ab0,#0c0008)' },
];

const BGCOLORS = [
  { b: 'radial-gradient(circle at 30% 30%,#1a1030,#060810)', n: 'كوني' },
  { b: 'radial-gradient(circle at 30% 30%,#1a0a00,#0a0600)', n: 'بني' },
  { b: 'radial-gradient(circle at 30% 30%,#001a10,#000a06)', n: 'أخضر' },
  { b: 'radial-gradient(circle at 30% 30%,#1a0010,#080006)', n: 'أرجواني' },
  { b: 'radial-gradient(circle at 30% 30%,#0a0a0a,#000000)', n: 'أسود' },
  { b: 'radial-gradient(circle at 30% 30%,#001528,#000a18)', n: 'نيلي' },
  { b: 'radial-gradient(circle at 30% 30%,#1a1500,#0a0800)', n: 'ذهبي' },
  { b: 'linear-gradient(160deg,#1a0a20,#0a0030)', n: 'بنفسجي' },
];

const VIDEOS = [
  { u: 'https://cdn.coverr.co/videos/coverr-green-forest-trees-1569/1080p.mp4', n: '🌿 غابة' },
  { u: 'https://cdn.coverr.co/videos/coverr-calm-ocean-waves-1554/1080p.mp4', n: '🌊 بحر' },
  { u: 'https://cdn.coverr.co/videos/coverr-mountain-landscape-9234/1080p.mp4', n: '🏔 جبال' },
  { u: 'https://cdn.coverr.co/videos/coverr-starry-night-sky-7542/1080p.mp4', n: '🌌 سماء' },
  { u: 'https://cdn.coverr.co/videos/coverr-flowers-in-a-field-1506/1080p.mp4', n: '🌸 حديقة' },
  { u: 'https://cdn.coverr.co/videos/coverr-rain-drops-on-window-1548/1080p.mp4', n: '🌧 مطر' },
];

// آيات كل سورة
const AYAH_COUNTS = [7, 286, 200, 176, 120, 165, 206, 75, 129, 109, 123, 111, 43, 52, 99, 128, 111, 110, 98, 135, 112, 78, 118, 64, 77, 227, 93, 88, 69, 60, 34, 30, 73, 54, 45, 83, 182, 88, 75, 85, 54, 53, 89, 59, 37, 35, 38, 29, 18, 45, 60, 49, 62, 55, 78, 96, 29, 22, 24, 13, 14, 11, 11, 18, 12, 12, 30, 52, 52, 44, 28, 28, 20, 56, 40, 31, 50, 40, 46, 42, 29, 19, 36, 25, 22, 17, 19, 26, 30, 20, 15, 21, 11, 8, 8, 19, 5, 8, 8, 11, 11, 8, 3, 9, 5, 4, 7, 3, 6, 3, 5, 4, 5, 6];

// أسماء السور
const SURAH_NAMES = ["الفاتحة", "البقرة", "آل عمران", "النساء", "المائدة", "الأنعام", "الأعراف", "الأنفال", "التوبة", "يونس", "هود", "يوسف", "الرعد", "إبراهيم", "الحجر", "النحل", "الإسراء", "الكهف", "مريم", "طه", "الأنبياء", "الحج", "المؤمنون", "النور", "الفرقان", "الشعراء", "النمل", "القصص", "العنكبوت", "الروم", "لقمان", "السجدة", "الأحزاب", "سبأ", "فاطر", "يس", "الصافات", "ص", "الزمر", "غافر", "فصلت", "الشورى", "الزخرف", "الدخان", "الجاثية", "الأحقاف", "محمد", "الفتح", "الحجرات", "ق", "الذاريات", "الطور", "النجم", "القمر", "الرحمن", "الواقعة", "الحديد", "المجادلة", "الحشر", "الممتحنة", "الصف", "الجمعة", "المنافقون", "التغابن", "الطلاق", "التحريم", "الملك", "القلم", "الحاقة", "المعارج", "نوح", "الجن", "المزمل", "المدثر", "القيامة", "الإنسان", "المرسلات", "النبأ", "النازعات", "عبس", "التكوير", "الانفطار", "المطففين", "الانشقاق", "البروج", "الطارق", "الأعلى", "الغاشية", "الفجر", "البلد", "الشمس", "الليل", "الضحى", "الشرح", "التين", "العلق", "القدر", "البينة", "الزلزلة", "العاديات", "القارعة", "التكاثر", "العصر", "الهمزة", "الفيل", "قريش", "الماعون", "الكوثر", "الكافرون", "النصر", "المسد", "الإخلاص", "الفلق", "الناس"];

// ═══════════════════════════════════════════════════════════════
// APPLICATION STATE
// ═══════════════════════════════════════════════════════════════

const state = {
  mode: 'single',
  surah: null,
  a1: 0,
  a2: 0,
  text: '',
  translation: '',
  surahName: '',
  surahNameEn: '',
  totalAyahs: 0,
  audio: '',
  theme: 'gold',
  frame: 'corners',
  ratio: '9/16',
  bgType: 'color',
  bgColorIndex: 0,
  bgVideoIndex: 0,
  particles: true,
  vignette: false,
  grid: true,
  bismillah: true,
  fontSize: 'auto',
  font: 'Amiri Quran',
  translationSize: 11,
  watermark: '',
  caption: '',
  loaded: false
};

// ═══════════════════════════════════════════════════════════════
// UTILITY FUNCTIONS
// ═══════════════════════════════════════════════════════════════

function toArabicNumbers(n) {
  return String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
}

function showStatus(message, type = '') {
  const el = document.getElementById('st');
  if (el) {
    el.className = 'smsg ' + type;
    el.innerHTML = message;
  }
}

function showExportStatus(message, type = '') {
  const el = document.getElementById('est');
  if (el) {
    el.className = 'smsg ' + type;
    el.innerHTML = message;
  }
}

function showToast(message, type = 'success', duration = 3000) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = 'toast ' + type;
  toast.innerHTML = message;
  
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.remove();
  }, duration);
}

// ═══════════════════════════════════════════════════════════════
// INITIALIZATION
// ═══════════════════════════════════════════════════════════════

function init() {
  initReciters();
  initThemes();
  initColors();
  initVideos();
  initEventListeners();
  
  if (navigator.share) {
    const shb = document.getElementById('shb');
    if (shb) shb.style.display = '';
  }
  
  frame('corners');
  spawnParticles();
  requestAnimationFrame(() => ratio('9/16'));
}

function initReciters() {
  const sel = document.getElementById('ira');
  if (!sel) return;
  
  RECITERS.forEach(r => {
    const o = document.createElement('option');
    o.value = r.id;
    o.textContent = r.n;
    sel.appendChild(o);
  });
}

function initThemes() {
  const tg = document.getElementById('thg');
  if (!tg) return;
  
  THEMES.forEach(t => {
    const c = document.createElement('div');
    c.className = 'thc' + (t.id === 'gold' ? ' active' : '');
    c.dataset.theme = t.id;
    c.innerHTML = `<div class="sw" style="background:${t.s}"></div>${t.n}`;
    c.onclick = () => theme(t.id);
    tg.appendChild(c);
  });
}

function initColors() {
  const cg = document.getElementById('cd');
  if (!cg) return;
  
  BGCOLORS.forEach((c, i) => {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.style.background = c.b;
    d.title = c.n;
    d.dataset.i = i;
    d.onclick = () => bgColor(i);
    cg.appendChild(d);
  });
}

function initVideos() {
  const vg = document.getElementById('vc');
  if (!vg) return;
  
  VIDEOS.forEach((v, i) => {
    const c = document.createElement('div');
    c.className = 'chip' + (i === 0 ? ' active' : '');
    c.dataset.i = i;
    c.textContent = v.n;
    c.onclick = () => bgVideo(i);
    vg.appendChild(c);
  });
}

function initEventListeners() {
  // Tab buttons
  document.querySelectorAll('.tbtn').forEach(btn => {
    btn.addEventListener('click', () => tab(btn.dataset.tab));
  });
  
  // Mode toggle
  document.querySelectorAll('[data-mode]').forEach(btn => {
    btn.addEventListener('click', () => mode(btn.dataset.mode));
  });
  
  // Ratio chips
  document.querySelectorAll('[data-ratio]').forEach(chip => {
    chip.addEventListener('click', () => ratio(chip.dataset.ratio));
  });
  
  // Frame chips
  document.querySelectorAll('[data-frame]').forEach(fc => {
    fc.addEventListener('click', () => frame(fc.dataset.frame));
  });
  
  // Background type
  document.querySelectorAll('[data-bgtype]').forEach(btn => {
    btn.addEventListener('click', () => bgType(btn.dataset.bgtype));
  });
  
  // Font size
  document.querySelectorAll('[data-fsize]').forEach(btn => {
    btn.addEventListener('click', () => fontSize(btn.dataset.fsize));
  });
  
  // Font family
  document.querySelectorAll('[data-font]').forEach(chip => {
    chip.addEventListener('click', () => font(chip.dataset.font));
  });
  
  // Main buttons
  const lb = document.getElementById('lb');
  if (lb) lb.addEventListener('click', load);
  
  const randBtn = document.getElementById('rand-btn');
  if (randBtn) randBtn.addEventListener('click', random);
  
  const randBtn2 = document.getElementById('rand-btn2');
  if (randBtn2) randBtn2.addEventListener('click', random);
  
  const refreshBtn = document.getElementById('refresh-btn');
  if (refreshBtn) refreshBtn.addEventListener('click', load);
  
  const dlb = document.getElementById('dlb');
  if (dlb) dlb.addEventListener('click', downloadPNG);
  
  const dlb2 = document.getElementById('dlb2');
  if (dlb2) dlb2.addEventListener('click', downloadPNG);
  
  const cpb = document.getElementById('cpb');
  if (cpb) cpb.addEventListener('click', copyText);
  
  const cpb2 = document.getElementById('cpb2');
  if (cpb2) cpb2.addEventListener('click', copyText);
  
  const shb = document.getElementById('shb');
  if (shb) shb.addEventListener('click', share);
  
  // Input listeners
  const is = document.getElementById('is');
  if (is) is.addEventListener('input', (e) => hintSurah(e.target.value));
  
  const ira = document.getElementById('ira');
  if (ira) ira.addEventListener('change', syncReciterName);
  
  const iwm = document.getElementById('iwm');
  if (iwm) iwm.addEventListener('input', (e) => updateWatermark(e.target.value));
  
  const icap = document.getElementById('icap');
  if (icap) icap.addEventListener('input', (e) => updateCaption(e.target.value));
  
  const tssl = document.getElementById('tssl');
  if (tssl) tssl.addEventListener('input', (e) => translationSize(e.target.value));
  
  const ovsl = document.getElementById('ovsl');
  if (ovsl) ovsl.addEventListener('input', (e) => overlay(e.target.value));
  
  // Effect toggles
  const swp = document.getElementById('swp');
  if (swp) swp.addEventListener('change', (e) => effect('particles', e.target.checked));
  
  const swv = document.getElementById('swv');
  if (swv) swv.addEventListener('change', (e) => effect('vignette', e.target.checked));
  
  const swg = document.getElementById('swg');
  if (swg) swg.addEventListener('change', (e) => effect('grid', e.target.checked));
  
  const swb = document.getElementById('swb');
  if (swb) swb.addEventListener('change', updateBismillah);
  
  // Keyboard shortcuts
  document.addEventListener('keydown', handleKeyboard);
  
  // Resize handler
  window.addEventListener('resize', () => ratio(state.ratio));
}

// ═══════════════════════════════════════════════════════════════
// TAB NAVIGATION
// ═══════════════════════════════════════════════════════════════

function tab(name) {
  document.querySelectorAll('.tbtn').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === name);
  });
  document.querySelectorAll('.tpanel').forEach(p => {
    p.classList.toggle('active', p.id === 'p-' + name);
  });
}

// ═══════════════════════════════════════════════════════════════
// DATA FETCHING
// ═══════════════════════════════════════════════════════════════

async function load() {
  const s = parseInt(document.getElementById('is').value);
  const rec = document.getElementById('ira').value;
  const tr = document.getElementById('itr').value;
  
  if (!s || s < 1 || s > 114) {
    showStatus('⚠ رقم السورة يجب أن يكون بين 1 و 114', 'err');
    showToast('⚠ رقم السورة يجب أن يكون بين 1 و 114', 'error');
    return;
  }
  
  let a1, a2;
  if (state.mode === 'single') {
    a1 = a2 = parseInt(document.getElementById('ia').value);
    if (!a1 || a1 < 1) {
      showStatus('⚠ أدخل رقم الآية', 'err');
      showToast('⚠ أدخل رقم الآية', 'error');
      return;
    }
  } else {
    a1 = parseInt(document.getElementById('i1').value);
    a2 = parseInt(document.getElementById('i2').value);
    if (!a1 || !a2 || a1 > a2 || a2 - a1 > 5) {
      showStatus('⚠ نطاق غير صالح (الحد الأقصى 6 آيات)', 'err');
      showToast('⚠ نطاق غير صالح (الحد الأقصى 6 آيات)', 'error');
      return;
    }
  }
  
  const btn = document.getElementById('lb');
  const origText = btn.innerHTML;
  btn.innerHTML = '<span class="spin"></span> جارٍ التحميل...';
  btn.disabled = true;
  showStatus('<span class="spin"></span> جارٍ الجلب...', 'ld');
  showToast('<span class="spin"></span> جارٍ تحميل الآية...', 'loading');
  
  try {
    let txt = '', trt = '', sn = '', sne = '', tot = 0, aud = '';
    const eds = tr === 'none' ? rec : `${rec},${tr}`;
    
    for (let i = a1; i <= a2; i++) {
      const r = await fetch(`https://api.alquran.cloud/v1/ayah/${s}:${i}/editions/${eds}`);
      const d = await r.json();
      if (d.code !== 200) throw new Error(d.status || 'API Error');
      
      const arr = d.data;
      const ar = Array.isArray(arr) ? arr[0] : arr;
      const trk = Array.isArray(arr) && arr.length > 1 ? arr[1] : null;
      
      txt += ar.text + ' ﴿' + toArabicNumbers(ar.numberInSurah) + '﴾ ';
      if (trk) trt += trk.text + ' ';
      
      if (i === a1) {
        sn = ar.surah.name;
        sne = ar.surah.englishName;
        tot = ar.surah.numberOfAyahs;
        aud = ar.audio;
      }
    }
    
    Object.assign(state, {
      text: txt.trim(),
      translation: trt.trim(),
      surahName: sn,
      surahNameEn: sne,
      totalAyahs: tot,
      a1, a2,
      audio: aud,
      loaded: true,
      surah: s
    });
    
    render();
    enableExport();
    updateStats();
    
    const ap = document.getElementById('ap');
    if (ap) {
      ap.src = aud;
      ap.load();
    }
    
    const ab = document.getElementById('ab');
    if (ab) ab.style.display = '';
    
    setTimeout(() => {
      if (ap) ap.play().catch(() => {});
    }, 300);
    
    showStatus(`✓ تم تحميل ${sn} — آية ${a1}${a1 !== a2 ? '–' + a2 : ''} (${tot} آية)`, 'ok');
    showToast(`✓ تم تحميل ${sn}`, 'success');
    
  } catch (e) {
    showStatus('✗ ' + e.message, 'err');
    showToast('✗ ' + e.message, 'error');
  } finally {
    btn.innerHTML = origText;
    btn.disabled = false;
  }
}

// ═══════════════════════════════════════════════════════════════
// RENDERING
// ═══════════════════════════════════════════════════════════════

function render() {
  if (!state.loaded) return;
  
  const rt = document.getElementById('rt');
  rt.className = '';
  rt.innerHTML = state.text;
  
  const len = state.text.length;
  const fs = {
    auto: len > 300 ? '13px' : len > 180 ? '16px' : len > 90 ? '19px' : '22px',
    s: '14px',
    m: '18px',
    l: '22px'
  }[state.fontSize];
  
  rt.style.fontSize = fs;
  rt.style.fontFamily = `'${state.font}', serif`;
  
  const rtr = document.getElementById('rtr');
  if (state.translation) {
    rtr.textContent = state.translation;
    rtr.style.display = '';
    rtr.style.fontSize = state.translationSize + 'px';
    rtr.style.direction = state.translation.match(/[\u0600-\u06FF]/) ? 'rtl' : 'ltr';
  } else {
    rtr.style.display = 'none';
  }
  
  const rcap = document.getElementById('rcap');
  if (state.caption) {
    rcap.textContent = state.caption;
    rcap.style.display = '';
  } else {
    rcap.style.display = 'none';
  }
  
  const irn = document.getElementById('irn');
  document.getElementById('rrn').textContent = irn ? irn.value || 'القارئ' : 'القارئ';
  document.getElementById('rsn').textContent = state.surahName;
  document.getElementById('rar').textContent = state.a1 === state.a2 
    ? `آية : ${state.a1}` 
    : `الآيات : ${state.a1}–${state.a2}`;
  
  updateBismillah();
  updateWatermark(state.watermark);
  applyBackground();
  
  if (state.particles) spawnParticles();
  else document.getElementById('rpa').innerHTML = '';
}

// ═══════════════════════════════════════════════════════════════
// BACKGROUND
// ═══════════════════════════════════════════════════════════════

function applyBackground() {
  const bg = document.getElementById('rb');
  const v = document.getElementById('rv');
  const o = document.getElementById('ro');
  
  if (state.bgType === 'color') {
    bg.style.display = '';
    bg.style.background = BGCOLORS[state.bgColorIndex].b;
    v.style.display = 'none';
    o.style.display = 'none';
    if (!v.paused) {
      v.pause();
      v.src = '';
    }
  } else {
    bg.style.display = 'none';
    v.style.display = '';
    o.style.display = '';
    const src = VIDEOS[state.bgVideoIndex].u;
    if (v.getAttribute('data-src') !== src) {
      v.setAttribute('data-src', src);
      v.src = src;
      v.load();
      v.play().catch(() => {});
    }
  }
}

function bgType(t) {
  state.bgType = t;
  document.querySelectorAll('[data-bgtype]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.bgtype === t);
  });
  document.getElementById('bcp').style.display = t === 'color' ? '' : 'none';
  document.getElementById('bvp').style.display = t === 'video' ? '' : 'none';
  applyBackground();
}

function bgColor(i) {
  state.bgColorIndex = i;
  document.querySelectorAll('#cd .dot').forEach((d, j) => {
    d.classList.toggle('active', j === i);
  });
  applyBackground();
}

function bgVideo(i) {
  state.bgVideoIndex = i;
  document.querySelectorAll('#vc .chip').forEach((c, j) => {
    c.classList.toggle('active', j === i);
  });
  state.bgType = 'video';
  document.getElementById('rv').setAttribute('data-src', '');
  applyBackground();
}

function overlay(v) {
  document.getElementById('ovv').textContent = v + '%';
  document.getElementById('ro').style.background = `rgba(0,0,0,${v/100})`;
}

// ═══════════════════════════════════════════════════════════════
// THEME & STYLING
// ═══════════════════════════════════════════════════════════════

function theme(id) {
  state.theme = id;
  document.getElementById('reel').dataset.theme = id;
  document.querySelectorAll('.thc').forEach(c => {
    c.classList.toggle('active', c.dataset.theme === id);
  });
}

function frame(f) {
  state.frame = f;
  document.querySelectorAll('[data-frame]').forEach(c => {
    c.classList.toggle('active', c.dataset.frame === f);
  });
  
  const reel = document.getElementById('reel');
  const fr = document.getElementById('rframe');
  reel.classList.remove('fl');
  fr.innerHTML = '';
  
  if (f === 'corners') {
    const mk = (pos, tf) => `<div style="position:absolute;${pos};width:26px;height:26px;transform:${tf};opacity:.4"><svg viewBox="0 0 28 28" fill="none"><path d="M28 2L2 2L2 28" stroke="var(--gold)" stroke-width="1.5" stroke-linecap="round"/><circle cx="2" cy="2" r="2" fill="var(--gold)"/></svg></div>`;
    fr.innerHTML = mk('top:11px;right:11px', 'none') + 
                   mk('top:11px;left:11px', 'scaleX(-1)') + 
                   mk('bottom:11px;right:11px', 'scaleY(-1)') + 
                   mk('bottom:11px;left:11px', 'scale(-1)');
  } else if (f === 'lines') {
    reel.classList.add('fl');
  } else if (f === 'arch') {
    fr.innerHTML = `<svg style="position:absolute;top:0;left:0;width:100%;height:42%;opacity:.22;overflow:visible" viewBox="0 0 200 100" preserveAspectRatio="none"><path d="M18,100 Q100,-22 182,100" stroke="var(--gold)" stroke-width=".8" fill="none"/><path d="M28,100 Q100,-10 172,100" stroke="var(--gold)" stroke-width=".4" fill="none" opacity=".5"/></svg><svg style="position:absolute;bottom:0;left:0;width:100%;height:42%;opacity:.22;overflow:visible;transform:rotate(180deg)" viewBox="0 0 200 100" preserveAspectRatio="none"><path d="M18,100 Q100,-22 182,100" stroke="var(--gold)" stroke-width=".8" fill="none"/></svg>`;
  }
}

function ratio(r) {
  state.ratio = r;
  document.querySelectorAll('[data-ratio]').forEach(c => {
    c.classList.toggle('active', c.dataset.ratio === r);
  });
  
  const reel = document.getElementById('reel');
  const pv = document.querySelector('.pv');
  const sw = Math.max(pv.clientWidth - 60, 220);
  const sh = Math.max(pv.clientHeight - 180, 300);
  
  let w, h;
  if (r === '9/16') {
    w = Math.min(sw, 340);
    h = w * 16 / 9;
    if (h > sh) { h = sh; w = h * 9 / 16; }
  } else if (r === '1/1') {
    w = h = Math.min(sw, sh, 390);
  } else {
    w = Math.min(sw, 360);
    h = w * 5 / 4;
    if (h > sh) { h = sh; w = h * 4 / 5; }
  }
  
  reel.style.width = Math.round(w) + 'px';
  reel.style.height = Math.round(h) + 'px';
}

// ═══════════════════════════════════════════════════════════════
// EFFECTS
// ═══════════════════════════════════════════════════════════════

function effect(k, v) {
  if (k === 'particles') {
    state.particles = v;
    v ? spawnParticles() : document.getElementById('rpa').innerHTML = '';
  }
  if (k === 'vignette') {
    state.vignette = v;
    document.getElementById('rvi').style.display = v ? '' : 'none';
  }
  if (k === 'grid') {
    state.grid = v;
    document.getElementById('rg').style.display = v ? '' : 'none';
  }
}

function spawnParticles() {
  const c = document.getElementById('rpa');
  c.innerHTML = '';
  const colors = ['rgba(201,168,76,.5)', 'rgba(240,208,128,.35)', 'rgba(255,255,255,.25)'];
  
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'pt';
    const s = Math.random() * 3 + 1;
    p.style.cssText = `width:${s}px;height:${s}px;left:${Math.random()*100}%;background:${colors[Math.floor(Math.random()*3)]};animation-duration:${4+Math.random()*8}s;animation-delay:${Math.random()*8}s`;
    c.appendChild(p);
  }
}

// ═══════════════════════════════════════════════════════════════
// TEXT SETTINGS
// ═══════════════════════════════════════════════════════════════

function mode(m) {
  state.mode = m;
  document.querySelectorAll('[data-mode]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === m);
  });
  document.getElementById('sf').style.display = m === 'single' ? '' : 'none';
  document.getElementById('rf').style.display = m === 'range' ? '' : 'none';
}

function fontSize(k) {
  state.fontSize = k;
  document.querySelectorAll('[data-fsize]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.fsize === k);
  });
  if (state.loaded) render();
}

function font(f) {
  state.font = f;
  document.querySelectorAll('[data-font]').forEach(c => {
    c.classList.toggle('active', c.dataset.font === f);
  });
  if (state.loaded) {
    document.getElementById('rt').style.fontFamily = `'${f}', serif`;
  }
}

function translationSize(v) {
  state.translationSize = parseInt(v);
  document.getElementById('tsv').textContent = v + 'px';
  document.getElementById('rtr').style.fontSize = v + 'px';
}

function updateWatermark(v) {
  state.watermark = v;
  document.getElementById('rwm').textContent = v;
}

function updateCaption(v) {
  state.caption = v;
  const el = document.getElementById('rcap');
  if (v) {
    el.textContent = v;
    el.style.display = '';
  } else {
    el.style.display = 'none';
  }
}

function hintSurah(v) {
  const n = parseInt(v);
  const el = document.getElementById('sh');
  el.textContent = (n >= 1 && n <= 114) ? SURAH_NAMES[n - 1] : '';
}

function updateBismillah() {
  const sw = document.getElementById('swb');
  const bis = document.getElementById('rbis');
  const s = parseInt(document.getElementById('is').value);
  
  bis.textContent = (sw && sw.checked && state.loaded && s !== 1 && s !== 9 && state.a1 === 1)
    ? 'بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ'
    : '';
}

function syncReciterName() {
  const id = document.getElementById('ira').value;
  const r = RECITERS.find(x => x.id === id);
  if (r) document.getElementById('irn').value = r.n;
}

// ═══════════════════════════════════════════════════════════════
// EXPORT
// ═══════════════════════════════════════════════════════════════

function enableExport() {
  ['dlb', 'cpb', 'dlb2', 'cpb2'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.disabled = false;
  });
}

function updateStats() {
  document.getElementById('es1').textContent = state.surahName || '—';
  document.getElementById('es2').textContent = state.a1 === state.a2 ? state.a1 : `${state.a1}–${state.a2}`;
  document.getElementById('es3').textContent = state.text.split(/\s+/).filter(Boolean).length;
  document.getElementById('es4').textContent = state.text.replace(/\s/g, '').length;
  document.getElementById('is').innerHTML = `📖 <strong>${state.surahName}</strong> — ${state.surahNameEn}<br>آية ${state.a1}${state.a1 !== state.a2 ? '–' + state.a2 : ''} من <strong>${state.totalAyahs}</strong> آية`;
}

async function downloadPNG() {
  if (!state.loaded) return;
  
  const btn = document.getElementById('dlb');
  const origText = btn.innerHTML;
  btn.innerHTML = '<span class="spin"></span> جارٍ الإنشاء...';
  btn.disabled = true;
  showExportStatus('<span class="spin"></span> يُنشئ الصورة...', 'ld');
  showToast('<span class="spin"></span> جارٍ إنشاء الصورة...', 'loading');
  
  try {
    const c = await html2canvas(document.getElementById('reel'), {
      scale: 3,
      useCORS: true,
      allowTaint: true,
      backgroundColor: null,
      logging: false,
      ignoreElements: el => el.tagName === 'VIDEO'
    });
    
    const a = document.createElement('a');
    a.download = `quran-${state.surahName}-${state.a1}.png`;
    a.href = c.toDataURL('image/png', 1);
    a.click();
    
    showExportStatus('✓ تم الحفظ بنجاح!', 'ok');
    showToast('✓ تم تحميل الصورة بنجاح!', 'success');
  } catch (e) {
    showExportStatus('✗ فشل إنشاء الصورة', 'err');
    showToast('✗ فشل إنشاء الصورة', 'error');
  } finally {
    btn.innerHTML = origText;
    btn.disabled = false;
  }
}

function copyText() {
  if (!state.text) return;
  
  const t = state.text + (state.surahName ? `\n﴿${state.surahName} — آية ${state.a1}﴾` : '');
  
  navigator.clipboard.writeText(t).then(() => {
    showToast('✓ تم نسخ النص', 'success');
  }).catch(() => {
    const ta = document.createElement('textarea');
    ta.value = t;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('✓ تم نسخ النص', 'success');
  });
}

async function share() {
  if (!navigator.share || !state.loaded) return;
  try {
    await navigator.share({
      title: 'آية قرآنية',
      text: state.text + '\n— ' + state.surahName
    });
  } catch (e) {}
}

// ═══════════════════════════════════════════════════════════════
// KEYBOARD SHORTCUTS
// ═══════════════════════════════════════════════════════════════

function handleKeyboard(e) {
  if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
  
  if (e.key === 'Enter') load();
  if (e.key === 'r' || e.key === 'R') random();
  if ((e.key === 'd' || e.key === 'D') && state.loaded) downloadPNG();
  if (e.key === 'c' || e.key === 'C') copyText();
}

async function random() {
  const si = Math.floor(Math.random() * 114);
  const s = si + 1;
  const a = Math.floor(Math.random() * AYAH_COUNTS[si]) + 1;
  
  document.getElementById('is').value = s;
  document.getElementById('ia').value = a;
  hintSurah(s);
  mode('single');
  await load();
}

// ═══════════════════════════════════════════════════════════════
// START
// ═══════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', init);
