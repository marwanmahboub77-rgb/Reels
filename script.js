const TOTAL_SEC = 60;
let timers = [];
let typeTimer = null;
let tickInterval = null;

function $(id) {
  return document.getElementById(id);
}

function clearAll() {
  timers.forEach((t) => clearTimeout(t));
  timers = [];
  clearInterval(typeTimer);
  clearInterval(tickInterval);
}

function typeText(el, text, speed = 30) {
  if (!el) return;
  clearInterval(typeTimer);
  el.textContent = "";
  const chars = Array.from(text);
  let i = 0;
  typeTimer = setInterval(() => {
    el.textContent += chars[i] || "";
    i += 1;
    if (i >= chars.length) clearInterval(typeTimer);
  }, speed);
}

function setSpeaker(who) {
  const tag = $("speaker-tag");
  const bubble = $("bubble");
  const mIn = $("marouan-in");
  const yIn = $("yassin-in");

  if (who === "yassin") {
    if (tag) tag.textContent = "ياسين";
    bubble?.classList.add("friend-mode");
    yIn?.classList.add("speaking");
    mIn?.classList.remove("speaking");
  } else {
    if (tag) tag.textContent = "مروان";
    bubble?.classList.remove("friend-mode");
    mIn?.classList.add("speaking");
    yIn?.classList.remove("speaking");
  }
}

function runStory() {
  clearAll();

  const pill = $("scene-pill");
  const mathCard = $("math-card");
  const stopScene = $("stop-scene");
  const insideScene = $("inside-scene");
  const bus = $("bus");
  const dashes = $("dashes");
  const marouan = $("marouan-stop");
  const ticket = $("ticket-badge");
  const bubble = $("bubble");
  const label = $("step-label");
  const timerEl = $("timer");
  const progress = $("progress");
  const endCard = $("end-card");

  // إعادة التعيين
  mathCard?.classList.remove("show");
  stopScene?.classList.remove("hide");
  insideScene?.classList.remove("show");
  bus?.classList.remove("arrive", "moving");
  dashes?.classList.remove("run");
  marouan?.classList.remove("to-bus", "back", "walking");
  ticket?.classList.remove("show");
  endCard?.classList.remove("show");
  document.querySelectorAll(".choice").forEach((c) => c.classList.remove("highlight"));

  if (pill) pill.textContent = "المحطة • لغز الفلوس";
  if (timerEl) timerEl.textContent = `00 / ${TOTAL_SEC}s`;
  if (progress) progress.style.width = "0%";

  const start = Date.now();
  tickInterval = setInterval(() => {
    const elapsed = Math.floor((Date.now() - start) / 1000);
    const shown = Math.min(elapsed, TOTAL_SEC);
    if (timerEl) timerEl.textContent = `${String(shown).padStart(2, "0")} / ${TOTAL_SEC}s`;
    if (progress) progress.style.width = `${(shown / TOTAL_SEC) * 100}%`;
    if (elapsed >= TOTAL_SEC) clearInterval(tickInterval);
  }, 250);

  // 00–12ث: المحطة ووصول الطوبيس
  setSpeaker("marouan");
  typeText(bubble, "ياسين، ها هو الطوبيس جاي… عندّي 50 درهم، بلاتي نقطع لينا!");
  if (label) label.textContent = "00–12ث: وصول الطوبيس";
  bus?.classList.add("arrive", "moving");
  dashes?.classList.add("run");
  timers.push(setTimeout(() => {
    bus?.classList.remove("moving");
    dashes?.classList.remove("run");
  }, 2900));

  // 12–18ث: مروان كيتمشى حتى للطوبيس وكيقطع
  timers.push(setTimeout(() => {
    if (label) label.textContent = "12–18ث: مروان كيقطع التذاكر";
    marouan?.classList.add("walking", "to-bus");
    typeText(bubble, "عطينا جوج تذاكر بـ 6 دراهم للوحدة و2 قراعي د الما بـ 3 دراهم.");
  }, 12000));

  timers.push(setTimeout(() => {
    marouan?.classList.remove("walking");
    ticket?.classList.add("show");
  }, 14800));

  // 18–24ث: مروان كيرجع لعند ياسين
  timers.push(setTimeout(() => {
    if (label) label.textContent = "18–24ث: رجع بالتذاكر";
    marouan?.classList.remove("to-bus");
    marouan?.classList.add("walking", "back");
    typeText(bubble, "ها هما التذاكر والما، يلاه نطلعو دابا!");
    timers.push(setTimeout(() => marouan?.classList.remove("walking"), 2600));
  }, 18000));

  // 24–36ث: الدخول لوسط الطوبيس
  timers.push(setTimeout(() => {
    if (pill) pill.textContent = "وسط الطوبيس";
    if (label) label.textContent = "24–36ث: وسط الطوبيس";
    stopScene?.classList.add("hide");
    insideScene?.classList.add("show");
    setSpeaker("yassin");
    typeText(bubble, "بلاتي أ مروان… عطيتي 50 درهم، شحال شاط ليك دابا؟");
  }, 24000));

  // 36–48ث: طرح العملية والاختيارات
  timers.push(setTimeout(() => {
    if (label) label.textContent = "36–48ث: لغز الفلوس";
    mathCard?.classList.add("show");
    setSpeaker("marouan");
    typeText(bubble, "2 تذاكر بـ 6 دراهم، و2 قراعي بـ 3 دراهم… تلفت! احسبها معايا.");
  }, 36000));

  // 48–56ث: تحدي التعليقات
  timers.push(setTimeout(() => {
    if (label) label.textContent = "48–56ث: جاوب فالتعليقات";
    setSpeaker("yassin");
    typeText(bubble, "واش A (38)، ولا B (32)، ولا C (28)؟ اكتب الجواب فالتعليقات!");
  }, 48000));

  // 56–60ث: كشف الجواب
  timers.push(setTimeout(() => {
    document.querySelector('.choice[data-opt="B"]')?.classList.add("highlight");
  }, 55500));

  timers.push(setTimeout(() => {
    endCard?.classList.add("show");
    if (label) label.textContent = "57–60ث: الجواب الصحيح";
  }, 57000));
}

window.addEventListener("DOMContentLoaded", () => {
  runStory();
  $("replay")?.addEventListener("click", runStory);
  $("hide-ui")?.addEventListener("click", () => {
    $("controls")?.classList.add("hidden");
  });
});
