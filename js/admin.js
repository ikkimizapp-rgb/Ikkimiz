// Ikkimiz — admin panel (hozir namuna rejimi; Firebase'da faqat admin akkaunti kiradi).
// Admin muallifni ko'rmaydi: faqat hikoya, laqab va tasodifiy suhbat raqami.
(function () {
  "use strict";
  const A = window.BE.admin, $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
  const dt = t => { const d = new Date(t); return d.toLocaleDateString("uz") + " " + d.toTimeString().slice(0, 5); };
  const WHO = ["", "👩 Ayol", "👨 Erkak", "💑 Ikkalamiz"];
  let tab = "pend", open = null, rej = null;

  async function render() {
    const d = await A.all(), S = d.stories, TH = d.threads;
    const pend = S.filter(s => s.st === "pend"), pub = S.filter(s => s.st === "pub");
    const dels = S.filter(s => s.del && s.st !== "gone");
    const unread = Object.values(TH).reduce((n, t) => n + (t.na ? 1 : 0), 0);
    const reps = {}; for (const r of d.reports) reps[r.id] = (reps[r.id] || 0) + 1;
    const tabs = [["pend", "⏳ Kutilmoqda", pend.length], ["chat", "💬 Suhbatlar", unread], ["del", "🗑 O'chirish so'rovlari", dels.length], ["rep", "⚠️ Shikoyatlar", Object.keys(reps).length], ["pub", "✅ Chiqqanlar", 0]];
    $("tabs").innerHTML = tabs.map(([k, l, n]) => `<button data-tab="${k}" aria-pressed="${tab === k}">${l}${n ? `<span class="n">${n}</span>` : ""}</button>`).join("");
    const head = s => `<div class="meta">Hikoya #${s.id} · Suhbat #${s.tid} · ${dt(s.t)}${s.del ? ' · <span class="tag">🗑 O\'chirish so\'ralgan</span>' : ""}${TH[s.tid] && TH[s.tid].na ? ' · <span class="tag">yangi xabar</span>' : ""}</div>`;
    let h = "";
    if (open) {
      const th = TH[open]; if (!th) { open = null; return render(); }
      const s = th.sid && S.find(x => x.id === th.sid);
      await A.seen(open);
      h = `<div class="item"><button class="ghost" data-act="close">‹ Orqaga</button>
        <b>Suhbat #${open}</b><div class="meta">${th.kind === "contact" ? "Admin bilan bog'lanish" : "Hikoya: " + esc(s ? s.title || s.text.slice(0, 40) + "…" : "—")}${th.blocked ? ' · <span class="tag">bloklangan</span>' : ""}</div>
        <div style="display:grid;gap:8px">${th.msgs.length ? th.msgs.map(m => `<div class="msg ${m.f}"><small>${m.f === "u" ? "Foydalanuvchi" : "Siz (admin)"} · ${dt(m.t)}</small>${esc(m.x)}</div>`).join("") : '<div class="empty">Hali xabar yo\'q</div>'}</div>
        <textarea id="reply" placeholder="Javobingiz…" style="min-height:90px"></textarea>
        <div class="row"><button class="ok" data-act="reply">Javob yuborish</button><button class="ghost" data-act="block">${th.blocked ? "Blokdan chiqarish" : "Bloklash"}</button>
        ${s && s.st !== "gone" ? `<button class="no" data-act="remove" data-id="${s.id}">Hikoyani o'chirish</button>` : ""}</div></div>`;
    } else if (tab === "pend") {
      h = pend.length ? pend.map(s => `<div class="item${s.del ? " flag" : ""}">${head(s)}
        <label>Laqab</label><input data-f="nick" data-id="${s.id}" value="${esc(s.nick)}"><div class="meta">${WHO[s.who || 0] || "—"}</div>
        <label>Sarlavha</label><input data-f="title" data-id="${s.id}" value="${esc(s.title)}" placeholder="Sarlavha qo'ying">
        <label>Matn (tahrirlash mumkin)</label><textarea data-f="text" data-id="${s.id}">${esc(s.text)}</textarea>
        ${rej === s.id ? `<label>Qaytarish sababi (muallif ko'radi)</label><textarea id="why" style="min-height:80px" placeholder="Masalan: ismlarni olib tashlab, qayta yuborsangiz…"></textarea><div class="row"><button class="no" data-act="rejgo" data-id="${s.id}">Qaytarish</button><button class="ghost" data-act="rejx">Bekor</button></div>`
          : `<div class="row"><button class="ok" data-act="ok" data-id="${s.id}">✅ Tasdiqlash</button><button class="no" data-act="rej" data-id="${s.id}">✏️ Qaytarish</button><button data-act="chat" data-id="${s.tid}">💬 Muallifga yozish</button></div>`}</div>`).join("")
        : '<div class="empty">Kutayotgan hikoya yo\'q</div>';
    } else if (tab === "chat") {
      const list = Object.entries(TH).filter(([, t]) => t.msgs.length).sort((a, b) => b[1].t - a[1].t);
      h = list.length ? list.map(([id, t]) => { const last = t.msgs[t.msgs.length - 1]; return `<div class="item" data-act="chat" data-id="${id}" style="cursor:pointer">
        <b>Suhbat #${id} ${t.na ? `<span class="n">${t.na}</span>` : ""}</b><div class="meta">${t.kind === "contact" ? "Admin bilan bog'lanish" : "Hikoya bo'yicha"} · ${dt(t.t)}</div><div class="txt">${esc(last.x.slice(0, 120))}</div></div>`; }).join("")
        : '<div class="empty">Suhbatlar yo\'q</div>';
    } else if (tab === "del") {
      h = dels.length ? dels.map(s => `<div class="item flag">${head(s)}<b>${esc(s.title || s.text.slice(0, 50) + "…")}</b><div class="row"><button class="no" data-act="remove" data-id="${s.id}">Hikoyani o'chirish</button><button data-act="chat" data-id="${s.tid}">💬 Suhbat</button></div></div>`).join("")
        : '<div class="empty">So\'rov yo\'q</div>';
    } else if (tab === "rep") {
      const samples = A.samples();
      const ids = Object.keys(reps);
      h = ids.length ? ids.map(id => { const s = S.find(x => x.id === id) || samples.find(x => x.id === id) || {}; return `<div class="item flag"><div class="meta">${reps[id]} ta shikoyat${s.sample ? " · namuna hikoya" : ""}</div><b>${esc(s.title || "—")}</b><div class="txt">${esc((s.text || "").slice(0, 300))}…</div>
        <div class="row">${s.sample ? "" : `<button class="no" data-act="remove" data-id="${id}">Hikoyani o'chirish</button>`}<button class="ghost" data-act="dismiss" data-id="${id}">E'tiborsiz qoldirish</button></div></div>`; }).join("")
        : '<div class="empty">Shikoyat yo\'q</div>';
    } else {
      h = pub.length ? pub.map(s => `<div class="item">${head(s)}<b>${esc(s.title || s.text.slice(0, 50) + "…")}</b><div class="meta">${esc(s.nick)} · ❤️ ${s.likes || 0}</div><div class="row"><button class="no" data-act="remove" data-id="${s.id}">O'chirish</button><button data-act="chat" data-id="${s.tid}">💬 Suhbat</button></div></div>`).join("")
        : '<div class="empty">Hali chiqqan hikoya yo\'q (namunalardan tashqari)</div>';
    }
    $("out").innerHTML = h;
  }
  const field = (id, f) => { const el = document.querySelector(`[data-f="${f}"][data-id="${id}"]`); return el ? el.value : undefined; };
  document.addEventListener("click", async e => {
    const t = e.target.closest("[data-tab]"); if (t) { tab = t.dataset.tab; open = null; rej = null; return render(); }
    const b = e.target.closest("[data-act]"); if (!b) return;
    const a = b.dataset.act, id = b.dataset.id;
    if (a === "ok") await A.approve(id, { nick: field(id, "nick"), title: field(id, "title"), text: field(id, "text") });
    if (a === "rej") { await A.save(id, { nick: field(id, "nick"), title: field(id, "title"), text: field(id, "text") }); rej = id; }
    if (a === "rejx") rej = null;
    if (a === "rejgo") { const w = $("why").value.trim(); if (!w) return $("why").focus(); await A.reject(id, w); rej = null; }
    if (a === "chat") open = id;
    if (a === "close") open = null;
    if (a === "reply") { const x = $("reply").value.trim(); if (!x) return; await A.reply(open, x); }
    if (a === "block") { const d = await A.all(); await A.block(open, !d.threads[open].blocked); }
    if (a === "remove") { if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = "Rostdan? Yana bir bosing"; return; } await A.remove(id); }
    if (a === "dismiss") await A.dismiss(id);
    render();
  });
  window.addEventListener("storage", () => { if (!document.activeElement || !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) render(); });
  render();
})();
