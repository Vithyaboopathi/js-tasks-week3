// 1
const quotes = ["Stay curious", "Keep building", "Learn daily"];
quote.innerText = quotes[Math.floor(Math.random() * quotes.length)];

// 2
function changeOwnColor(btn) {
  btn.style.color = "red";
}

// 3
let clicks = 0;
function countClicks() {
  clickCount.innerText = ++clicks;
}

// 4
hour.innerText = new Date().getHours();

// 5
function toggleUnderline() {
  decorate.style.textDecoration =
    decorate.style.textDecoration === "underline" ? "none" : "underline";
}

// 6
function changeLastBg() {
  document.querySelector("section:last-of-type").style.background = "lightblue";
}

// 7
paraCount.innerText = "Paragraphs: " + document.querySelectorAll("p").length;

// 8
function showLength(el) {
  lengthMsg.innerText = el.value.length;
}

// 9
function hideLastItem() {
  list.lastElementChild.style.display = "none";
}

// 10
window.onresize = () => (windowWidth.innerText = window.innerWidth);

// 11
function changeLineHeight() {
  lineHeight.style.lineHeight = "3";
}

// 12
function numberKey(e) {
  if (!isNaN(e.key)) numMsg.innerText = "Number pressed";
}

// 13
function changeLinkFont() {
  document.querySelectorAll("a").forEach((a) => (a.style.fontStyle = "italic"));
}

// 14
radioCount.innerText =
  "Radios: " + document.querySelectorAll("input[type=radio]").length;

// 15
function toggleFooter() {
  footer.hidden = !footer.hidden;
}

// 17
function randomBorder() {
  borderDiv.style.border = `3px solid hsl(${Math.random() * 360},70%,50%)`;
}

// 18
protocol.innerText = location.protocol;

// 19
function clearTextareas() {
  document.querySelectorAll("textarea").forEach((t) => (t.value = ""));
}

// 20
function toggleTransform() {
  transform.style.textTransform =
    transform.style.textTransform === "uppercase" ? "lowercase" : "uppercase";
}

// 21
function changeHeaderBg() {
  header.style.background = "orange";
}

// 22
liCount.innerText = "List items: " + document.querySelectorAll("li").length;

// 23
function capsCheck(e) {
  capsMsg.innerText = e.getModifierState("CapsLock") ? "Caps Lock ON" : "";
}

// 24
function hideButtons() {
  document
    .querySelectorAll("button")
    .forEach((b) => (b.style.display = "none"));
}

// 25
function doubleClickMsg() {
  alert("Double clicked");
}

// 26
function lowercaseOnly(el) {
  el.value = el.value.replace(/[^a-z]/g, "");
}

// 27
function saveLocal() {
  localStorage.setItem("text", saveText.value);
}

// 28
visibleCount.innerText =
  "Visible elements: " +
  [...document.body.querySelectorAll("*")].filter((e) => e.offsetParent).length;

// 29
function toggleOutline() {
  document
    .querySelectorAll("input")
    .forEach((i) => (i.style.outline = i.style.outline ? "" : "2px solid red"));
}

// 30
let visits = localStorage.getItem("visits") || 0;
localStorage.setItem("visits", ++visits);
visitCount.innerText = "Visits: " + visits;

// 31
function removeDuplicates() {
  const seen = new Set();
  dupList.innerHTML = [...dupList.children]
    .filter((li) => !seen.has(li.innerText) && seen.add(li.innerText))
    .map((li) => `<li>${li.innerText}</li>`)
    .join("");
}

// 32
function checkLeap() {
  const y = +year.value;
  alert(y % 4 === 0 ? "Leap Year" : "Not Leap");
}

// 33
function switchTheme() {
  theme.href = theme.href.includes("style1") ? "style2.css" : "style1.css";
}

// 34
document.addEventListener("visibilitychange", () =>
  alert("Visibility changed")
);

// 35
fullForm.oninput = () => {
  submitBtn.disabled = ![...fullForm.elements].every((i) => i.value);
};

// 36
function replaceText() {
  document.querySelectorAll("p").forEach((p) => (p.innerText = "Replaced!"));
}

// 37
document
  .querySelectorAll(".multi")
  .forEach(
    (t) =>
      (t.oninput = () =>
        (totalChars.innerText = [...document.querySelectorAll(".multi")].reduce(
          (a, t) => a + t.value.length,
          0
        )))
  );

// 38
let frozen = false;
function toggleScroll() {
  document.body.style.overflow = frozen ? "" : "hidden";
  frozen = !frozen;
}

// 39
window.onbeforeunload = () => "Are you sure?";

// 41
function toggleReadonly() {
  document.querySelectorAll("input").forEach((i) => (i.readOnly = !i.readOnly));
}

// 42
function camelCase(el) {
  el.value = el.value
    .toLowerCase()
    .replace(/[^a-z ]/g, "")
    .replace(/ (.)/g, (m, g) => g.toUpperCase());
}

// 43
function highlightHover() {
  document.body.style.background = "#fffae6";
}

// 44
window.addEventListener("offline", () => alert("Internet lost"));

// 45
function selectText() {
  selectAll.select();
}

// 46
disabledCount.innerText =
  "Disabled: " + document.querySelectorAll(":disabled").length;

// 47
function toggleTables() {
  document.querySelectorAll("table").forEach((t) => (t.hidden = !t.hidden));
}

// 49
function confirmDelete() {
  if (confirm("Are you sure?")) alert("Deleted");
}

// 50
function changeLang() {
  document.documentElement.lang =
    document.documentElement.lang === "en" ? "fr" : "en";
}
