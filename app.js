"use strict";
const app = document.getElementById("app");
const KEY = "party-games";
const HOLD_MS = 400; // keep in step with .card.holding in style.css
const MAX_PLAYERS = 20;
// One per player; white text is readable on all of them.
const COLORS = ["#c4371f", "#1f5fd1", "#17803d", "#7c3aed", "#b45309", "#c2187a", "#0b7a85", "#6b4a2f", "#4b5563", "#5a7509",
  "#1e3a8a", "#7f1d3f", "#0f4f3c", "#a21caf", "#856600", "#0369a1", "#4c1d95", "#9c4a45", "#414f28", "#5b6885"];

let S = { lang: /^nl/i.test(navigator.language) ? "nl" : "en", players: [], colors: [], scores: [], used: { pairs: [], cats: [] }, lastGuesser: null, game: null };
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
// colors and scores run alongside players, by position.
S.players.forEach((_, i) => { S.colors[i] ??= freeColor(); S.scores[i] ??= 0; });
if (S.game?.type === "undercover" && !S.game.gain) S.game = null; // left over from the version without scores
function freeColor() { return COLORS.findIndex((_, c) => !S.colors.includes(c)); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

let T = TEXT[S.lang] || TEXT.en;
const rand = n => Math.floor(Math.random() * n);
const pick = list => list[rand(list.length)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const $ = sel => app.querySelector(sel);

// Draw without repeats until everything has been used once.
function draw(list, key) {
  let left = list.map((_, i) => i).filter(i => !S.used[key].includes(i));
  if (!left.length) { S.used[key] = []; left = list.map((_, i) => i); }
  const i = pick(left);
  S.used[key].push(i);
  return list[i];
}

/* ---------- menu ---------- */
function menu() {
  app.className = "";
  app.style.removeProperty("--accent");
  app.innerHTML = `
    <div class="top"><h1>${T.who}</h1>
      <div class="lang" role="group" aria-label="${T.language}">
        <button data-lang="nl" aria-label="Nederlands" aria-pressed="${S.lang === "nl"}">NL</button>
        <button data-lang="en" aria-label="English" aria-pressed="${S.lang !== "nl"}">EN</button>
      </div></div>
    <ul class="players"></ul>
    <form class="add"><input id="new" placeholder="${T.addPlayer}" aria-label="${T.addPlayer}" maxlength="16" autocomplete="off" autocapitalize="words" enterkeyhint="done"><button>${T.add}</button></form>
    <div class="under"><p class="note" role="status"></p><button id="reset" hidden>${T.reset}</button></div>
    <div class="games">
      <button class="game undercover" id="u"><b>Undercover</b><span></span></button>
      <button class="game wave" id="w"><b>Wavelength</b><span></span></button>
    </div>`;
  const input = $("#new");
  app.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => {
    const typed = input.value;
    S.lang = b.dataset.lang;
    render();
    $("#new").value = typed;
    $(`[data-lang=${S.lang}]`).focus();
  });
  $(".add").onsubmit = e => {
    e.preventDefault();
    if (addPlayer(input.value)) input.value = "";
    input.focus();
  };
  // A name typed but not added yet still counts when a game is started.
  const start = fn => () => { if (!input.value.trim() || addPlayer(input.value)) fn(); };
  $("#reset").onclick = () => ask(T.resetTitle, T.reset, T.cancel, () => { S.scores.fill(0); save(); playerList(); });
  $("#u").onclick = start(startUndercover);
  $("#w").onclick = start(startWave);
  playerList();
}

const note = text => { $(".note").textContent = text; };
const taken = (name, except) => S.players.some((p, i) => i !== except && p.toLowerCase() === name.toLowerCase());

function addPlayer(raw) {
  const name = raw.trim();
  if (!name) return false;
  if (taken(name)) { note(T.taken(name)); return false; }
  if (S.players.length >= MAX_PLAYERS) { note(T.max(MAX_PLAYERS)); return false; }
  S.colors.push(freeColor());
  S.scores.push(0);
  S.players.push(name);
  save(); note(""); playerList();
  return true;
}

function playerList() {
  const ul = $(".players");
  const scored = S.scores.some(Boolean);
  $("#reset").hidden = !scored;
  ul.innerHTML = S.players.map((p, i) => `
    <li>${dot(S.colors[i])}<input value="${esc(p)}" data-i="${i}" aria-label="${T.nameOf(i + 1)}" maxlength="16" autocomplete="off" autocapitalize="words" enterkeyhint="done">
    ${scored ? `<span class="score">${T.points(S.scores[i])}</span>` : ""}<button data-remove="${i}" aria-label="${T.remove(esc(p))}">×</button></li>`).join("");
  ul.querySelectorAll("input").forEach(el => {
    const i = +el.dataset.i;
    el.onkeydown = e => { if (e.key === "Enter") el.blur(); };
    el.onchange = () => {
      const name = el.value.trim();
      if (!name || taken(name, i)) {
        note(name ? T.taken(name) : "");
        el.value = S.players[i];
        return;
      }
      S.players[i] = el.value = name;
      el.parentElement.querySelector("button").setAttribute("aria-label", T.remove(name));
      save(); note("");
    };
  });
  ul.querySelectorAll("button").forEach(b => b.onclick = () => {
    for (const list of [S.players, S.colors, S.scores]) list.splice(+b.dataset.remove, 1);
    save(); note(""); playerList();
  });
  const n = S.players.length;
  const set = (id, min, text) => {
    $(id).disabled = n < min;
    $(id + " span").textContent = n < min ? T.need(min - n) : text;
  };
  set("#u", 3, T.uSub);
  set("#w", 2, T.wSub);
}

/* ---------- shared pieces ---------- */
const dot = c => `<i class="dot" style="background:${COLORS[c]}"></i>`;

function screen(theme, title, html, color) {
  app.className = theme;
  if (color === undefined) app.style.removeProperty("--accent");
  else app.style.setProperty("--accent", COLORS[color]);
  app.innerHTML = `<div class="bar"><span>${title}</span><button id="stop">${T.stop}</button></div>${html}`;
  $("#stop").onclick = () => ask(T.stopTitle, T.stopYes, T.stopNo, goHome);
  scrollTo(0, 0);
}

const holdCard = () => `<div class="card" role="button" tabindex="0" aria-label="${T.holdLabel}"></div>`;

// The secret is only in the page while a finger is on the card.
function wireCard(secretHtml, onSeen) {
  const card = $(".card");
  let timer = null, pointer = null;
  const cover = () => { card.classList.remove("open", "holding"); card.innerHTML = `<div class="front">${T.hold}</div>`; };
  const begin = () => {
    if (timer) return;
    card.classList.add("holding");
    timer = setTimeout(() => {
      card.classList.add("open");
      card.innerHTML = `<div aria-live="assertive">${secretHtml}</div>`;
      onSeen();
    }, HOLD_MS);
  };
  const end = () => { clearTimeout(timer); timer = pointer = null; cover(); };
  card.onpointerdown = e => {
    if (pointer !== null || e.button) return;
    pointer = e.pointerId;
    try { card.setPointerCapture(pointer); } catch {}
    begin();
  };
  card.onpointerup = card.onpointercancel = card.onlostpointercapture = e => { if (e.pointerId === pointer) end(); };
  card.oncontextmenu = e => e.preventDefault();
  card.onkeydown = e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!e.repeat) begin(); } };
  card.onkeyup = card.onblur = end;
  coverCard = end;
  cover();
}
let coverCard = () => {};
document.addEventListener("visibilitychange", () => { if (document.hidden) coverCard(); });

