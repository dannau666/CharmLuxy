// CharmLuxy Pro — Main Application Engine (5A)

let soundEnabled = true;

function playTone(type = 'pop') {
  if (!soundEnabled) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'pop') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(780, ctx.currentTime + 0.09);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } else if (type === 'reward') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.setValueAtTime(660, ctx.currentTime + 0.09);
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.11, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.34);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    }
  } catch (_) {}
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  const btn = document.getElementById('soundBtn');
  if (btn) btn.textContent = `SFX: ${soundEnabled ? 'ON' : 'OFF'}`;
  showToast(soundEnabled ? 'Efek suara aktif' : 'Efek suara dimatikan');
}

const canvas = document.getElementById('fxCanvas');
const c2d = canvas ? canvas.getContext('2d') : null;
let particles = [];

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function spawnConfetti(x = window.innerWidth / 2, y = window.innerHeight / 2, count = 34) {
  if (!c2d) return;
  const colors = ['#34d399', '#fbbf24', '#22d3ee', '#a78bfa'];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const speed = 2.5 + Math.random() * 5.5;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      size: 4 + Math.random() * 4,
      color: colors[i % colors.length],
      alpha: 1,
      decay: 0.018 + Math.random() * 0.015
    });
  }
}

function loopParticles() {
  if (c2d && canvas) {
    c2d.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter(p => p.alpha > 0.02);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.14;
      p.alpha -= p.decay;
      c2d.save();
      c2d.globalAlpha = Math.max(0, p.alpha);
      c2d.fillStyle = p.color;
      c2d.beginPath();
      c2d.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      c2d.fill();
      c2d.restore();
    }
  }
  requestAnimationFrame(loopParticles);
}
loopParticles();

const QUESTS = [
  { id: 1, cat: 'Looks', title: 'Basic Skincare (Wash + Moisturizer + Sunscreen)', xp: 35, gems: 10 },
  { id: 2, cat: 'Looks', title: 'Rapikan Rambut, Alis/Jenggot, Kuku & Cek Fit Baju', xp: 30, gems: 10 },
  { id: 3, cat: 'Adab', title: 'Sapa Ramah, Kontak Mata Wajar & Dengarkan Penuh Tanpa Memotong', xp: 35, gems: 12 },
  { id: 4, cat: 'Adab', title: 'Ucapkan Terima Kasih / Maaf Tulus & Jaga Nada Bicara Tenang', xp: 30, gems: 10 },
  { id: 5, cat: 'Money', title: 'Catat Seluruh Pengeluaran Hari Ini & Hindari Belanja Impulsif', xp: 40, gems: 15 },
  { id: 6, cat: 'Money', title: 'Latihan Skill Bernilai / Belajar Topik Produktif 30 Menit', xp: 40, gems: 15 },
  { id: 7, cat: 'Life', title: 'Latihan Postur Tegak + Gerak Fisik / Olahraga Ringan', xp: 35, gems: 12 },
  { id: 8, cat: 'Life', title: 'Tidur Cukup 7–8 Jam & Jauhkan HP 30 Menit Sebelum Tidur', xp: 35, gems: 12 },
];

const RANKS = [
  { name: 'Novice', minXP: 0 },
  { name: 'Disciplined', minXP: 180 },
  { name: 'Composed', minXP: 450 },
  { name: 'Sharp Builder', minXP: 850 },
  { name: 'Mastery Tier', minXP: 1400 },
];

const VAULT_ITEMS = [
  { id: 'v_adab', title: 'Title: Adab & Ketenangan', cost: 40, desc: 'Menampilkan title khusus di HUD atas.' },
  { id: 'v_money', title: 'Title: Value Builder', cost: 70, desc: 'Menandakan fokus pada skill & disiplin finansial.' },
  { id: 'v_sovereign', title: 'Title: Balanced Sovereign', cost: 110, desc: 'Simbol keseimbangan looks, adab, uang & hidup.' },
];

