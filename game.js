"use strict";

const $ = (id) => document.getElementById(id);
const intro = $("intro");
const arena = $("arena");
const end = $("end");
const answers = $("answers");
const book = $("book");
const maxLives = 3;
const storageKey = "longdaubo-v1";
let audio;
let sound = false;

function restore() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey));
    const picks = data?.picks;
    const valid = Array.isArray(picks) && picks.length <= stories.length &&
      picks.every((pick, index) => Number.isInteger(pick) && pick >= 0 && pick < stories[index].options.length);
    const best = Number.isInteger(data?.best) && data.best >= 0 && data.best <= stories.length ? data.best : 0;
    const safePicks = valid ? picks : [];
    const awaiting = data?.awaiting === true && safePicks.length > 0;
    return { picks: safePicks, awaiting, best };
  } catch {
    return { picks: [], awaiting: false, best: 0 };
  }
}

let state = restore();
const hits = () => state.picks.filter((pick, index) => pick === stories[index].correct).length;
const lives = () => Math.max(0, maxLives - (state.picks.length - hits()));
const finished = () => lives() === 0 || state.picks.length === stories.length;

function save() {
  state.best = Math.max(state.best, hits());
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // The current round remains playable if browser storage is unavailable.
  }
}

function show(view) {
  for (const screen of [intro, arena, end]) screen.hidden = screen !== view;
  window.scrollTo({ top: 0, behavior: "instant" });
}

function showHome() {
  $("resume").hidden = !state.picks.length || (!state.awaiting && finished());
  $("record").hidden = state.best === 0;
  $("record").textContent = `Kỷ lục của anh Long · ${state.best}/${stories.length} ải trả lời đúng`;
  show(intro);
  $("start").focus({ preventScroll: true });
}

function start() {
  state.picks = [];
  state.awaiting = false;
  save();
  renderRound();
}

function tone(correct) {
  if (!sound || !audio || audio.state !== "running") return;
  const now = audio.currentTime;
  const osc = audio.createOscillator();
  const volume = audio.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(correct ? 520 : 260, now);
  osc.frequency.setValueAtTime(correct ? 780 : 160, now + .09);
  volume.gain.setValueAtTime(.13, now);
  volume.gain.exponentialRampToValueAtTime(.001, now + .27);
  osc.connect(volume).connect(audio.destination);
  osc.start(now);
  osc.stop(now + .28);
}

function renderRound() {
  if (!state.awaiting && finished()) {
    renderEnd();
    return;
  }
  const index = state.picks.length - Number(state.awaiting);
  const story = stories[index];
  const picked = state.awaiting ? state.picks[index] : null;
  const remaining = lives();
  const progress = $("progress");
  progress.value = state.picks.length;
  $("hearts").textContent = `♥ ${remaining}/${maxLives} mạng`;
  $("score").textContent = `${hits() * 100} điểm`;
  document.querySelector(".duel-art").className = `duel-art ${story.color}`;
  $("boss-icon").textContent = story.icon;
  $("boss-name").textContent = story.boss;
  $("round-label").textContent = `Ải ${index + 1}/${stories.length} · ${story.topic}`;
  $("round-title").textContent = story.title;
  $("scene").textContent = story.scene;
  $("question").textContent = story.question;
  answers.replaceChildren();
  story.options.forEach(([label], option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    button.disabled = state.awaiting;
    const key = document.createElement("span");
    key.className = "answer-key";
    key.textContent = "ABC"[option];
    button.append(key, document.createTextNode(label));
    if (state.awaiting && option === story.correct) {
      button.classList.add("good");
      button.append(document.createTextNode(" ✓"));
    }
    if (state.awaiting && option === picked && picked !== story.correct) {
      button.classList.add("bad");
      button.append(document.createTextNode(" ✕"));
    }
    button.addEventListener("click", () => choose(option, index));
    answers.append(button);
  });

  const feedback = $("feedback");
  feedback.hidden = !state.awaiting;
  if (state.awaiting) {
    const correct = picked === story.correct;
    feedback.className = `feedback ${correct ? "good" : "bad"}`;
    $("feedback-title").textContent = correct ? "Trúng ý đàn bò! +100 điểm" : "Bị bò bắt bài! −1 mạng";
    $("feedback-text").textContent = story.options[picked][1];
    const takeaway = $("takeaway");
    const label = document.createElement("strong");
    label.textContent = "Mang đi làm. ";
    takeaway.replaceChildren(label, document.createTextNode(story.lesson));
    $("continue").textContent = finished() ? "Xem kết quả" : "Gặp bò tiếp theo";
  }

  show(arena);
  if (state.awaiting) {
    $("feedback-title").focus();
  } else {
    $("round-title").focus({ preventScroll: true });
  }
}

