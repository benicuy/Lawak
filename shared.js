// ============================================================
// SHARED.JS — Data, Helpers, Sidebar, Toast
// ============================================================

// ---- LocalStorage helpers ----
const LS = {
  get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch(e) { return null; } },
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
};

// ---- Config ----
let cfg = LS.get('cfg') || { pk:'', sid:'', tid:'', sname:'JasTebar.gg', semail:'' };
let probs = LS.get('probs') || { legendary:5, epic:20, rare:35, common:40 };

// ---- Data ----
let pesananData = LS.get('pesanan') || [
  {id:'ORD-001',nama:'Rizky Pratama',email:'rizky@gmail.com',wa:'081234567890',game:'Mobile Legends',mode:'random',tier:'epic',harga:75000,bayar:'DANA',statusBayar:'lunas',status:'pending',catatan:'',tgl:'2025-03-03'},
  {id:'ORD-002',nama:'Sinta Dewi',email:'sinta@gmail.com',wa:'082345678901',game:'Free Fire',mode:'random_high',tier:'legendary',harga:150000,bayar:'OVO',statusBayar:'lunas',status:'selesai',catatan:'',tgl:'2025-03-03'},
  {id:'ORD-003',nama:'Budi Santoso',email:'budi@gmail.com',wa:'083456789012',game:'PUBG Mobile',mode:'random',tier:'rare',harga:50000,bayar:'GoPay',statusBayar:'lunas',status:'pending',catatan:'',tgl:'2025-03-02'},
  {id:'ORD-004',nama:'Dewi Anggraini',email:'dewi@gmail.com',wa:'084567890123',game:'Mobile Legends',mode:'random',tier:'common',harga:25000,bayar:'BCA',statusBayar:'lunas',status:'selesai',catatan:'',tgl:'2025-03-02'},
  {id:'ORD-005',nama:'Ardi Wijaya',email:'ardi@gmail.com',wa:'085678901234',game:'Genshin Impact',mode:'random_high',tier:'epic',harga:100000,bayar:'QRIS',statusBayar:'pending',status:'proses',catatan:'Request ASAP',tgl:'2025-03-01'},
  {id:'ORD-006',nama:'Maya Sari',email:'maya@gmail.com',wa:'086789012345',game:'Mobile Legends',mode:'legendary',tier:'legendary',harga:200000,bayar:'Mandiri',statusBayar:'lunas',status:'pending',catatan:'',tgl:'2025-03-01'},
];
let stokData = LS.get('stok') || [
  {id:'AK-001',game:'Mobile Legends',user:'ml_legend_s1',pass:'P@ss#1234',email:'ml_s1@akun.com',tier:'legendary',detail:'Mythic, 35 skin, 100+ hero',nilai:250000,status:'tersedia',tgl:'2025-02-20',note:''},
  {id:'AK-002',game:'Free Fire',user:'ff_epic_001',pass:'P@ss#9012',email:'ff_e1@akun.com',tier:'epic',detail:'Diamond 5000+, 20 gun skin',nilai:120000,status:'tersedia',tgl:'2025-02-23',note:''},
  {id:'AK-003',game:'PUBG Mobile',user:'pubg_ace_007',pass:'P@ss#3456',email:'pubg_a@akun.com',tier:'epic',detail:'Ace rank, M416+AKM skin',nilai:130000,status:'tersedia',tgl:'2025-02-24',note:''},
  {id:'AK-004',game:'Mobile Legends',user:'ml_gold_001',pass:'P@ss#7890',email:'ml_g1@akun.com',tier:'rare',detail:'Legend rank, 10 skin',nilai:70000,status:'tersedia',tgl:'2025-02-25',note:''},
  {id:'AK-005',game:'Genshin Impact',user:'gi_ar56_001',pass:'P@ss#2345',email:'gi_1@akun.com',tier:'epic',detail:'AR56, Raiden & Hutao',nilai:200000,status:'tersedia',tgl:'2025-02-26',note:''},
  {id:'AK-006',game:'Mobile Legends',user:'ml_common_01',pass:'P@ss#0123',email:'',tier:'common',detail:'Level 10, starter account',nilai:20000,status:'tersedia',tgl:'2025-02-28',note:''},
];
let pelData = LS.get('pelanggan') || [
  {nama:'Rizky Pratama',email:'rizky@gmail.com',wa:'081234567890',game:'Mobile Legends',orders:5,spend:375000,status:'aktif',src:'Organik',bergabung:'2025-01-05',note:''},
  {nama:'Sinta Dewi',email:'sinta@gmail.com',wa:'082345678901',game:'Free Fire',orders:12,spend:1200000,status:'vip',src:'Referral',bergabung:'2025-01-08',note:'Pelanggan VIP'},
  {nama:'Budi Santoso',email:'budi@gmail.com',wa:'083456789012',game:'PUBG Mobile',orders:3,spend:200000,status:'aktif',src:'Instagram',bergabung:'2025-02-01',note:''},
  {nama:'Dewi Anggraini',email:'dewi@gmail.com',wa:'084567890123',game:'Mobile Legends',orders:8,spend:650000,status:'aktif',src:'WhatsApp',bergabung:'2025-02-10',note:''},
];
let txnData = LS.get('txn') || [
  {id:'TXN-001',nama:'Sinta Dewi',ket:'Pesanan ORD-002',metode:'OVO',jumlah:150000,tgl:'2025-03-03',type:'masuk'},
  {id:'TXN-002',nama:'Rizky Pratama',ket:'Pesanan ORD-001',metode:'DANA',jumlah:75000,tgl:'2025-03-03',type:'masuk'},
  {id:'TXN-003',nama:'Budi Santoso',ket:'Pesanan ORD-003',metode:'GoPay',jumlah:50000,tgl:'2025-03-02',type:'masuk'},
];
let jadwalData = LS.get('jadwal') || [
  {id:'JDW-001',game:'Mobile Legends',waktu:'2025-03-10T20:00',slot:20,harga:50000,ket:'Tebar rutin mingguan'},
  {id:'JDW-002',game:'Free Fire',waktu:'2025-03-15T19:00',slot:10,harga:75000,ket:'Event spesial FF'},
];
let riwayatTebar = LS.get('riwayat') || [];
let activityLog = LS.get('actlog') || [
  {time:'2025-03-03 08:32',type:'tebar',aksi:'Tebar Akun',detail:'Sinta Dewi → Legendary ML',user:'Admin'},
  {time:'2025-03-03 09:15',type:'email',aksi:'Kirim Email',detail:'Hasil tebar ke sinta@gmail.com',user:'Admin'},
];
let emailHistory = LS.get('emailhist') || [];