const ROADMAP_PHASES = [
  { phase: 'Hari 1–7', name: 'Fase 1: Fondasi & Kebersihan', focus: 'Skincare dasar, tidur teratur, air putih, dan mulai catat uang masuk/keluar.', bonus: '+25 Gems di Hari ke-7' },
  { phase: 'Hari 8–14', name: 'Fase 2: Grooming & Adab Harian', focus: 'Potongan rambut/grooming rapi, postur tegak, dan melatih adab komunikasi.', bonus: '+30 Gems di Hari ke-14' },
  { phase: 'Hari 15–21', name: 'Fase 3: Skill & Moneymaxxing', focus: 'Fokus pada 1 skill bernilai, kurangi distraksi/scrolling, dan bangun tabungan rutin.', bonus: '+35 Gems di Hari ke-21' },
  { phase: 'Hari 22–30', name: 'Fase 4: Lifemaxxing & Evaluasi', focus: 'Rapikan wardrobe (fit & warna), jaga ritme latihan fisik, lalu evaluasi progres 30 hari.', bonus: '+50 Gems di Hari ke-30' },
];

const QUICK_QNA = [
  {
    q: 'Gimana cara moneymaxxing yang realistis dan aman?',
    a: 'Fokus ke dua sisi: (1) tingkatkan kapasitas diri lewat skill yang dicari pasar/kerja, dan (2) kelola arus kas dengan mencatat pengeluaran, menghindari utang konsumtif, serta menyisihkan dana darurat/tabungan secara rutin.'
  },
  {
    q: 'Kenapa adab dan perilaku sepenting looks?',
    a: 'Penampilan yang rapi memberi kesan awal yang baik (halo effect), tetapi sikap hormat, empati, konsistensi, dan kontrol emosi menentukan apakah orang ingin mempercayai dan menghormatimu dalam jangka panjang.'
  },
  {
    q: 'Apa inti lifemaxxing biar nggak burn out?',
    a: 'Lifemaxxing bukan berarti memaksakan diri 100% setiap jam sampai tumbang, melainkan merapikan kesehatan fisik, tidur, fokus kerja/belajar, relasi sehat, dan keuangan agar hidup berjalan seimbang.'
  }
];

function safeParse(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
}

let state = {
  doneQuests: safeParse('clx_doneQuests', []),
  xp: Number(localStorage.getItem('clx_xp') || '0'),
  gems: Number(localStorage.getItem('clx_gems') || '20'),
  streak: Number(localStorage.getItem('clx_streak') || '0'),
  crateClaimed: localStorage.getItem('clx_crateClaimed') === 'true',
  unlockedVault: safeParse('clx_vault', []),
  activeTitle: localStorage.getItem('clx_title') || 'Seeker',
  doneDays: safeParse('clx_days', []),
  learnedBooks: safeParse('clx_books', []),
  checkedMoney: safeParse('clx_money', []),
  qna: safeParse('clx_qna', QUICK_QNA),
  questFilter: 'All',
  bookFilter: 'All'
};

function persist() {
  try {
    localStorage.setItem('clx_doneQuests', JSON.stringify(state.doneQuests));
    localStorage.setItem('clx_xp', String(state.xp));
    localStorage.setItem('clx_gems', String(state.gems));
    localStorage.setItem('clx_streak', String(state.streak));
    localStorage.setItem('clx_crateClaimed', String(state.crateClaimed));
    localStorage.setItem('clx_vault', JSON.stringify(state.unlockedVault));
    localStorage.setItem('clx_title', state.activeTitle);
    localStorage.setItem('clx_days', JSON.stringify(state.doneDays));
    localStorage.setItem('clx_books', JSON.stringify(state.learnedBooks));
    localStorage.setItem('clx_money', JSON.stringify(state.checkedMoney));
    localStorage.setItem('clx_qna', JSON.stringify(state.qna));
  } catch (_) {}
  renderHUD();
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(window._tTimer);
  window._tTimer = setTimeout(() => t.classList.add('hidden'), 2400);
}

function openRewardModal(title, desc, itemsText) {
  playTone('reward');
  spawnConfetti(window.innerWidth / 2, window.innerHeight / 2, 42);
  document.getElementById('rewardTitle').textContent = title;
  document.getElementById('rewardDesc').textContent = desc;
  document.getElementById('rewardItems').innerHTML = itemsText;
  document.getElementById('rewardModal').classList.remove('hidden');
}

function closeRewardModal() {
  document.getElementById('rewardModal').classList.add('hidden');
}

function getRank(xp) {
  let cur = RANKS[0];
  let nxt = null;
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].minXP) {
      cur = RANKS[i];
      nxt = RANKS[i + 1] || null;
    }
  }
  if (!nxt) return { name: cur.name, nextName: 'MAX', pct: 100 };
  const pct = Math.min(100, Math.max(0, Math.round(((xp - cur.minXP) / (nxt.minXP - cur.minXP)) * 100)));
  return { name: cur.name, nextName: nxt.name, pct };
}

