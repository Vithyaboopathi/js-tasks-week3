// Initial loads
document.getElementById("browser").innerText = navigator.appName;
document.getElementById("linkCount").innerText =
  "Links: " + document.links.length;
document.getElementById("screenSize").innerText =
  screen.width + " x " + screen.height;
document.getElementById("imgCount").innerText =
  "Images: " + document.images.length;
document.getElementById("url").innerText = location.href;
document.getElementById("formCount").innerText =
  "Forms: " + document.forms.length;

const hour = new Date().getHours();
greeting.innerText =
  hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";

// Functions (kept compact)
function changeHeadingColor() {
  document.querySelectorAll("h2,h3").forEach((h) => (h.style.color = "red"));
}
function enterPressed(e) {
  if (e.key === "Enter") enterMsg.innerText = "Enter pressed";
}
function changeLetterSpacing() {
  letterSpace.style.letterSpacing = "5px";
}
function changeSectionBg() {
  colorSection.style.background = "lightblue";
}
function reverseText() {
  reversed.innerText = reverseInput.value.split("").reverse().join("");
}
function hideFirst() {
  myList.children[0].style.display = "none";
}
function toggleDirection() {
  directionText.dir = directionText.dir === "rtl" ? "ltr" : "rtl";
}
function lostFocus() {
  blurMsg.innerText = "Input lost focus";
}
function evenParaColor() {
  document
    .querySelectorAll("p:nth-child(even)")
    .forEach((p) => (p.style.color = "blue"));
}
let upper = true;
function toggleCase() {
  toggleText.innerText = upper
    ? toggleText.innerText.toUpperCase()
    : toggleText.innerText.toLowerCase();
  upper = !upper;
}
function thankYou(e) {
  e.preventDefault();
  thanks.innerText = "Thank you!";
}
function changeBorder() {
  borderDiv.style.borderWidth = "5px";
}
function resetOne() {
  resetMe.value = "";
}
function wordSpacing() {
  wordSpace.style.wordSpacing = "10px";
}
function randomBg() {
  document.body.style.background = `hsl(${Math.random() * 360},70%,80%)`;
}
function countChars(el) {
  charCount.innerText = el.value.replace(/\s/g, "").length;
}
function hideInputs() {
  document.querySelectorAll("input").forEach((i) => (i.style.display = "none"));
}
function pageClick() {
  clickMsg.innerText = "Page clicked";
}
function changeHeaderHeight() {
  myHeader.style.height = "100px";
}
function copyToClipboard() {
  navigator.clipboard.writeText(copyText.value);
  copyMsg.innerText = "Copied!";
}
function toggleBorders() {
  document
    .querySelectorAll("div")
    .forEach((d) =>
      d.style.border
        ? (d.style.border = "")
        : (d.style.border = "1px solid black")
    );
}
function sortNames() {
  [...nameList.children]
    .sort((a, b) => a.innerText.localeCompare(b.innerText))
    .forEach((li) => nameList.appendChild(li));
}
function togglePageDir() {
  document.body.dir = document.body.dir === "rtl" ? "ltr" : "rtl";
}
document.addEventListener(
  "visibilitychange",
  () => (tabMsg.innerText = "Tab switched")
);
function validateForm(e) {
  e.preventDefault();
  document.querySelectorAll(".req").forEach((i) => {
    if (!i.value) i.classList.add("highlight");
  });
}
function removeChildren() {
  removeDiv.innerHTML = "";
}
function toggleLock() {
  document
    .querySelectorAll("#lockForm input")
    .forEach((i) => (i.disabled = !i.disabled));
}
window.onbeforeunload = () => "Are you sure?";
function toggleSections() {
  document.querySelectorAll(".box").forEach((b) => (b.hidden = !b.hidden));
}
function toTitleCase(str) {
  return str.replace(/\b\w/g, (l) => l.toUpperCase());
}
function timeBg() {
  document.body.style.background = hour < 18 ? "#f5f5f5" : "#333";
}
window.addEventListener("online", () => (onlineMsg.innerText = "Back Online"));
function highlightRequired() {
  document
    .querySelectorAll("[required]")
    .forEach((i) => (i.style.border = "2px solid orange"));
}
function countChecks() {
  alert(document.querySelectorAll("input[type=checkbox]:checked").length);
}
function disableScroll() {
  document.body.style.overflow = "hidden";
}
function changeMeta() {
  document.querySelector('meta[name="description"]').content =
    "Updated dynamically";
}
