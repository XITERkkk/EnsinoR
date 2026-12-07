(() => {
  "use strict";
  const groupKey = "theokratia.group.v1";
  const notesKey = "theokratia.notes.v1";
  const shortRoute = [1, 2, 3, 4, 7, 8, 9, 11, 14, 15, 19, 20];
  const allSlides = Array.from({ length: 20 }, (_, i) => i + 1);
  const onConsole = document.body.classList.contains("ps-window");
  const byId = id => document.getElementById(id);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const id = () => globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2) + Date.now().toString(36);
  const session = onConsole ? location.hash.slice(1) : id();
  const channelOrigin = location.origin === "null" ? "*" : location.origin;
  const pad = n => String(n).padStart(2, "0");
  const deck = () => window.DECK?.slides || [];
  const clone = data => JSON.parse(JSON.stringify(data));
  const cache = new Map();
  let groupDialog;
  let popup;
  let snapshot;
  let lastNoteSlide = 0;
  let connectedAt = 0;
  const targetRange = n => Number.isInteger(n) && n >= 1 && n <= 240;
  function load(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) return JSON.parse(raw);
    } catch { /* Some private browsers allow only in-memory settings. */ }
    return cache.has(key) ? cache.get(key) : fallback;
  }
  function save(key, data) {
    cache.set(key, data);
    try { localStorage.setItem(key, JSON.stringify(data)); return true; }
    catch { return false; }
  }
  function normalize(value) {
    const data = value && typeof value === "object" ? value : {};
    const group = {};
    for (const key of ["school", "teacher", "room", "date"]) group[key] = String(data[key] || "").slice(0, 150);
    group.members = Array.isArray(data.members) ? data.members.slice(0, 100).map(m => ({
      id: String(m?.id || id()).slice(0, 100), name: String(m?.name || "").slice(0, 100)
    })) : [];
    const memberIds = new Set(group.members.map(m => m.id));
    group.owners = allSlides.map((_, i) => memberIds.has(data.owners?.[i]) ? data.owners[i] : "");
    group.minutes = {
      short: targetRange(data.minutes?.short) ? data.minutes.short : 11,
      full: targetRange(data.minutes?.full) ? data.minutes.full : 22
    };
    return group;
  }
  const getGroup = () => normalize(load(groupKey, null));
  function displayName(person, index) {
    return person.name.trim() || 'Integrante ' + (index + 1);
  }
  function writeGroup(data, relay = true) {
    const group = normalize(data);
    const stored = save(groupKey, group);
    window.dispatchEvent(new Event("groupchange"));
    if (relay && onConsole) sendTo(window.opener, "group", group);
    if (!onConsole) notify();
    return stored;
  }
  function cover() {
    const g = getGroup();
    const names = g.members.map(m => m.name.trim()).filter(Boolean);
    const date = /^\d{4}-\d{2}-\d{2}$/.test(g.date) ? g.date.split("-").reverse().join("/") : "";
    const byline = [g.school, g.room && "Turma " + g.room, g.teacher && "Prof. " + g.teacher, date].filter(Boolean);
    const namesLine = names.join(", ");
    const hasFields = byline.length || names.length;
    return '<div class="gp-cover">' + (hasFields ? '<div class="gp-cover-written">' + (byline.length ? '<span>' + byline.map(esc).join(' · ') + '</span>' : '') + (names.length ? '<span title="' + esc(namesLine) + '">' + esc(namesLine.length > 100 ? names.length + ' integrantes' : namesLine) + '</span>' : '') + '</div>' : '') + '<button type="button" class="gp-cover-button" data-action="group" title="Editar instituição, professor, turma e integrantes">' + (hasFields ? 'Editar ficha' : 'Ficha do grupo') + '</button></div>';
  }
  function openGroup() {
    if (groupDialog?.open) return;
    const priorFocus = document.activeElement;
    const draft = clone(getGroup());
    let tab = "ident";
    const modal = document.createElement("dialog");
    groupDialog = modal;
    modal.className = "gp-dialog";
    modal.setAttribute("aria-labelledby", "gp-title");
    modal.innerHTML = '<form class="gp-form"><header class="gp-head"><div><span class="gp-kicker">ENSINO RELIGIOSO · GRUPO 3</span><h2 id="gp-title">Ficha do grupo</h2></div><button type="button" class="gp-x" aria-label="Fechar ficha">×</button></header><nav class="gp-tabs" aria-label="Seções da ficha"><button type="button" data-tab="ident">Identificação</button><button type="button" data-tab="team">Integrantes</button><button type="button" data-tab="slides">Distribuição</button></nav><div class="gp-content"></div><footer class="gp-foot"><span aria-live="polite" class="gp-message"></span><button type="button" class="gp-cancel">Cancelar</button><button type="submit" class="gp-save">Salvar ficha</button></footer></form>';
    document.body.append(modal);
    const content = modal.querySelector(".gp-content");
    const message = modal.querySelector(".gp-message");
    const labelInput = (name, label, type = "text") => '<label class="gp-field"><span>' + label + '</span><input type="' + type + '" name="' + name + '" maxlength="150" value="' + esc(draft[name]) + '"></label>';
    function render(focusId) {
      for (const btn of modal.querySelectorAll("[data-tab]")) {
        btn.setAttribute("aria-pressed", String(btn.dataset.tab === tab));
      }
      if (tab === "ident") {
        content.innerHTML = '<div class="gp-ident">' + labelInput("school", "Instituição") + labelInput("teacher", "Professor(a)") + labelInput("room", "Turma") + labelInput("date", "Data da apresentação", "date") + '</div><p class="gp-hint">Os dados preenchidos aparecem na capa. Você pode deixar campos em branco.</p>';
      }
      if (tab === "team") {
        const rows = draft.members.map((m, i) => '<li><span class="gp-ordinal">' + pad(i + 1) + '</span><label class="gp-grow"><span class="ps-sr">Nome do integrante ' + (i + 1) + '</span><input name="member" data-id="' + esc(m.id) + '" maxlength="100" value="' + esc(m.name) + '" placeholder="Nome do integrante"></label><button type="button" data-move="-1" data-i="' + i + '" ' + (i === 0 ? "disabled" : "") + ' aria-label="Antecipar integrante ' + (i + 1) + '" title="Antecipar na ordem">↑</button><button type="button" data-move="1" data-i="' + i + '" ' + (i === draft.members.length - 1 ? "disabled" : "") + ' aria-label="Adiar integrante ' + (i + 1) + '" title="Adiar na ordem">↓</button></li>').join("");
        content.innerHTML = '<label class="gp-field gp-count"><span>Número de integrantes</span><input type="number" name="count" min="0" max="100" step="1" value="' + draft.members.length + '"></label><p class="gp-hint">A ordem abaixo orienta a distribuição automática das falas.</p><ol class="gp-members">' + rows + '</ol>';
      }
      if (tab === "slides") {
        const options = (n) => '<option value="">A definir</option>' + draft.members.map((m, i) => '<option value="' + esc(m.id) + '"' + (draft.owners[n - 1] === m.id ? ' selected' : '') + '>' + esc(displayName(m, i)) + '</option>').join("");
        content.innerHTML = '<div class="gp-distribute"><p class="gp-hint">Distribua os 20 slides em blocos consecutivos ou escolha o responsável por cada um.</p><button type="button" data-auto ' + (draft.members.length ? "" : "disabled") + '>Distribuir igualmente</button></div>' + (draft.members.length ? '<div class="gp-assignment">' + allSlides.map(n => '<label><span><b>' + pad(n) + '</b> ' + esc(deck()[n - 1]?.short || deck()[n - 1]?.title || 'Slide ' + n) + '</span><select data-slide="' + n + '">' + options(n) + '</select></label>').join("") + '</div>' : '<button type="button" data-tab="team" class="gp-add-team">Adicionar integrantes</button>');
      }
      if (focusId) content.querySelector(focusId)?.focus();
    }
    modal.addEventListener("input", e => {
      const el = e.target;
      if (["school", "teacher", "room", "date"].includes(el.name)) draft[el.name] = el.value;
      if (el.name === "member") {
        const member = draft.members.find(m => m.id === el.dataset.id);
        if (member) member.name = el.value;
      }
    });
    modal.addEventListener("change", e => {
      const el = e.target;
      if (el.name === "count" && el.checkValidity() && el.value !== "") {
        const count = Number(el.value);
        while (draft.members.length < count) draft.members.push({ id: id(), name: "" });
        draft.members.length = count;
        const validIds = new Set(draft.members.map(m => m.id));
        draft.owners = draft.owners.map(m => validIds.has(m) ? m : "");
        render('[name="count"]');
      }
      if (el.matches("select[data-slide]")) draft.owners[Number(el.dataset.slide) - 1] = el.value;
    });
    modal.addEventListener("click", e => {
      const btn = e.target.closest("button");
      if (e.target === modal) {
        const bounds = modal.getBoundingClientRect();
        if (e.clientX < bounds.left || e.clientX > bounds.right || e.clientY < bounds.top || e.clientY > bounds.bottom) modal.close();
      }
      if (!btn) return;
      if (btn.matches(".gp-x,.gp-cancel")) { modal.close(); return; }
      if (btn.dataset.tab) { tab = btn.dataset.tab; message.textContent = ""; render(); modal.querySelector('.gp-tabs [data-tab="' + tab + '"]')?.focus(); }
      if (btn.dataset.move) {
        const i = Number(btn.dataset.i), next = i + Number(btn.dataset.move);
        [draft.members[i], draft.members[next]] = [draft.members[next], draft.members[i]];
        render('[name="member"][data-id="' + draft.members[next].id + '"]');
        message.textContent = 'Ordem atualizada.';
      }
      if (btn.hasAttribute("data-auto") && draft.members.length) {
        let slide = 0;
        draft.members.forEach((m, i) => {
          const amount = Math.floor(20 / draft.members.length) + Number(i < 20 % draft.members.length);
          for (let j = 0; j < amount; j++) draft.owners[slide++] = m.id;
        });
        render("[data-auto]");
        message.textContent = "Distribuição aplicada.";
      }
    });
    modal.querySelector("form").addEventListener("submit", e => {
      e.preventDefault();
      draft.minutes = getGroup().minutes;
      writeGroup(draft);
      modal.close();
    });
    modal.addEventListener("keydown", e => e.stopPropagation());
    modal.addEventListener("close", () => {
      modal.remove();
      if (priorFocus?.isConnected) priorFocus.focus();
      else document.querySelector('[data-action="group"]')?.focus();
    }, { once: true });
    render();
    modal.showModal();
    modal.querySelector('.gp-tabs [data-tab="ident"]').focus();
  }
  window.GroupPanel = { open: openGroup, cover };
  function sendTo(target, type, data) {
    if (!target || target.closed || !session) return;
    try { target.postMessage({ app: "theokratia-presenter", session, type, data }, channelOrigin); } catch { /* A closing window can disappear between checks. */ }
  }
  function notify() {
    if (onConsole || !window.Show || !popup || popup.closed) return;
    const show = window.Show, g = getGroup();
    const current = Number(show.current), mode = show.mode === "short" ? "short" : "full";
    const route = show.route?.() || (mode === "short" ? shortRoute : allSlides);
    const owner = g.members.findIndex(m => m.id === g.owners[current - 1]);
    const ownerFor = n => { const i = g.members.findIndex(m => m.id === g.owners[n - 1]); return i >= 0 ? displayName(g.members[i], i) : ""; };
    const next = show.nextSlide ? show.nextSlide() : route.find(n => n > current);
    const prev = show.previousSlide ? show.previousSlide() : route.filter(n => n < current).pop();
    sendTo(popup, "state", {
      current, mode, next: next || null, prev: prev || null,
      owner: owner >= 0 ? displayName(g.members[owner], owner) : "A definir",
      nextOwner: ownerFor(next), clock: Number(show.clock?.()) || 0,
      running: Boolean(show.isRunning?.()), minutes: g.minutes[mode], group: g
    });
  }
  function openPresenter() {
    if (onConsole) return;
    if (popup && !popup.closed) { popup.focus(); notify(); return; }
    const href = new URL("presenter.html", document.baseURI);
    href.hash = session;
    const name = "theokratia_" + session;
    popup = window.open(href.href, name, "popup,width=1160,height=800,resizable=yes,scrollbars=yes");
    if (popup) { popup.focus(); return; }
    const fallback = document.createElement("dialog");
    fallback.className = "gp-dialog gp-popup-fallback";
    fallback.setAttribute("aria-label", "Abrir painel do apresentador");
    fallback.innerHTML = '<h2>Painel do apresentador</h2><p>O navegador bloqueou a nova janela. Use o link para abrir o painel em outra aba.</p><a target="' + esc(name) + '" rel="opener" href="' + esc(href.href) + '">Abrir painel</a><button type="button" class="gp-cancel">Fechar</button>';
    document.body.append(fallback);
    fallback.querySelector("a").addEventListener("click", () => fallback.close());
    fallback.querySelector("button").addEventListener("click", () => fallback.close());
    fallback.addEventListener("close", () => fallback.remove(), { once: true });
    fallback.addEventListener("keydown", e => e.stopPropagation());
    fallback.showModal();
  }
  window.Presenter = { open: openPresenter, notify };
  window.addEventListener("message", e => {
    const msg = e.data;
    if (!msg || msg.app !== "theokratia-presenter" || msg.session !== session || (location.origin !== "null" && e.origin !== location.origin)) return;
    if (onConsole) {
      if (e.source !== window.opener || msg.type !== "state") return;
      connectedAt = Date.now();
      snapshot = msg.data;
      renderConsole();
      return;
    }
    if (msg.type === "ready" && (!popup || popup.closed || popup === e.source)) popup = e.source;
    if (!popup || e.source !== popup || !window.Show) return;
    const show = window.Show;
    if (msg.type === "step") show.step(msg.data < 0 ? -1 : 1);
    if (msg.type === "mode") show.setMode(msg.data === "short" ? "short" : "full");
    if (msg.type === "clock-toggle") show.toggleClock?.();
    if (msg.type === "clock-reset") show.resetClock?.();
    if (msg.type === "group") { writeGroup(msg.data, false); return; }
    if (msg.type === "target" && targetRange(msg.data)) {
      const g = getGroup();
      g.minutes[show.mode === "short" ? "short" : "full"] = msg.data;
      save(groupKey, g);
    }
    notify();
  });
  window.addEventListener("storage", e => {
    if (e.key === groupKey && !onConsole) { window.dispatchEvent(new Event("groupchange")); notify(); }
  });
  if (!onConsole) return;
  const pictures = ["cover","cover","papal","vatican","egypt","mesopotamia","iran","vatican","iran","iran","cover","papal","vatican","cover","brazil","egypt","papal","mesopotamia","cover","papal"];
  function assignArt(element, n) {
    element.style.setProperty("--ps-picture", 'url("../assets/' + (pictures[n - 1] || "cover") + '.webp")');
  }
  function setText(key, value) { const elem = byId(key); if (elem.textContent !== value) elem.textContent = value; }
  function formatClock(value) {
    const n = Math.max(0, Math.floor(value || 0));
    return pad(Math.floor(n / 60)) + ":" + pad(n % 60);
  }
  function updateTime() {
    if (!snapshot) return;
    const elapsed = snapshot.clock + (snapshot.running ? (Date.now() - connectedAt) / 1000 : 0);
    setText("ps-clock", formatClock(elapsed));
    const remaining = snapshot.minutes * 60 - Math.floor(elapsed);
    setText("ps-balance-label", remaining >= 0 ? "Tempo disponível" : "Acima da estimativa");
    setText("ps-balance", formatClock(Math.abs(remaining)));
  }
  function renderConsole() {
    const { current, next, mode, prev, minutes, running, owner, nextOwner, group } = snapshot;
    if (!deck()[current - 1]) return;
    const slide = deck()[current - 1], nextSlide = next && deck()[next - 1];
    if (group) cache.set(groupKey, group);
    byId("ps-disconnected").hidden = true;
    setText("ps-link", "Projeção conectada");
    setText("ps-location", "Em projeção · slide " + pad(current));
    setText("ps-title", slide.title);
    setText("ps-summary", slide.summary || "");
    assignArt(byId("ps-current"), current);
    setText("ps-count", pad(current) + " / 20");
    byId("ps-mode").value = mode;
    byId("ps-prev").disabled = !prev;
    byId("ps-next").disabled = !next;
    byId("ps-mode").disabled = byId("ps-clock-toggle").disabled = byId("ps-clock-reset").disabled = byId("ps-target").disabled = byId("ps-note").disabled = false;
    if (document.activeElement !== byId("ps-target")) byId("ps-target").value = minutes;
    setText("ps-clock-toggle", running ? "Pausar" : "Iniciar");
    setText("ps-owner", owner);
    setText("ps-script", Array.isArray(slide.script) ? slide.script.join("\n\n") : slide.script || "");
    const keywords = (slide.keywords || []).map(w => '<span>' + esc(w) + '</span>').join("");
    if (byId("ps-keywords").innerHTML !== keywords) byId("ps-keywords").innerHTML = keywords;
    setText("ps-next-label", nextSlide ? "Próxima transição · slide " + pad(next) + (nextOwner ? " · " + nextOwner : "") : "Fim do percurso");
    setText("ps-next-title", nextSlide ? nextSlide.title : "Apresentação concluída");
    setText("ps-next-summary", nextSlide?.summary || "");
    byId("ps-thumbnail").hidden = !nextSlide;
    if (nextSlide) assignArt(byId("ps-thumbnail"), next);
    if (lastNoteSlide !== current) {
      lastNoteSlide = current;
      byId("ps-note").value = String(load(notesKey, {})?.[current] || "");
      setText("ps-note-status", "Notas do slide " + pad(current) + " · edição privada.");
    }
    updateTime();
  }
  const action = (type, data) => sendTo(window.opener, type, data);
  const addClick = (key, type, value) => byId(key).addEventListener("click", () => action(type, value));
  addClick("ps-prev", "step", -1);
  addClick("ps-next", "step", 1);
  addClick("ps-clock-toggle", "clock-toggle");
  addClick("ps-clock-reset", "clock-reset");
  byId("ps-mode").addEventListener("change", e => action("mode", e.target.value));
  byId("ps-team").addEventListener("click", openGroup);
  byId("ps-target").addEventListener("change", e => {
    const value = Number(e.target.value);
    if (targetRange(value)) action("target", value);
    else { e.target.reportValidity(); e.target.value = snapshot?.minutes || 22; }
  });
  byId("ps-note").addEventListener("input", e => {
    if (!lastNoteSlide) return;
    const data = load(notesKey, {}) || {};
    data[lastNoteSlide] = e.target.value;
    setText("ps-note-status", save(notesKey, data) ? "Notas salvas neste navegador." : "Notas guardadas nesta janela enquanto estiver aberta.");
  });
  document.addEventListener("keydown", e => {
    if (!snapshot || groupDialog?.open || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.target.closest("input,select,textarea,button,a,[contenteditable]")) return;
    if (!["ArrowLeft", "ArrowRight", " "].includes(e.key)) return;
    e.preventDefault();
    action("step", e.key === "ArrowLeft" ? -1 : 1);
  });
  function disableConsole() {
    for (const name of ["ps-prev","ps-next","ps-mode","ps-clock-toggle","ps-clock-reset","ps-target","ps-note"]) byId(name).disabled = true;
  }
  disableConsole();
  action("ready");
  setInterval(() => {
    if (connectedAt && Date.now() - connectedAt < 6000 && window.opener && !window.opener.closed) updateTime();
    else {
      disableConsole();
      setText("ps-link", "Aguardando projeção");
      byId("ps-disconnected").hidden = false;
    }
    action("ready");
  }, 1000);
})();