function choose(option, index) {
  if (state.awaiting || state.picks.length !== index) return;
  state.picks.push(option);
  state.awaiting = true;
  save();
  tone(option === stories[index].correct);
  renderRound();
}

function renderEnd() {
  const won = lives() > 0;
  $("end-icon").textContent = won ? "🏆" : "🐮";
  $("end-title").textContent = won ? "Anh Long chốt kèo!" : "Đàn bò xin thắng ván này";
  $("end-text").textContent = `${hits() * 100} điểm · ${hits()}/${state.picks.length} quyết định đúng · Đã gặp ${state.picks.length}/${stories.length} bò.`;
  const review = $("review");
  review.replaceChildren();
  state.picks.forEach((pick, index) => {
    if (pick === stories[index].correct) return;
    const item = document.createElement("li");
    const story = stories[index];
    item.textContent = `${story.boss} · ${story.lesson}`;
    review.append(item);
  });
  review.hidden = !review.childElementCount;
  show(end);
  $("end-title").focus({ preventScroll: true });
}

for (const story of stories) {
  const card = document.createElement("article");
  card.className = `round-card ${story.color}`;
  const icon = document.createElement("span");
  icon.className = "icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = story.icon;
  const text = document.createElement("div");
  const name = document.createElement("strong");
  name.textContent = story.boss;
  const topic = document.createElement("small");
  topic.textContent = story.topic;
  text.append(name, topic);
  card.append(icon, text);
  $("round-list").append(card);

  const entry = document.createElement("details");
  const summary = document.createElement("summary");
  summary.textContent = story.term;
  const body = document.createElement("p");
  body.textContent = story.lesson;
  entry.append(summary, body);
  $("terms").append(entry);
}

$("start").addEventListener("click", start);
$("resume").addEventListener("click", renderRound);
$("home").addEventListener("click", showHome);
$("end-home").addEventListener("click", showHome);
$("retry").addEventListener("click", start);
$("continue").addEventListener("click", () => {
  if (!state.awaiting) return;
  state.awaiting = false;
  save();
  renderRound();
});
$("open-book").addEventListener("click", () => book.showModal());
$("sound").addEventListener("click", async () => {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) {
    $("sound").disabled = true;
    return;
  }
  if (!sound) {
    try {
      audio ??= new Audio();
      await audio.resume();
    } catch {
      return;
    }
  }
  sound = !sound;
  $("sound").textContent = sound ? "🔊" : "🔇";
  $("sound").setAttribute("aria-pressed", String(sound));
  if (sound) tone(true);
});

document.addEventListener("keydown", (event) => {
  if (arena.hidden || state.awaiting || book.open ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.repeat) return;
  const option = ["1", "2", "3", "a", "b", "c"].indexOf(event.key.toLowerCase());
  if (option < 0) return;
  event.preventDefault();
  choose(option % 3, state.picks.length);
});

$("resume").hidden = !state.picks.length || (!state.awaiting && finished());
$("record").hidden = state.best === 0;
$("record").textContent = `Kỷ lục của anh Long · ${state.best}/${stories.length} ải trả lời đúng`;
