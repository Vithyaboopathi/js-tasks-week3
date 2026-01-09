// 1
const h = new Date().getHours();
greet.textContent = h < 12 ? "Morning" : h < 18 ? "Afternoon" : "Evening";

// 2
function changeHeadingColor() {
  document.querySelectorAll("h3").forEach((h) => (h.style.color = "red"));
}

// 3
function enterMsg(e) {
  if (e.key === "Enter") enterMsg.textContent = "Enter pressed";
}

// 4
browser.textContent = navigator.appName;

// 5
letterSpace.style.letterSpacing = "5px";

// 6
function changeSectionBg() {
  oneSection.style.background = "lightblue";
}

// 7
linkCount.textContent = document.links.length;

// 8
function reverseText(el) {
  reverseOut.textContent = el.value.split("").reverse().join("");
}

// 9
function hideFirst() {
  list1.firstElementChild.style.display = "none";
}

// 10
screenSize.textContent = screen.width + " x " + screen.height;

// 11
let rtl = false;
function toggleDir() {
  directionText.dir = rtl ? "ltr" : "rtl";
  rtl = !rtl;
}

// 12
function blurMsg() {
  blurOut.textContent = "Lost focus";
}

// 13
function evenParaColor() {
  document
    .querySelectorAll("p:nth-child(even)")
    .forEach((p) => (p.style.color = "blue"));
}

// 14
imgCount.textContent = document.images.length;

// 15
let upper = false;
function toggleCase() {
  toggleCase.textContent = upper ? "hello" : "HELLO";
  upper = !upper;
}

// 16
function thankYou(e) {
  e.preventDefault();
  thanks.textContent = "Thank you!";
}

// 17
function borderWidth() {
  borderBox.style.border = "5px solid black";
}

// 18
url.textContent = location.href;

// 19
function resetOne() {
  resetMe.value = "";
}

// 20
wordSpace.style.wordSpacing = "10px";

// 21
function randomBg() {
  document.body.style.background = `hsl(${Math.random() * 360},70%,90%)`;
}

// 22
function countNoSpace(el) {
  charNoSpace.textContent = el.value.replace(/\s/g, "").length;
}

// 23
function hideInputs() {
  document.querySelectorAll("input").forEach((i) => (i.style.display = "none"));
}

// 24
function clickMsg() {
  clickOut.textContent = "Clicked!";
}

// 25
function headerHeight() {
  head.style.height = "100px";
}

// 26
function onlyDecimal(el) {
  el.value = el.value.replace(/[^0-9.]/g, "");
}

// 27
function copy() {
  copyText.select();
  document.execCommand("copy");
}

// 28
formCount.textContent = document.forms.length;

// 29
function toggleDivBorder() {
  document
    .querySelectorAll("div")
    .forEach((d) => (d.style.border = "1px solid red"));
}

// 30
lastVisit.textContent = localStorage.last || "First Visit";
localStorage.last = new Date();

// 31
function sortList() {
  [...nameList.children]
    .sort((a, b) => a.textContent.localeCompare(b.textContent))
    .forEach((li) => nameList.appendChild(li));
}

// 32
function checkRange() {
  rangeMsg.textContent =
    rangeCheck.value >= 1 && rangeCheck.value <= 10 ? "Valid" : "Invalid";
}

// 33
function togglePageDir() {
  document.body.dir = document.body.dir === "rtl" ? "ltr" : "rtl";
}

// 34
document.addEventListener("visibilitychange", () => {
  tabMsg.textContent = "Tab switched";
});

// 35
function highlightEmpty(e) {
  e.preventDefault();
  e.target.querySelectorAll("input").forEach((i) => {
    if (!i.value) i.style.border = "2px solid red";
  });
}

// 36
function removeChildren() {
  childBox.innerHTML = "";
}

// 37
function wordCount() {
  let total = 0;
  document
    .querySelectorAll("input")
    .forEach((i) => (total += i.value.split(" ").length));
  words.textContent = total;
}

// 38
function lockForm() {
  document
    .querySelectorAll("#lockForm input")
    .forEach((i) => (i.disabled = !i.disabled));
}

// 39
window.onbeforeunload = () => "Are you sure?";

// 41
function toggleSections() {
  document
    .querySelectorAll("section")
    .forEach((s) => s.classList.toggle("hidden"));
}

// 42
function toTitle(el) {
  el.value = el.value.replace(/\b\w/g, (c) => c.toUpperCase());
}

// 43
function bgByTime() {
  document.body.style.background = h < 12 ? "#fffae6" : "#e6f0ff";
}

// 44
window.addEventListener(
  "online",
  () => (onlineMsg.textContent = "Back Online")
);

// 45
function highlightRequired() {
  document
    .querySelectorAll("[required]")
    .forEach((i) => (i.style.border = "2px solid orange"));
}

// 46
function countChecked() {
  checked.textContent = document.querySelectorAll("input:checked").length;
}

// 47
function disableScroll() {
  document.body.style.overflow = "hidden";
}

// 50
function changeMeta() {
  document
    .querySelector("meta[name=description]")
    ?.setAttribute("content", "Updated");
}
