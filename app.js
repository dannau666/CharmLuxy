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
function toggleDay(day, ev) {
  const exists = state.doneDays.includes(day);
  if (exists) {
    state.doneDays = state.doneDays.filter(d => d !== day);
    showToast(`Check-in Hari ke-${day} dibatalkan`);
  } else {
    playTone('pop');
    state.doneDays = [...state.doneDays, day].sort((a, b) => a - b);
    if (ev) spawnConfetti(ev.clientX, ev.clientY, 14);
    let msg = `Hari ke-${day} tercatat!`;
    if ([7, 14, 21, 30].includes(day)) {
      const bonus = day === 30 ? 50 : 25;
      state.gems += bonus;
      state.xp += 40;
      msg = `Milestone Hari ke-${day}! +40 XP & +${bonus} Gems`;
      playTone('reward');
    }
    showToast(msg);
  }
  persist();
  renderRoadmap();
}

function renderRoadmap() {
  const pct = Math.round((state.doneDays.length / 30) * 100);
  document.getElementById('roadmapPct').textContent = `${pct}% Selesai (${state.doneDays.length}/30)`;

  document.getElementById('dayButtons').innerHTML = Array.from({ length: 30 }, (_, i) => i + 1).map(d => {
    const checked = state.doneDays.includes(d);
    const milestone = [7, 14, 21, 30].includes(d);
    return `
      <button onclick="toggleDay(${d}, event)" class="py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
        checked
          ? 'bg-emerald-400 text-slate-950 border-emerald-300'
          : milestone
            ? 'bg-slate-900 text-amber-300 border-amber-400/40 hover:border-amber-300'
            : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-600'
      }">
        H-${d}
      </button>
    `;
  }).join('');

  document.getElementById('roadmapCards').innerHTML = ROADMAP_PHASES.map(p => `
    <div class="glass-panel border border-slate-800 rounded-2xl p-4 space-y-1.5">
      <div class="flex items-center justify-between gap-2">
        <h4 class="font-bold text-sm text-emerald-300">${p.name}</h4>
        <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-900 text-slate-300 border border-slate-700">${p.phase}</span>
      </div>
      <p class="text-xs sm:text-sm text-slate-300">${p.focus}</p>
      <p class="text-xs font-semibold text-amber-300">${p.bonus}</p>
    </div>
  `).join('');
}

function formatRupiah(num) {
  return 'Rp' + Math.max(0, Math.round(num)).toLocaleString('id-ID');
}

function toggleMoneyPillar(id, ev) {
  const exists = state.checkedMoney.includes(id);
  if (exists) {
    state.checkedMoney = state.checkedMoney.filter(x => x !== id);
    state.xp = Math.max(0, state.xp - 25);
    state.gems = Math.max(0, state.gems - 10);
    showToast('Checklist moneymaxxing dibatalkan');
  } else {
    playTone('reward');
    state.checkedMoney.push(id);
    state.xp += 25;
    state.gems += 10;
    if (ev) spawnConfetti(ev.clientX, ev.clientY, 20);
    showToast('Pilar moneymaxxing tercentang! +25 XP & +10 Gems');
  }
  persist();
  renderMoneyPlanner();
}

function renderMoneyPlanner() {
  const rawInc = Number(document.getElementById('incomeInput').value || 0);
  const income = Math.max(0, rawInc);

  document.getElementById('allocationBars').innerHTML = MONEY_ALLOCATION_RULES.map(rule => {
    const amt = income * rule.pct;
    return `
      <div class="space-y-1">
        <div class="flex justify-between text-xs font-bold">
          <span class="text-slate-200">${rule.label}</span>
          <span class="text-cyan-300">${formatRupiah(amt)}</span>
        </div>
        <div class="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
          <div class="h-full ${rule.colorClass} transition-all duration-300" style="width:${rule.pct * 100}%"></div>
        </div>
        <p class="text-[11px] text-slate-400">${rule.desc}</p>
      </div>
    `;
  }).join('');

  document.getElementById('moneyPillarsGrid').innerHTML = MONEY_PILLARS.map(mp => {
    const done = state.checkedMoney.includes(mp.id);
    return `
      <div class="glass-panel border ${done ? 'border-cyan-400/50' : 'border-slate-800'} rounded-2xl p-5 flex flex-col justify-between gap-4">
        <div class="space-y-2.5">
          <div>
            <h3 class="font-extrabold text-base text-white">${mp.title}</h3>
            <p class="text-xs text-cyan-300">${mp.subtitle}</p>
          </div>
          <ul class="space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-4">
            ${mp.points.map(pt => `<li>${pt}</li>`).join('')}
          </ul>
        </div>
        <button onclick="toggleMoneyPillar('${mp.id}', event)" class="w-full py-2.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
          done
            ? 'bg-cyan-400/20 text-cyan-200 border-cyan-400/40'
            : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-700'
        }">${done ? '✓ ' + mp.checkLabel : mp.checkLabel + ' (+25 XP, +10 💎)'}</button>
      </div>
    `;
  }).join('');
}