// ---- Save helpers ----
const save = {
  pesanan: () => LS.set('pesanan', pesananData),
  stok: () => LS.set('stok', stokData),
  pelanggan: () => LS.set('pelanggan', pelData),
  txn: () => LS.set('txn', txnData),
  jadwal: () => LS.set('jadwal', jadwalData),
  riwayat: () => LS.set('riwayat', riwayatTebar),
  log: () => LS.set('actlog', activityLog),
  emailhist: () => LS.set('emailhist', emailHistory),
};

// ---- Helpers ----
const fmt = n => 'Rp ' + Number(n).toLocaleString('id');
const fmtDate = d => d ? new Date(d).toLocaleDateString('id-ID', {day:'2-digit',month:'short',year:'numeric'}) : '-';
const nowStr = () => { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`; };
const nowDate = () => new Date().toISOString().split('T')[0];
const uid = p => p + '-' + Math.random().toString(36).substr(2,6).toUpperCase();

function tierBadge(t) {
  const m = { legendary:'b-legendary ⭐', epic:'b-epic 💜', rare:'b-rare 💙', common:'b-common ⬜' };
  const s = (m[t] || 'b-muted ?').split(' ');
  return `<span class="badge ${s[0]}">${s.slice(1).join(' ')} ${(t||'').toUpperCase()}</span>`;
}
function statusBadge(s) {
  const m = {
    pending:'b-warn ⏳ Pending', proses:'b-glow 🔄 Proses',
    selesai:'b-success ✅ Selesai', batal:'b-danger ❌ Batal',
    tersedia:'b-success ✅', terjual:'b-muted ✓ Terjual',
    lunas:'b-success Lunas', aktif:'b-success Aktif',
    vip:'b-legendary 👑 VIP', nonaktif:'b-danger Nonaktif',
    masuk:'b-success 💚 Masuk', refund:'b-danger 🔴 Refund',
  };
  const parts = (m[s] || 'b-muted ' + s).split(' ');
  return `<span class="badge ${parts[0]}">${parts.slice(1).join(' ')}</span>`;
}
function avatar(nama, color='rgba(108,47,255,.2)', tc='#a88aff') {
  return `<div class="avatar" style="background:${color};color:${tc}">${(nama||'?')[0].toUpperCase()}</div>`;
}
function addLog(type, aksi, detail) {
  activityLog.unshift({ time:nowStr(), type, aksi, detail, user:'Admin' });
  if (activityLog.length > 200) activityLog.pop();
  save.log();
}

// ---- Tebar logic ----
function rollTier() {
  const r = Math.random() * 100; let acc = 0;
  for (const [t,v] of Object.entries(probs)) { acc += v; if (r < acc) return t; }
  return 'common';
}
function rollHighTier() {
  const p2 = { legendary: probs.legendary*2, epic: probs.epic*1.5, rare: probs.rare, common: 0 };
  const tot = Object.values(p2).reduce((a,b) => a+b, 0);
  const r = Math.random() * tot; let acc = 0;
  for (const [t,v] of Object.entries(p2)) { acc += v; if (r < acc) return t; }
  return 'epic';
}
function getAkunPool(tier, game) {
  let pool = stokData.filter(s => s.tier === tier && s.status === 'tersedia' && (!game || s.game === game));
  if (!pool.length) pool = stokData.filter(s => s.tier === tier && s.status === 'tersedia');
  if (!pool.length) pool = [{ user:'akun_'+tier+'_'+Math.floor(Math.random()*999), pass:'PASS'+Math.random().toString(36).substr(2,8).toUpperCase(), detail:tier+' tier account', email:'', nilai:50000, id:'TEMP' }];
  return pool;
}

// ---- EmailJS ----
function initEJS() { try { if (cfg.pk) emailjs.init(cfg.pk); } catch(e) {} }

async function sendEmail(params, showUI=true) {
  const statusEl = document.getElementById('em-status');
  const btnEl = document.getElementById('btn-send-email');
  if (!cfg.pk || !cfg.sid || !cfg.tid) {
    if (showUI && statusEl) { statusEl.className='status-box sb-err show'; statusEl.innerHTML='❌ Konfigurasi EmailJS belum diisi! Buka <a href="pengaturan.html" style="color:var(--warn)">Pengaturan</a>.'; }
    showToast('⚠️ Setup EmailJS dulu di Pengaturan!', 'warn');
    addEmailHist(params.to_email, params.subject, false);
    return false;
  }
  if (showUI && statusEl) { statusEl.className='status-box sb-load show'; statusEl.innerHTML='<span class="spin">⏳</span> Mengirim email...'; }
  if (showUI && btnEl) { btnEl.disabled=true; btnEl.textContent='⏳ Mengirim...'; }
  try {
    initEJS();
    await emailjs.send(cfg.sid, cfg.tid, {
      to_email: params.to_email, to_name: params.to_name,
      from_name: cfg.sname || 'JasTebar.gg',
      reply_to: params.reply_to || cfg.semail || '',
      subject: params.subject, message: params.message,
      account_detail: params.account_detail || ''
    });
    if (showUI && statusEl) { statusEl.className='status-box sb-ok show'; statusEl.innerHTML=`✅ Email berhasil dikirim ke <strong>${params.to_email}</strong>!`; }
    showToast(`✉️ Terkirim → ${params.to_email}`, 'ok');
    addEmailHist(params.to_email, params.subject, true);
    addLog('email', 'Kirim Email', `${params.subject} → ${params.to_email}`);
    return true;
  } catch(e) {
    const msg = e?.text || e?.message || JSON.stringify(e);
    if (showUI && statusEl) { statusEl.className='status-box sb-err show'; statusEl.innerHTML=`❌ Gagal: ${msg}`; }
    showToast('❌ Email gagal!', 'err');
    addEmailHist(params.to_email, params.subject, false);
    return false;
  } finally {
    if (showUI && btnEl) { btnEl.disabled=false; btnEl.textContent='✉️ Kirim Email'; }
  }
}

function addEmailHist(email, subj, ok) {
  emailHistory.unshift({ email, subj, ok, time: nowStr() });
  if (emailHistory.length > 50) emailHistory.pop();
  save.emailhist();
}

// ---- Toast ----
function showToast(title, type='ok', msg='') {
  const icons = { ok:'✅', err:'❌', warn:'⚠️', info:'💡' };
  const wrap = document.getElementById('toast-wrap');
  if (!wrap) return;
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.innerHTML = `<span style="font-size:17px">${icons[type]||'🔔'}</span><div><div style="font-weight:700;font-size:13px">${title}</div>${msg?`<div style="font-size:12px;color:var(--text2)">${msg}</div>`:''}</div>`;
  wrap.appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, 3200);
}

// ---- Modal helpers ----
function openModal(id) { document.getElementById(id)?.classList.add('open'); }
function closeModal(id) { document.getElementById(id)?.classList.remove('open'); }

// ---- Sidebar init ----
function initSidebar(activePage) {
  document.querySelectorAll('.sb-item').forEach(el => {
    const page = el.getAttribute('data-page');
    if (page === activePage) el.classList.add('active');
  });
  document.querySelectorAll('.overlay').forEach(m => m.addEventListener('click', e => { if (e.target === m) m.classList.remove('open'); }));
  // mobile toggle
  const btn = document.getElementById('sb-toggle');
  if (btn) btn.addEventListener('click', () => document.getElementById('sidebar').classList.toggle('open'));
  function checkRes() {
    if (btn) btn.style.display = window.innerWidth <= 900 ? 'flex' : 'none';
    if (window.innerWidth > 900) document.getElementById('sidebar')?.classList.remove('open');
  }
  window.addEventListener('resize', checkRes);
  checkRes();
  // pending badge
  const bdg = document.getElementById('bdg-pesanan');
  if (bdg) bdg.textContent = pesananData.filter(p => p.status === 'pending').length;
  const sbdg = document.getElementById('bdg-stok');
  if (sbdg) sbdg.textContent = stokData.filter(s => s.status === 'tersedia').length;
}

// ---- Export CSV ----
function downloadCSV(name, content) {
  const blob = new Blob([content], { type:'text/csv' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = name; a.click();
  showToast(`📥 ${name} didownload!`, 'ok');
}

// ---- Blast email to all customers ----
function blastEmailAll(subj, body) {
  pelData.forEach((p, i) => {
    setTimeout(() => sendEmail({
      to_email: p.email, to_name: p.nama,
      subject: subj, message: body.replace(/\[nama\]/gi, p.nama), account_detail: ''
    }, false), i * 1500);
  });
  showToast(`📢 Blast ke ${pelData.length} pelanggan...`, 'info');
}