/* ---------- Undercover ---------- */
function startUndercover() {
  const pair = [...draw(S.lang === "nl" ? PAIRS_NL : PAIRS, "pairs")];
  if (rand(2)) pair.reverse();
  const n = S.players.length;
  S.game = {
    type: "undercover", phase: "deal", players: [...S.players], turn: 0,
    word: pair[0], odd: pair[1], undercover: rand(n), starter: rand(n), voted: null, gain: []
  };
  render();
}

function undercover(g) {
  const name = i => esc(g.players[i]);
  if (g.phase === "deal") {
    const last = g.turn === g.players.length - 1;
    screen("undercover", T.of(g.turn + 1, g.players.length), `
      <h1>${T.yours(name(g.turn))}</h1>
      ${holdCard()}
      <div class="foot"><button class="btn" id="next" disabled>${last ? T.talk : T.pass(name(g.turn + 1))}</button></div>`, S.colors[g.turn]);
    const isIt = g.turn === g.undercover;
    // Both roles get a line of text, so the card looks alike from across the table.
    wireCard(`<p class="role">${isIt ? T.youAre : T.youAreNot}</p><p class="word">${esc(isIt ? g.odd : g.word)}</p>`, () => { $("#next").disabled = false; });
    $("#next").onclick = () => { if (last) g.phase = "vote"; else g.turn++; render(); };
    return;
  }
  if (g.phase === "vote") {
    screen("undercover", "Undercover", `
      <h1>${T.starts(name(g.starter))}</h1>
      <p class="sub">${T.describe}</p>
      <div class="pick names">${g.players.map((_, i) => `<button data-i="${i}" aria-pressed="false" style="--accent:${COLORS[S.colors[i]]}">${dot(S.colors[i])}<span>${name(i)}</span></button>`).join("")}</div>
      <div class="foot"><button class="btn" id="out" disabled>${T.chooseOut}</button></div>`);
    let chosen = null;
    app.querySelectorAll(".pick button").forEach(b => b.onclick = () => {
      chosen = +b.dataset.i;
      app.querySelectorAll(".pick button").forEach(o => o.setAttribute("aria-pressed", o === b));
      $("#out").disabled = false;
      $("#out").textContent = T.voteOut(g.players[chosen]);
    });
    $("#out").onclick = () => {
      if (g.phase === "end") return; // a double tap must not score twice
      g.voted = chosen;
      g.caught = chosen === g.undercover;
      g.gain = g.players.map((_, i) => g.caught ? +(i !== g.undercover) : i === g.undercover ? 2 : 0);
      g.gain.forEach((points, i) => { S.scores[i] += points; });
      g.phase = "end";
      render();
    };
    return;
  }
  const ranking = g.players.map((_, i) => i).sort((a, b) => S.scores[b] - S.scores[a]);
  screen("undercover", "Undercover", `
    <h1>${g.caught ? T.caught(name(g.undercover)) : T.away(name(g.undercover))}</h1>
    <p class="sub">${g.caught ? T.groupPoint : T.undercoverPoints(name(g.voted), name(g.undercover))}</p>
    <dl class="key">
      <div><dt>${T.oddWord}</dt><dd>${esc(g.odd)}</dd></div>
      <div><dt>${T.others}</dt><dd>${esc(g.word)}</dd></div>
    </dl>
    <h2 class="board-title">${T.score}</h2>
    <ol class="board">${ranking.map(i => `
      <li>${dot(S.colors[i])}<span class="who">${name(i)}</span>${g.gain[i] ? `<span class="gain">+${g.gain[i]}</span>` : ""}<b>${S.scores[i]}</b></li>`).join("")}
    </ol>
    ${endButtons(T.playAgain)}`);
  wireEnd(startUndercover);
}