function renderAnimatedChart(values) {
  const svg = document.getElementById('animatedBarChart');
  const bars = [
    { label: 'Looks', val: values.looks, color: '#34d399', x: 35 },
    { label: 'Adab', val: values.adab, color: '#fbbf24', x: 130 },
    { label: 'Money', val: values.money, color: '#22d3ee', x: 225 },
    { label: 'Life', val: values.life, color: '#a78bfa', x: 320 },
  ];
  const maxHeight = 105;
  const baseY = 140;

  svg.innerHTML = `
    <line x1="20" y1="${baseY}" x2="380" y2="${baseY}" stroke="#334155" stroke-width="1.5" />
    ${bars.map(b => {
      const h = Math.max(8, Math.round((b.val / 100) * maxHeight));
      const y = baseY - h;
      return `
        <rect x="${b.x}" y="${y}" width="42" height="${h}" rx="8" fill="${b.color}" opacity="0.9" />
        <text x="${b.x + 21}" y="${y - 7}" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="800">${b.val}%</text>
        <text x="${b.x + 21}" y="${baseY + 18}" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">${b.label}</text>
      `;
    }).join('')}
  `;
}

function updateHaloSim() {
  const looks = Number(document.getElementById('slLooks').value);
  const adab = Number(document.getElementById('slAdab').value);
  const money = Number(document.getElementById('slMoney').value);
  const life = Number(document.getElementById('slLife').value);

  document.getElementById('valLooks').textContent = `${looks}%`;
  document.getElementById('valAdab').textContent = `${adab}%`;
  document.getElementById('valMoney').textContent = `${money}%`;
  document.getElementById('valLife').textContent = `${life}%`;

  renderAnimatedChart({ looks, adab, money, life });

  const firstImpression = Math.round(looks * 0.55 + adab * 0.25 + life * 0.2);
  const longTermTrust = Math.round(adab * 0.4 + money * 0.25 + life * 0.2 + looks * 0.15);

  let note = '';
  if (looks >= 75 && adab < 50) {
    note = 'Kesan pertama kuat karena kerapian/postur, tetapi adab rendah membuat relasi cepat meredup setelah obrolan berjalan.';
  } else if (adab >= 75 && looks < 50) {
    note = 'Sikap hangat dan beradab bikin orang nyaman; perbaiki kerapian dasar, postur, dan fit pakaian agar kesan awal ikut naik.';
  } else if (money < 45 || life < 45) {
    note = 'Tampilan dan sikap sudah lumayan, namun fondasi uang/rutinitas hidup masih rapuh—perkuat disiplin harian & skill.';
  } else {
    note = 'Keseimbangan solid antara penampilan sehat, adab yang menghargai orang lain, kemandirian finansial, dan ritme hidup.';
  }

  document.getElementById('haloOutput').innerHTML = `
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5">
        <p class="text-xs text-slate-400">First Impression / Halo Index</p>
        <p class="text-2xl font-black text-emerald-300">${firstImpression}/100</p>
      </div>
      <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5">
        <p class="text-xs text-slate-400">Long-Term Respect & Trust</p>
        <p class="text-2xl font-black text-amber-300">${longTermTrust}/100</p>
      </div>
    </div>
    <p class="text-xs sm:text-sm text-slate-200 leading-relaxed">${note}</p>
  `;
}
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
