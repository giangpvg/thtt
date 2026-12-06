import { marked } from "marked";
import DOMPurify from "dompurify";
import katex from "katex";
import "katex/dist/katex.min.css";
import "./style.css";
import banks from "./questions.json";
import { selectQuestions, grade, remainingSeconds } from "./quiz.js";

const all = banks.flatMap((b) =>
  b.questions.map((q) => ({ ...q, chapterId: b.id, chapterTitle: b.title })),
);
const byId = new Map(all.map((q) => [q.id, q]));
const KEY = "thtt-study-v1";
const icons = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  book: '<path d="M4 4h6a3 3 0 0 1 3 3v14a4 4 0 0 0-4-3H4zM13 7a3 3 0 0 1 3-3h5v14h-4a4 4 0 0 0-4 3"/>',
  target:
    '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  flag: '<path d="M5 21V4c5-5 9 5 15 0v11c-6 5-10-5-15 0"/>',
  bookmark: '<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4z"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  chart: '<path d="M4 20V10m8 10V4m8 16v-7"/>',
  leaf: '<path d="M5 19C1 7 12 3 21 3c0 10-4 19-16 16Zm0 0L16 8"/>',
  play: '<path d="m9 5 11 7-11 7z"/>',
};
const icon = (name) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[name] || icons.book}</svg>`;
const escape = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const plain = (s) => s.replace(/[*`$]/g, "");
function markdown(source) {
  const formulas = [];
  const text = source.replace(
    /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g,
    (_, display, inline) => {
      const key = `MATHPLACEHOLDER${formulas.length}END`;
      formulas.push(
        katex.renderToString(display || inline, {
          displayMode: !!display,
          throwOnError: false,
          strict: false,
          trust: false,
        }),
      );
      return key;
    },
  );
  const html = marked
    .parse(text, { breaks: false })
    .replace(/MATHPLACEHOLDER(\d+)END/g, (_, i) => formulas[Number(i)]);
  return DOMPurify.sanitize(html);
}
const empty = () => ({
  bookmarks: [],
  progress: {},
  history: [],
  session: null,
});
function readStore() {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || "null");
    if (
      !value ||
      !Array.isArray(value.bookmarks) ||
      !value.progress ||
      !Array.isArray(value.history)
    )
      return empty();
    value.bookmarks = value.bookmarks.filter((id) => byId.has(id));
    const s = value.session;
    if (
      s &&
      (!Array.isArray(s.ids) ||
        !s.ids.length ||
        s.ids.some((id) => !byId.has(id)) ||
        !s.answers ||
        !s.checked ||
        !Array.isArray(s.flags) ||
        !["practice", "exam"].includes(s.mode) ||
        !Number.isInteger(s.index) ||
        s.index < 0 ||
        s.index >= s.ids.length ||
        (s.mode === "exam" && !Number.isFinite(s.deadline)))
    )
      value.session = null;
    return value;
  } catch {
    return empty();
  }
}
let store = readStore();
let view = "home";
let search = "";
let reviewFilter = "all";
let config = null;
const app = document.querySelector("#app");
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    toast(
      "Bộ nhớ trình duyệt không khả dụng. Tiến độ hiện chỉ giữ trong phiên này.",
    );
  }
}
function toast(message) {
  const el = document.querySelector("#toast");
  el.textContent = message;
  el.classList.add("visible");
  clearTimeout(toast.timeout);
  toast.timeout = setTimeout(() => el.classList.remove("visible"), 4500);
}
const wrongIds = () =>
  all.filter((q) => store.progress[q.id]?.correct === false).map((q) => q.id);