/* ---------- Wavelength ---------- */
function startWave() {
  const options = S.players.filter(p => p !== S.lastGuesser);
  const guesser = pick(options);
  S.lastGuesser = guesser;
  const [cat, low, high] = draw(S.lang === "nl" ? CATEGORIES_NL : CATEGORIES, "cats");
  S.game = { type: "wave", phase: "look", guesser, cat, low, high, number: 1 + rand(10), guess: null };
  render();
}

function wave(g) {
  const who = esc(g.guesser);
  if (g.phase === "look") {
    screen("wave", "Wavelength", `
      <h1>${T.closeEyes(who)}</h1>
      <p class="sub">${T.look}</p>
      ${holdCard()}
      <div class="foot"><button class="btn" id="next" disabled>${T.seen}</button></div>`);
    wireCard(`<p class="num">${g.number}</p><p class="word">${esc(g.cat)}</p><p class="ends">${T.is(1, esc(g.low))}<br>${T.is(10, esc(g.high))}</p>`,
      () => { $("#next").disabled = false; });
    $("#next").onclick = () => { g.phase = "guess"; render(); };
    return;
  }
  if (g.phase === "guess") {
    screen("wave", "Wavelength", `
      <h1>${esc(g.cat)}</h1>
      <p class="sub">${T.explain(esc(g.low), esc(g.high), who)}</p>
      <div class="pick scale">${Array.from({ length: 10 }, (_, i) => `<button data-n="${i + 1}" aria-pressed="false">${i + 1}</button>`).join("")}</div>
      <div class="foot"><button class="btn" id="lock" disabled>${T.chooseNumber}</button></div>`);
    let chosen = null;
    app.querySelectorAll(".pick button").forEach(b => b.onclick = () => {
      chosen = +b.dataset.n;
      app.querySelectorAll(".pick button").forEach(o => o.setAttribute("aria-pressed", o === b));
      $("#lock").disabled = false;
      $("#lock").textContent = T.guess(chosen);
    });
    $("#lock").onclick = () => { g.guess = chosen; g.phase = "end"; render(); };
    return;
  }
  const off = Math.abs(g.guess - g.number);
  screen("wave", "Wavelength", `
    <h1>${off === 0 ? T.spotOn : off === 1 ? T.close : T.off(off)}</h1>
    <dl class="key">
      <div><dt>${T.theNumber}</dt><dd>${g.number}</dd></div>
      <div><dt>${T.guessOf(who)}</dt><dd>${g.guess}</dd></div>
      <div><dt>${esc(g.cat)}</dt><dd>${T.range(esc(g.low), esc(g.high))}</dd></div>
    </dl>
    ${endButtons(T.nextRound)}`);
  wireEnd(startWave);
}

/* ---------- plumbing ---------- */
const endButtons = again => `<div class="foot stay"><button class="btn" id="again">${again}</button><button class="btn plain" id="home">${T.home}</button></div>`;
function wireEnd(again) {
  $("#stop").remove();
  $("#again").onclick = again;
  $("#home").onclick = goHome;
}
function goHome() { S.game = null; render(); scrollTo(0, 0); }

function render() {
  coverCard = () => {};
  T = TEXT[S.lang] || TEXT.en;
  document.documentElement.lang = S.lang;
  save();
  if (!S.game) menu();
  else if (S.game.type === "undercover") undercover(S.game);
  else wave(S.game);
}

const leave = document.getElementById("leave");
function ask(title, yes, no, onYes) {
  document.getElementById("leave-title").textContent = title;
  document.getElementById("leave-yes").textContent = yes;
  document.getElementById("leave-no").textContent = no;
  document.getElementById("leave-yes").onclick = () => { leave.close(); onYes(); };
  leave.showModal();
}
document.getElementById("leave-no").onclick = () => leave.close();

render();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