function renderHUD() {
  const r = getRank(state.xp);
  document.getElementById('hudXP').textContent = `${state.xp}`;
  document.getElementById('hudGems').textContent = `${state.gems} 💎`;
  document.getElementById('hudStreak').textContent = `${state.streak}d`;
  document.getElementById('hudDays').textContent = `${state.doneDays.length}/30`;
  document.getElementById('rankPill').textContent = `Rank: ${r.name}`;
  document.getElementById('titlePill').textContent = `Title: ${state.activeTitle}`;
  document.getElementById('xpProgressLabel').textContent = `Rank ${r.name} → ${r.nextName}`;
  document.getElementById('xpProgressPct').textContent = `${r.pct}%`;
  document.getElementById('xpBar').style.width = `${r.pct}%`;
  document.getElementById('vaultGemCount').textContent = `${state.gems} 💎`;

  const eligible = state.doneQuests.length >= 3;
  const btn = document.getElementById('claimCrateBtn');
  const badge = document.getElementById('crateStatusBadge');
  const hint = document.getElementById('crateHint');

  if (state.crateClaimed) {
    badge.textContent = 'Sudah Diklaim';
    badge.className = 'px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300';
    hint.textContent = 'Reward crate hari ini sudah kamu ambil. Lanjut jaga konsistensi besok!';
    btn.textContent = 'Terklaim ✓';
    btn.disabled = true;
    btn.className = 'shrink-0 px-5 py-3 rounded-2xl font-extrabold text-xs sm:text-sm bg-slate-900 text-emerald-400 border border-emerald-500/30 cursor-default';
  } else if (eligible) {
    badge.textContent = 'Siap Dibuka!';
    badge.className = 'px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-300';
    hint.textContent = `Kamu sudah menyelesaikan ${state.doneQuests.length} misi! Klik tombol di samping untuk klaim hadiah.`;
    btn.textContent = 'Buka Crate Sekarang';
    btn.disabled = false;
    btn.className = 'shrink-0 px-5 py-3 rounded-2xl font-extrabold text-xs sm:text-sm bg-gradient-to-r from-amber-300 to-emerald-400 text-slate-950 hover:brightness-105 transition cursor-pointer shadow-lg';
  } else {
    badge.textContent = `Progres ${state.doneQuests.length}/3 Misi`;
    badge.className = 'px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300';
    hint.textContent = `Selesaikan ${3 - state.doneQuests.length} misi lagi hari ini untuk membuka Reward Crate.`;
    btn.textContent = 'Buka Crate';
    btn.disabled = true;
    btn.className = 'shrink-0 px-5 py-3 rounded-2xl font-extrabold text-xs sm:text-sm bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed';
  }
}

function switchTab(tab) {
  playTone('pop');
  ['quests', 'roadmap', 'money', 'halo', 'books', 'qna'].forEach(t => {
    const sec = document.getElementById(`tab-${t}`);
    const btn = document.getElementById(`nav-${t}`);
    if (sec) sec.classList.toggle('hidden', t !== tab);
    if (btn) {
      btn.className = t === tab
        ? 'py-2.5 px-3 rounded-xl text-xs font-extrabold bg-gradient-to-r from-emerald-400 to-teal-300 text-slate-950 transition cursor-pointer'
        : 'py-2.5 px-3 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition cursor-pointer';
    }
  });
  if (tab === 'halo') updateHaloSim();
}
// CharmLuxy Pro — Main Application Engine (5B-1: Quests & Vault)

function renderQuestFilters() {
  const cats = ['All', 'Looks', 'Adab', 'Money', 'Life'];
  document.getElementById('categoryFilters').innerHTML = cats.map(c => `
    <button onclick="setQuestFilter('${c}')" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
      state.questFilter === c
        ? 'bg-emerald-400 text-slate-950 border-emerald-300'
        : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
    }">${c}</button>
  `).join('');
}

function setQuestFilter(c) {
  playTone('pop');
  state.questFilter = c;
  renderQuestFilters();
  renderQuests();
}