const learned = () => all.filter((q) => store.progress[q.id]).length;
const sessionQuestions = () => store.session.ids.map((id) => byId.get(id));
const time = (seconds) =>
  `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
const date = (value) =>
  new Date(value).toLocaleString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
function shell(content) {
  const nav = [
    ["home", "grid", "Góc học tập"],
    ["wrong", "target", "Câu cần ôn lại"],
    ["saved", "bookmark", "Câu đã lưu"],
    ["history", "clock", "Lịch sử làm bài"],
  ];
  app.innerHTML = `<aside class="sidebar"><a href="#" class="brand" data-action="nav" data-view="home"><img class="brand-mark" src="${import.meta.env.BASE_URL}image.png" alt="Logo Góc ôn tập" width="72" height="72"><span>THTT<span class="brand-sub">GÓC ÔN TẬP</span></span></a><div class="nav-caption">KHÔNG GIAN CỦA BẠN</div><nav aria-label="Điều hướng chính">${nav.map(([id, ic, label]) => `<button class="nav-item ${view === id ? "active" : ""}" data-action="nav" data-view="${id}">${icon(ic)}<span>${label}</span>${id === "wrong" && wrongIds().length ? `<b>${wrongIds().length}</b>` : ""}</button>`).join("")}</nav><div class="sidebar-note">${icon("leaf")}<h3>Mỗi ngày một chút.</h3><p>Hiểu thêm một câu hôm nay,<br>vững hơn một phần ngày mai.</p><div class="mini-line"></div><span>TRUY HỒI THÔNG TIN<br>& TÌM KIẾM WEB</span></div><div class="local-note">${icon("check")} Tiến độ lưu trên thiết bị này</div></aside><div class="workspace"><header class="topbar"><div><span class="breadcrumb">Không gian học tập</span><span class="breadcrumb-sep">/</span><strong>${view === "quiz" ? "Đang làm bài" : view === "result" ? "Kết quả" : nav.find((n) => n[0] === view)?.[2] || "Góc học tập"}</strong></div><span class="course-chip">Học phần THTT</span></header><main id="main">${content}</main><footer>Được tạo từ bộ câu hỏi ôn tập của bạn.<span>Học để hiểu, luyện để nhớ.</span></footer></div><dialog id="modal"></dialog>`;
}
function metrics() {
  const done = learned();
  const correct = all.filter((q) => store.progress[q.id]?.correct).length;
  return `<div class="metrics"><div class="metric">${icon("book")}<div><strong>${all.length}</strong><span>Câu hỏi trong thư viện</span></div><small>${banks.length} chương kiến thức</small></div><div class="metric">${icon("check")}<div><strong>${done}<em> / ${all.length}</em></strong><span>Câu đã luyện</span></div><small>${Math.round((done / all.length) * 100)}% hành trình</small></div><div class="metric">${icon("chart")}<div><strong>${done ? Math.round((correct / done) * 100) : 0}<em>%</em></strong><span>Độ chính xác gần nhất</span></div><small>${wrongIds().length} câu cần ôn lại</small></div></div>`;
}
function home() {
  shell(
    `<div class="page-heading"><div class="eyebrow">CHẬM MÀ CHẮC · VỮNG KIẾN THỨC</div><h1>Hôm nay, mình ôn gì?</h1><p>Chọn một chương, bắt đầu một chút. Mọi tiến bộ đều được ghi lại.</p></div><section class="hero"><div class="hero-copy"><span class="hero-label">MỘT PHIÊN HỌC, THÊM TỰ TIN</span><h2>Biến kiến thức<br>thành phản xạ.</h2><p>Luyện từng câu để hiểu sâu, hoặc thử sức<br class="desktop"> với một đề thi có thời gian.</p><div class="hero-actions"><button class="btn lime" data-action="configure" data-mode="practice">${icon("play")} Bắt đầu ôn luyện</button><button class="btn hero-secondary" data-action="configure" data-mode="exam">${icon("clock")} Thi thử</button></div></div><div class="hero-art" aria-hidden="true"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="art-card"><span>kiến thức</span><div class="art-nodes"><i></i><i></i><i></i><i></i><i></i></div><b>hiểu → nhớ → vận dụng</b><div class="art-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div><span class="art-stamp">mỗi lần luyện<br>một bước tiến</span></div></section>${store.session && !store.session.finished ? `<section class="resume"><div>${icon("clock")}<span><strong>Bạn có một bài đang làm</strong><small>${store.session.mode === "exam" ? "Thi thử" : "Ôn luyện"} · Đã chọn ${Object.keys(store.session.answers).length}/${store.session.ids.length} câu</small></span></div><button class="btn small" data-action="resume">Tiếp tục làm bài</button></section>` : ""}${metrics()}<section class="library"><div class="section-heading"><div><h2>Thư viện chương học <span>${banks.length}</span></h2><p>Đi từ nền tảng đến bài tập vận dụng.</p></div><label class="search">${icon("search")}<input id="search" type="search" placeholder="Tìm chương học…" aria-label="Tìm chương học" value="${escape(search)}"></label></div><div class="chapter-grid" id="chapters">${chapterCards()}</div><p class="library-note">Thư viện hiển thị các bộ câu hỏi hiện có. Các chương sẽ tự bổ sung khi bạn thêm bộ câu hỏi và cập nhật dữ liệu.</p></section>`,
  );
}
function chapterCards() {
  const query = search
    .toLocaleLowerCase("vi")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
  const filtered = banks.filter((b) =>
    `${b.id} ${b.title}`
      .toLocaleLowerCase("vi")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .includes(query),
  );
  return filtered.length
    ? filtered
        .map((b, index) => {
          const done = b.questions.filter((q) => store.progress[q.id]).length;
          const theory = b.questions.filter((q) => q.section === 1).length;
          const title = b.id === "01" ? "Tổng quan & mô hình Boole" : b.title;
          return `<button class="chapter-card" data-action="start-chapter" data-chapter="${b.id}"><div class="chapter-top"><span class="chapter-number">CHƯƠNG ${b.id}</span><span class="chapter-icon tone-${index % 4}">${icon(["book", "target", "chart", "grid"][index % 4])}</span></div><h3>${escape(title)}</h3><p>${b.questions.length} câu hỏi <span>·</span> ${theory} lý thuyết <span>·</span> ${b.questions.length - theory} bài tập</p><div class="chapter-bottom"><div class="progress-track"><span style="width:${(done / b.questions.length) * 100}%"></span></div><span>${done ? `${done}/${b.questions.length} đã luyện` : "Chưa bắt đầu"}</span><b>Vào học</b></div></button>`;
        })
        .join("")
    : '<div class="empty-state"><h3>Chưa tìm thấy chương này</h3><p>Thử một từ khóa khác, chẳng hạn “Boole” hoặc “phân loại”.</p></div>';
}
function collection(kind) {
  const ids = kind === "wrong" ? wrongIds() : store.bookmarks;
  const items = ids.map((id) => byId.get(id)).filter(Boolean);
  shell(
    `<div class="page-heading"><div class="eyebrow">ÔN CÓ TRỌNG TÂM</div><h1>${kind === "wrong" ? "Hiểu lại, nhớ lâu hơn." : "Dành lại để ôn sâu."}</h1><p>${kind === "wrong" ? "Những câu trả lời sai gần nhất. Trả lời đúng để đưa câu ra khỏi danh sách." : "Những câu bạn đánh dấu, luôn ở đây khi cần."}</p></div><div class="section-heading"><h2>${items.length} câu hỏi</h2>${items.length ? `<button class="btn primary" data-action="configure" data-mode="practice" data-pool="${kind}">${icon("play")} Luyện danh sách này</button>` : ""}</div><div class="question-list">${items.length ? items.map((q) => `<article class="list-card"><span class="eyebrow">CHƯƠNG ${q.chapterId} · CÂU ${q.number}</span><div class="prose">${markdown(q.prompt)}</div><button class="btn small" data-action="single" data-id="${q.id}">Luyện câu này</button></article>`).join("") : `<div class="empty-state">${icon(kind === "wrong" ? "target" : "bookmark")}<h3>${kind === "wrong" ? "Một khởi đầu mới" : "Chưa có câu đã lưu"}</h3><p>${kind === "wrong" ? "Các câu cần luyện thêm sẽ xuất hiện ở đây sau khi chấm." : "Nhấn biểu tượng đánh dấu khi làm bài để lưu câu hỏi."}</p><button class="btn primary" data-action="nav" data-view="home">Về góc học tập</button></div>`}</div>`,
  );
}
function history() {
  shell(
    `<div class="page-heading"><div class="eyebrow">NHÌN LẠI HÀNH TRÌNH</div><h1>Tiến bộ qua từng bài.</h1><p>Kết quả các bài đã hoàn thành trên thiết bị này.</p></div>${metrics()}<div class="history-list">${
      store.history.length
        ? [...store.history]
            .reverse()
            .map(
              (h) =>
                `<article class="history-card"><div class="history-score">${h.correct}<small>/${h.total}</small></div><div><h3>${h.mode === "exam" ? "Thi thử" : "Ôn luyện"} · ${escape(h.label)}</h3><p>${date(h.at)} · ${h.percent}% chính xác · ${h.skipped} câu bỏ trống</p></div><span class="badge">Đã hoàn thành</span></article>`,
            )
            .join("")
        : '<div class="empty-state"><h3>Hành trình bắt đầu từ bài đầu tiên</h3><p>Hoàn thành một bài để ghi lại kết quả ở đây.</p><button class="btn primary" data-action="configure" data-mode="practice">Bắt đầu ôn luyện</button></div>'
    }</div>`,
  );
}
function openConfig({ mode = "practice", chapter = "", pool = "" } = {}) {
  config = { mode, chapter, pool };
  const modal = document.querySelector("#modal");
  modal.innerHTML = `<form id="config-form"><div class="modal-heading"><div><span class="eyebrow">THIẾT KẾ PHIÊN HỌC CỦA BẠN</span><h2>Bắt đầu một bước tiến.</h2></div><button type="button" class="icon-btn" data-action="close" aria-label="Đóng">${icon("close")}</button></div><div class="mode-picker"><label><input type="radio" name="mode" value="practice" ${mode === "practice" ? "checked" : ""}>${icon("book")}<strong>Ôn luyện</strong><span>Chọn đáp án, xem giải thích ngay</span></label><label><input type="radio" name="mode" value="exam" ${mode === "exam" ? "checked" : ""}>${icon("clock")}<strong>Thi thử</strong><span>Tính giờ & chấm khi nộp bài</span></label></div>${pool ? `<p class="pool-note">Nguồn: ${pool === "wrong" ? "Câu cần ôn lại" : "Câu đã lưu"}</p>` : ""}<label class="field">Chương học<select name="chapter"><option value="">Tất cả chương</option>${banks.map((b) => `<option value="${b.id}" ${chapter === b.id ? "selected" : ""}>${b.id} · ${escape(b.title)}</option>`).join("")}</select></label><div class="form-row"><label class="field">Phần kiến thức<select name="section"><option value="all">Tất cả kiến thức</option><option value="1">I · Lý thuyết & thuật toán</option><option value="2">II · Bài tập vận dụng</option></select></label><label class="field">Số câu<select name="count"><option value="10">10 câu</option><option value="20" selected>20 câu</option><option value="30">30 câu</option><option value="45">45 câu</option><option value="all">Tất cả câu phù hợp</option></select></label></div><label class="field" id="duration-field">Thời gian thi<select name="duration"><option value="15">15 phút</option><option value="30" selected>30 phút</option><option value="45">45 phút</option><option value="60">60 phút</option><option value="90">90 phút</option></select></label><label class="checkbox"><input type="checkbox" name="shuffle" checked> Trộn thứ tự câu hỏi</label><p class="config-summary" id="config-summary"></p>${store.session && !store.session.finished ? '<p class="pool-note">Bắt đầu bài mới sẽ thay thế bài đang làm.</p>' : ""}<button class="btn primary full" type="submit">${icon("play")} Bắt đầu làm bài</button></form>`;
  modal.showModal();
  updateConfig();
}
function configSelection() {
  const form = document.querySelector("#config-form");
  const data = new FormData(form);
  return {
    mode: data.get("mode"),
    chapters: data.get("chapter") ? [data.get("chapter")] : [],
    section: data.get("section"),
    count: data.get("count"),
    random: data.has("shuffle"),
    ids:
      config.pool === "wrong"
        ? wrongIds()
        : config.pool === "saved"
          ? store.bookmarks
          : null,
    duration: Number(data.get("duration")),
  };
}
function updateConfig() {
  const selection = configSelection();
  const questions = selectQuestions(all, { ...selection, random: false });
  document.querySelector("#duration-field").hidden = selection.mode !== "exam";
  document.querySelector("#config-summary").textContent =
    `${questions.length} câu phù hợp sẽ được đưa vào bài${selection.mode === "exam" ? ` · ${selection.duration} phút` : " · Học theo nhịp của bạn"}.`;
  document.querySelector('#config-form button[type="submit"]').disabled =
    !questions.length;
}
function startSession(items, mode, duration = 30) {
  const chapters = [...new Set(items.map((q) => q.chapterId))];
  const label =
    chapters.length === 1
      ? `Chương ${chapters[0]}`
      : `${chapters.length} chương tổng hợp`;
  store.session = {
    ids: items.map((q) => q.id),
    mode,
    index: 0,
    answers: {},
    checked: {},
    flags: [],
    started: Date.now(),
    deadline: mode === "exam" ? Date.now() + duration * 60000 : null,
    finished: false,
    label,
  };
  save();
  view = "quiz";
  render();
}
function record(q, answer) {
  store.progress[q.id] = {
    correct: answer === q.answer,
    answer,
    at: Date.now(),
  };
}
function quiz() {
  const s = store.session;
  if (!s) {
    view = "home";
    home();
    return;
  }
  const q = byId.get(s.ids[s.index]);
  const locked = s.finished || (s.mode === "practice" && s.checked[q.id]);
  const selected = s.answers[q.id];
  const answered = Object.keys(s.answers).length;
  const markedCount = s.flags.length;
  const showAnswer = locked;
  shell(
    `<div class="quiz-heading"><div><span class="eyebrow">${s.finished ? "XEM LẠI BÀI LÀM" : s.mode === "exam" ? "CHẾ ĐỘ THI THỬ" : "CHẾ ĐỘ ÔN LUYỆN"} · ${escape(s.label)}</span><h1>${s.finished ? "Mỗi câu là một bài học." : "Tập trung vào câu hiện tại."}</h1></div>${s.mode === "exam" && !s.finished ? `<div class="timer" role="timer" aria-label="Thời gian còn lại">${icon("clock")}<strong id="timer">${time(remainingSeconds(s.deadline))}</strong></div>` : '<span class="quiet-tag">Học theo nhịp của bạn</span>'}</div><div class="quiz-layout"><section class="question-panel"><div class="question-toolbar"><span class="badge">Câu ${s.index + 1} / ${s.ids.length}</span><span class="muted">Chương ${q.chapterId} · Câu gốc ${q.number} · Phần ${q.section === 1 ? "I" : "II"}</span><button class="icon-btn ${store.bookmarks.includes(q.id) ? "bookmarked" : ""}" data-action="bookmark" aria-label="${store.bookmarks.includes(q.id) ? "Bỏ lưu câu hỏi" : "Lưu câu hỏi"}" aria-pressed="${store.bookmarks.includes(q.id)}">${icon("bookmark")}</button></div>${q.related?.length ? `<details class="shared-data related-data" open><summary>Thông tin từ câu liên quan</summary>${q.related.map((ref) => `<div class="prose"><strong>Câu gốc ${ref.number}</strong>${ref.context && ref.context !== q.context ? markdown(ref.context) : ""}${markdown(ref.prompt)}</div>`).join("")}</details>` : ""}${q.context ? `<details class="shared-data" open><summary>Dữ liệu dùng cho câu hỏi</summary><div class="prose">${markdown(q.context)}</div></details>` : ""}<div class="question-prompt prose">${markdown(q.prompt)}</div><div class="options" role="group" aria-label="Các phương án trả lời">${q.options.map((option, i) => `<button class="option ${selected === i ? "selected" : ""} ${showAnswer && i === q.answer ? "correct" : ""} ${showAnswer && selected === i && i !== q.answer ? "incorrect" : ""}" data-action="answer" data-answer="${i}" aria-pressed="${selected === i}" ${locked ? "disabled" : ""}><span class="option-letter">${"ABCD"[i]}</span><span class="prose">${markdown(option)}</span>${showAnswer && i === q.answer ? icon("check") : showAnswer && selected === i ? icon("close") : ""}</button>`).join("")}</div>${showAnswer ? `<section class="explanation"><div class="answer-status ${selected === q.answer ? "" : "is-wrong"}">${icon(selected === q.answer ? "check" : "book")}<strong>${selected === q.answer ? "Chính xác. Tiếp tục phát huy!" : selected === undefined ? `Bạn đã bỏ trống · Đáp án ${"ABCD"[q.answer]}` : `Chưa chính xác · Đáp án ${"ABCD"[q.answer]}`}</strong></div><h3>Giải thích chi tiết</h3><div class="prose">${markdown(q.explanation)}</div></section>` : ""}<div class="question-controls"><button class="btn" data-action="previous" ${s.index === 0 ? "disabled" : ""}>Câu trước</button><button class="btn flag-button ${s.flags.includes(q.id) ? "flagged" : ""}" data-action="flag">${icon("flag")} ${s.flags.includes(q.id) ? "Đã đánh dấu" : "Xem lại sau"}</button><button class="btn primary" data-action="next">${s.index === s.ids.length - 1 ? (s.finished ? "Về kết quả" : "Hoàn thành") : "Câu tiếp theo"}</button></div><p class="keyboard-note">Phím 1–4 để chọn đáp án · Enter để sang câu tiếp theo</p></section><aside class="quiz-aside"><div class="map-header"><h2>Tiến độ bài làm</h2><span>${answered}/${s.ids.length}</span></div><div class="progress-track"><span style="width:${(answered / s.ids.length) * 100}%"></span></div><div class="question-map">${s.ids
      .map((id, i) => {
        const item = byId.get(id);
        const has = Number.isInteger(s.answers[id]);
        const revealed = s.finished || (s.mode === "practice" && s.checked[id]);
        return `<button class="map-cell ${i === s.index ? "current" : ""} ${revealed ? (s.answers[id] === item.answer ? "right" : "wrong") : has ? "answered" : ""} ${s.flags.includes(id) ? "flagged" : ""}" data-action="jump" data-index="${i}" aria-label="Câu ${i + 1}${s.flags.includes(id) ? ", đánh dấu xem lại" : ""}" ${i === s.index ? 'aria-current="step"' : ""}>${i + 1}</button>`;
      })
      .join(
        "",
      )}</div><div class="map-legend"><span><i class="answered"></i>Đã chọn</span><span><i></i>Chưa chọn</span><span><i class="flagged"></i>Xem lại (${markedCount})</span></div><button class="btn ${s.finished ? "" : "primary"} full" data-action="${s.finished ? "results" : "submit"}">${s.finished ? "Về kết quả" : s.mode === "exam" ? "Nộp bài thi" : "Kết thúc ôn luyện"}</button><button class="text-btn full" data-action="nav" data-view="home">${s.finished ? "Về góc học tập" : "Lưu & về góc học tập"}</button><p class="aside-note">${s.mode === "exam" && !s.finished ? "Bài tự nộp khi hết giờ. Đồng hồ vẫn chạy khi bạn rời trang." : "Đọc kỹ lời giải, kể cả khi bạn đã chọn đúng."}</p></aside></div>`,
  );
}
function finish() {
  const s = store.session;
  if (!s || s.finished) return;
  const items = sessionQuestions();
  items.forEach((q) => {
    if (s.mode === "exam" || !s.checked[q.id]) {
      if (Number.isInteger(s.answers[q.id])) record(q, s.answers[q.id]);
    }
  });
  s.finished = true;
  s.ended = Date.now();
  const result = grade(items, s.answers);
  store.history.push({ ...result, mode: s.mode, label: s.label, at: s.ended });
  store.history = store.history.slice(-100);
  save();
  view = "result";
  render();
}
function confirmSubmit() {
  const s = store.session;
  const skipped = s.ids.length - Object.keys(s.answers).length;
  const modal = document.querySelector("#modal");
  modal.innerHTML = `<div class="modal-heading"><h2>${s.mode === "exam" ? "Nộp bài thi?" : "Kết thúc phiên ôn?"}</h2><button class="icon-btn" data-action="close" aria-label="Đóng">${icon("close")}</button></div><p>Bạn đã chọn ${s.ids.length - skipped}/${s.ids.length} câu.${skipped ? ` Còn ${skipped} câu bỏ trống và được tính là chưa đúng.` : ""}</p><p>Kết quả và lời giải sẽ xuất hiện sau khi hoàn thành.</p><div class="modal-actions"><button class="btn" data-action="close">Tiếp tục làm</button><button class="btn primary" data-action="finish">${s.mode === "exam" ? "Nộp bài" : "Xem kết quả"}</button></div>`;
  modal.showModal();
}
function results() {
  const s = store.session;
  if (!s?.finished) {
    view = "home";
    home();
    return;
  }
  const items = sessionQuestions();
  const result = grade(items, s.answers);
  const filtered = items.filter(
    (q) => reviewFilter !== "wrong" || s.answers[q.id] !== q.answer,
  );
  shell(
    `<div class="page-heading"><div class="eyebrow">${s.mode === "exam" ? "THI THỬ" : "ÔN LUYỆN"} HOÀN THÀNH · ${escape(s.label)}</div><h1>Một bước tiến đã được ghi lại.</h1><p>Dành một chút thời gian xem lại những câu còn vướng nhé.</p></div><section class="result-banner"><div class="score-ring" style="--score:${result.percent}%"><span><strong>${result.percent}<small>%</small></strong><em>độ chính xác</em></span></div><div class="result-copy"><h2>${result.percent >= 80 ? "Kiến thức đang rất vững!" : result.percent >= 50 ? "Bạn đang đi đúng hướng." : "Mỗi lần luyện là một lần hiểu hơn."}</h2><p>${result.correct} câu đúng trên ${result.total} câu · Thời gian ${time(Math.floor((s.ended - s.started) / 1000))}</p><div class="result-counts"><span><b>${result.correct}</b> Đúng</span><span><b>${result.wrong}</b> Sai</span><span><b>${result.skipped}</b> Bỏ trống</span></div></div><div class="result-actions"><button class="btn lime" data-action="retry">Luyện câu sai & bỏ trống</button><button class="btn hero-secondary" data-action="configure" data-mode="${s.mode}">Làm một bài mới</button></div></section><div class="section-heading"><div><h2>Xem lại & hiểu rõ</h2><p>Đối chiếu lựa chọn của bạn với lời giải chi tiết.</p></div><div class="filter-tabs"><button class="${reviewFilter === "all" ? "active" : ""}" data-action="filter-review" data-filter="all">Tất cả (${result.total})</button><button class="${reviewFilter === "wrong" ? "active" : ""}" data-action="filter-review" data-filter="wrong">Cần ôn (${result.total - result.correct})</button></div></div><div class="review-list">${filtered.length ? filtered.map((q) => `<button class="review-row" data-action="review" data-index="${s.ids.indexOf(q.id)}"><span class="review-status ${s.answers[q.id] === q.answer ? "right" : "wrong"}">${icon(s.answers[q.id] === q.answer ? "check" : "close")}</span><div><span class="eyebrow">CHƯƠNG ${q.chapterId} · CÂU ${q.number}</span><p>${escape(plain(q.prompt))}</p></div><span class="review-choice">${s.answers[q.id] === undefined ? "Bỏ trống" : `Chọn ${"ABCD"[s.answers[q.id]]}`}<b>Đáp án ${"ABCD"[q.answer]}</b></span></button>`).join("") : '<div class="empty-state"><h3>Tuyệt vời, không có câu nào cần ôn lại.</h3></div>'}</div>`,
  );
}
function render() {
  if (view === "home") home();
  else if (view === "wrong" || view === "saved") collection(view);
  else if (view === "history") history();
  else if (view === "quiz") quiz();
  else results();
}
function move(delta) {
  const s = store.session;
  if (delta === 1 && s.index === s.ids.length - 1) {
    if (s.finished) {
      view = "result";
      render();
    } else confirmSubmit();
    return;
  }
  s.index = Math.max(0, Math.min(s.ids.length - 1, s.index + delta));
  save();
  quiz();
  window.scrollTo(0, 0);
}
app.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button || button.disabled) return;
  event.preventDefault();
  const action = button.dataset.action;
  const s = store.session;
  if (action === "nav") {
    view = button.dataset.view;
    render();
    window.scrollTo(0, 0);
  } else if (action === "start-chapter") {
    const items = selectQuestions(all, {
      chapters: [button.dataset.chapter],
      section: "all",
      count: "all",
      random: true,
    });
    if (items.length) {
      startSession(items, "practice");
      window.scrollTo(0, 0);
    }
  } else if (action === "configure")
    openConfig({
      mode: button.dataset.mode,
      chapter: button.dataset.chapter,
      pool: button.dataset.pool,
    });
  else if (action === "close") document.querySelector("#modal").close();
  else if (action === "resume") {
    view = "quiz";
    render();
  } else if (action === "single")
    startSession([byId.get(button.dataset.id)], "practice");
  else if (action === "answer") {
    if (s.finished || (s.mode === "practice" && s.checked[s.ids[s.index]]))
      return;
    const q = byId.get(s.ids[s.index]);
    s.answers[q.id] = Number(button.dataset.answer);
    if (s.mode === "practice") {
      s.checked[q.id] = true;
      record(q, s.answers[q.id]);
    }
    save();
    quiz();
  } else if (action === "bookmark") {
    const id = s.ids[s.index];
    store.bookmarks = store.bookmarks.includes(id)
      ? store.bookmarks.filter((x) => x !== id)
      : [...store.bookmarks, id];
    save();
    quiz();
  } else if (action === "flag") {
    const id = s.ids[s.index];
    s.flags = s.flags.includes(id)
      ? s.flags.filter((x) => x !== id)
      : [...s.flags, id];
    save();
    quiz();
  } else if (action === "next") move(1);
  else if (action === "previous") move(-1);
  else if (action === "jump") {
    s.index = Number(button.dataset.index);
    save();
    quiz();
    window.scrollTo(0, 0);
  } else if (action === "submit") confirmSubmit();
  else if (action === "finish") finish();
  else if (action === "results") {
    view = "result";
    render();
  } else if (action === "filter-review") {
    reviewFilter = button.dataset.filter;
    results();
  } else if (action === "review") {
    s.index = Number(button.dataset.index);
    view = "quiz";
    save();
    quiz();
    window.scrollTo(0, 0);
  } else if (action === "retry") {
    const missed = sessionQuestions().filter(
      (q) => s.answers[q.id] !== q.answer,
    );
    if (!missed.length)
      toast("Bạn đã trả lời đúng tất cả câu hỏi. Hãy thử một bài mới!");
    else startSession(missed, "practice");
  }
});
app.addEventListener("input", (event) => {
  if (event.target.id === "search") {
    search = event.target.value;
    document.querySelector("#chapters").innerHTML = chapterCards();
  }
});
app.addEventListener("change", (event) => {
  if (event.target.closest("#config-form")) updateConfig();
});
app.addEventListener("submit", (event) => {
  if (event.target.id !== "config-form") return;
  event.preventDefault();
  const selection = configSelection();
  const items = selectQuestions(all, selection);
  if (items.length) startSession(items, selection.mode, selection.duration);
});
document.addEventListener("keydown", (event) => {
  if (
    view !== "quiz" ||
    document.querySelector("dialog[open]") ||
    event.target.matches("input,select,textarea,button,a,summary") ||
    event.ctrlKey ||
    event.metaKey ||
    event.altKey
  )
    return;
  if (/^[1-4]$/.test(event.key)) {
    document
      .querySelector(
        `[data-action="answer"][data-answer="${Number(event.key) - 1}"]`,
      )
      ?.click();
    event.preventDefault();
  }
  if (event.key === "Enter") {
    document.querySelector('[data-action="next"]')?.click();
    event.preventDefault();
  }
});
setInterval(() => {
  const s = store.session;
  if (!s || s.finished || s.mode !== "exam") return;
  const seconds = remainingSeconds(s.deadline);
  const el = document.querySelector("#timer");
  if (el) {
    el.textContent = time(seconds);
    el.parentElement.classList.toggle("urgent", seconds < 60);
  }
  if (seconds === 0) {
    finish();
    toast("Đã hết giờ. Bài thi đã được tự động nộp.");
  }
}, 1000);
render();
if (
  store.session &&
  !store.session.finished &&
  store.session.mode === "exam" &&
  remainingSeconds(store.session.deadline) === 0
)
  finish();