function toggleQuest(id, ev) {
  const q = QUESTS.find(item => item.id === id);
  if (!q) return;
  const done = state.doneQuests.includes(id);
  if (done) {
    state.doneQuests = state.doneQuests.filter(x => x !== id);
    state.xp = Math.max(0, state.xp - q.xp);
    state.gems = Math.max(0, state.gems - q.gems);
    showToast(`Misi dibatalkan (-${q.xp} XP, -${q.gems} Gems)`);
  } else {
    playTone('pop');
    state.doneQuests.push(id);
    state.xp += q.xp;
    state.gems += q.gems;
    if (ev) spawnConfetti(ev.clientX, ev.clientY, 16);
    showToast(`+${q.xp} XP & +${q.gems} Gems • ${q.cat}`);
  }
  persist();
  renderQuests();
}

function completeVisibleQuests() {
  const list = state.questFilter === 'All' ? QUESTS : QUESTS.filter(q => q.cat === state.questFilter);
  let addXP = 0, addGems = 0, addedCount = 0;
  list.forEach(q => {
    if (!state.doneQuests.includes(q.id)) {
      state.doneQuests.push(q.id);
      addXP += q.xp;
      addGems += q.gems;
      addedCount++;
    }
  });
  if (addedCount > 0) {
    playTone('reward');
    spawnConfetti(window.innerWidth / 2, window.innerHeight * 0.45, 30);
    state.xp += addXP;
    state.gems += addGems;
    persist();
    renderQuests();
    showToast(`Selesai ${addedCount} misi! +${addXP} XP & +${addGems} Gems`);
  } else {
    showToast('Semua misi pada filter ini sudah selesai');
  }
}

function resetDayQuests() {
  state.doneQuests = [];
  state.crateClaimed = false;
  persist();
  renderQuests();
  showToast('Misi harian & crate direset untuk hari baru');
}

function claimDailyCrate() {
  if (state.crateClaimed || state.doneQuests.length < 3) return;
  state.crateClaimed = true;
  state.streak += 1;
  const bonusGems = 25;
  const bonusXP = 50;
  state.gems += bonusGems;
  state.xp += bonusXP;
  persist();
  openRewardModal(
    'Daily Mastery Crate Dibuka!',
    `Streak kamu kini ${state.streak} hari. Terus jaga ritme looks, adab, uang & hidupmu!`,
    `<p class="text-amber-300 font-bold">+${bonusXP} Bonus XP</p>
     <p class="text-cyan-300 font-bold">+${bonusGems} Bonus Gems</p>
     <p class="text-orange-300 font-bold">Streak: ${state.streak} Hari</p>`
  );
}

function renderQuests() {
  const tagColors = {
    Looks: 'bg-emerald-400/15 text-emerald-300 border-emerald-400/30',
    Adab: 'bg-amber-400/15 text-amber-300 border-amber-400/30',
    Money: 'bg-cyan-400/15 text-cyan-300 border-cyan-400/30',
    Life: 'bg-purple-400/15 text-purple-300 border-purple-400/30',
  };
  const items = state.questFilter === 'All' ? QUESTS : QUESTS.filter(q => q.cat === state.questFilter);
  document.getElementById('questContainer').innerHTML = items.map(q => {
    const done = state.doneQuests.includes(q.id);
    return `
      <div onclick="toggleQuest(${q.id}, event)" class="glass-panel p-4 rounded-2xl border transition cursor-pointer flex items-start justify-between gap-3 ${
        done ? 'border-emerald-400/50 bg-emerald-950/20' : 'border-slate-800 hover:border-slate-700'
      }">
        <div class="flex items-start gap-3">
          <div class="mt-0.5 w-6 h-6 shrink-0 rounded-lg flex items-center justify-center border font-black text-xs ${
            done ? 'bg-emerald-400 border-emerald-400 text-slate-950' : 'border-slate-700 text-transparent'
          }">✓</div>
          <div class="space-y-1">
            <span class="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full border ${tagColors[q.cat]}">${q.cat}</span>
            <p class="text-sm leading-snug ${done ? 'line-through text-slate-500' : 'font-semibold text-slate-100'}">${q.title}</p>
          </div>
        </div>
        <div class="shrink-0 text-right space-y-1">
          <div class="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-400/10 text-emerald-300">+${q.xp} XP</div>
          <div class="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-cyan-400/10 text-cyan-300">+${q.gems} 💎</div>
        </div>
      </div>
    `;
  }).join('');
}

function renderVault() {
  document.getElementById('vaultList').innerHTML = VAULT_ITEMS.map(item => {
    const unlocked = state.unlockedVault.includes(item.id);
    const titleName = item.title.replace('Title: ', '');
    const isEquipped = state.activeTitle === titleName;
    return `
      <div class="bg-slate-950/85 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between gap-3">
        <div>
          <p class="font-bold text-sm text-white">${item.title}</p>
          <p class="text-xs text-slate-400 mt-1">${item.desc}</p>
        </div>
        ${
          unlocked
            ? `<button onclick="equipTitle('${titleName}')" class="w-full py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                isEquipped
                  ? 'bg-emerald-400 text-slate-950 border-emerald-300'
                  : 'bg-slate-900 text-emerald-300 border-emerald-500/30 hover:bg-slate-800'
              }">${isEquipped ? 'Sedang Dipakai ✓' : 'Pakai Title'}</button>`
            : `<button onclick="buyVaultItem('${item.id}')" class="w-full py-2 rounded-xl text-xs font-extrabold bg-cyan-400/15 hover:bg-cyan-400/25 text-cyan-300 border border-cyan-400/30 transition cursor-pointer">
                Buka (${item.cost} 💎)
              </button>`
        }
      </div>
    `;
  }).join('');
}

function buyVaultItem(id) {
  const item = VAULT_ITEMS.find(v => v.id === id);
  if (!item || state.unlockedVault.includes(id)) return;
  if (state.gems < item.cost) {
    showToast(`Gems belum cukup (butuh ${item.cost} 💎)`);
    return;
  }
  playTone('reward');
  spawnConfetti(window.innerWidth / 2, window.innerHeight / 2, 28);
  state.gems -= item.cost;
  state.unlockedVault.push(id);
  state.activeTitle = item.title.replace('Title: ', '');
  persist();
  renderVault();
  showToast(`${item.title} terbuka dan aktif!`);
}

function equipTitle(titleName) {
  playTone('pop');
  state.activeTitle = titleName;
  persist();
  renderVault();
  showToast(`Title aktif: ${titleName}`);
}
// CharmLuxy Pro — Main Application Engine (5B-3: Books, Q&A & Init)

function renderBookFilters() {
  const pillars = ['All', 'Looks', 'Adab', 'Money', 'Life'];
  document.getElementById('bookFilterBtns').innerHTML = pillars.map(p => `
    <button onclick="setBookFilter('${p}')" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
      state.bookFilter === p
        ? 'bg-amber-300 text-slate-950 border-amber-200'
        : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
    }">${p}</button>
  `).join('');
}

function setBookFilter(p) {
  playTone('pop');
  state.bookFilter = p;
  renderBookFilters();
  renderBooks();
}

function openBookReader(id) {
  if (typeof BOOKS_LIBRARY === 'undefined') return;
  playTone('pop');
  const book = BOOKS_LIBRARY.find(b => b.id === id);
  if (!book) return;
  const done = state.learnedBooks.includes(id);

  document.getElementById('modalBookPillar').textContent = book.pillar;
  document.getElementById('modalBookTitle').textContent = book.title;
  document.getElementById('modalBookAuthor').textContent = `Penulis / Modul: ${book.author}`;
  document.getElementById('modalBookAction').textContent = book.action;

  document.getElementById('modalBookChapters').innerHTML = book.chapters.map(ch => `
    <div class="bg-slate-950/85 border border-slate-800 rounded-2xl p-4 space-y-1.5">
      <h4 class="text-sm font-extrabold text-emerald-300">${ch.heading}</h4>
      <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${ch.body}</p>
    </div>
  `).join('');

  const btn = document.getElementById('modalCompleteBookBtn');
  btn.textContent = done ? 'Sudah Selesai Dibaca ✓' : 'Tandai Buku Selesai Dibaca (+35 XP, +15 💎)';
  btn.onclick = (ev) => completeBookFromModal(id, ev);

  document.getElementById('bookModal').classList.remove('hidden');
}

function closeBookModal() {
  document.getElementById('bookModal').classList.add('hidden');
}

function completeBookFromModal(id, ev) {
  if (state.learnedBooks.includes(id)) {
    showToast('Buku ini sudah tercatat selesai dibaca');
    return;
  }
  playTone('reward');
  state.learnedBooks.push(id);
  state.xp += 35;
  state.gems += 15;
  if (ev) spawnConfetti(ev.clientX, ev.clientY, 26);
  persist();
  renderBooks();
  document.getElementById('modalCompleteBookBtn').textContent = 'Sudah Selesai Dibaca ✓';
  showToast('Buku selesai dibaca! +35 XP & +15 Gems');
}

function renderBooks() {
  if (typeof BOOKS_LIBRARY === 'undefined') return;
  const list = state.bookFilter === 'All' ? BOOKS_LIBRARY : BOOKS_LIBRARY.filter(b => b.pillar === state.bookFilter);
  document.getElementById('booksGrid').innerHTML = list.map(b => {
    const done = state.learnedBooks.includes(b.id);
    return `
      <div class="glass-panel border border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4">
        <div class="space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span class="inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-900 text-emerald-300 border border-slate-700">${b.pillar}</span>
            <span class="text-[11px] text-slate-400">${b.chapters.length} Bab</span>
          </div>
          <h3 class="font-extrabold text-base text-white">${b.title}</h3>
          <p class="text-xs text-amber-300 font-semibold">${b.author}</p>
          <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${b.summary}</p>
        </div>
        <button onclick="openBookReader('${b.id}')" class="w-full py-2.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
          done
            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/25'
            : 'bg-emerald-400 text-slate-950 border-emerald-300 hover:brightness-105'
        }">${done ? 'Baca Ulang Buku (Selesai ✓)' : 'Buka & Baca Buku'}</button>
      </div>
    `;
  }).join('');
}

function buildSmartReply(question) {
  const q = question.toLowerCase();
  if (q.includes('uang') || q.includes('money') || q.includes('gaji') || q.includes('nabung')) {
    return 'Untuk moneymaxxing yang sehat: biasakan catat pengeluaran harian, pisahkan tabungan/dana darurat sebelum belanja gaya hidup, dan investasikan waktu pada skill yang meningkatkan nilai kerjamu.';
  }
  if (q.includes('adab') || q.includes('sopan') || q.includes('bicara') || q.includes('sosial')) {
    return 'Kualitas hubungan jangka panjang sangat dipengaruhi adab: mendengarkan tanpa memotong, menepati janji kecil, tenang saat berbeda pendapat, serta membangun kemandirian dan karakter yang bisa diandalkan.';
  }
  if (q.includes('halo') || q.includes('wajah') || q.includes('kulit') || q.includes('rambut') || q.includes('looks')) {
    return 'Mulai dari fondasi yang konsisten: kebersihan kulit & rutinitas dasar (sabun muka, pelembap, sunscreen), potongan rambut rapi, postur tegak, dan pakaian yang ukurannya pas.';
  }
  return 'Fokus pada 4 pilar secara bertahap: looks & grooming rapi, adab yang menghargai orang lain, disiplin finansial/skill (moneymaxxing), serta tidur, gerak fisik, dan fokus kerja (lifemaxxing).';
}

function submitQuestion(e) {
  e.preventDefault();
  const input = document.getElementById('qnaInput');
  const text = input.value.trim();
  if (!text) return;
  playTone('pop');
  state.qna.unshift({ q: text, a: buildSmartReply(text) });
  input.value = '';
  persist();
  renderQnA();
  showToast('Jawaban mentor ditambahkan');
}

function pickChip(idx) {
  playTone('pop');
  const item = QUICK_QNA[idx];
  if (!item) return;
  state.qna = [item, ...state.qna.filter(x => x.q !== item.q)];
  persist();
  renderQnA();
}

function renderQnA() {
  document.getElementById('qnaChips').innerHTML = QUICK_QNA.map((item, i) => `
    <button onclick="pickChip(${i})" class="text-xs px-3 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 transition cursor-pointer">
      ${item.q}
    </button>
  `).join('');

  document.getElementById('qnaFeed').innerHTML = state.qna.map(item => `
    <div class="glass-panel border border-slate-800 rounded-2xl p-4 space-y-1.5">
      <p class="font-extrabold text-sm text-amber-300">Q: ${item.q}</p>
      <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">A: ${item.a}</p>
    </div>
  `).join('');
}

function initCharmLuxy() {
  renderHUD();
  renderQuestFilters();
  renderQuests();
  renderVault();
  renderRoadmap();
  renderMoneyPlanner();
  updateHaloSim();
  renderBookFilters();
  renderBooks();
  renderQnA();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCharmLuxy);
} else {
  initCharmLuxy();
}
