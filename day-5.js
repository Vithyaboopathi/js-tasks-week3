function changeHeading() {
  head1.innerText = "Changed!";
}
function focusMsg() {
  focusText.innerText = "Focused";
}
function bgChange() {
  bgPara.style.background = "yellow";
}

month.innerText = new Date().toLocaleString("default", { month: "long" });

let size = 16;
function incSize() {
  resizeText.style.fontSize = ++size + "px";
}
function decSize() {
  resizeText.style.fontSize = --size + "px";
}

function hidePara(el) {
  el.style.display = "none";
}
function disableInput() {
  disInput.disabled = true;
}
btnCount.innerText = "Buttons: " + document.querySelectorAll("button").length;
function makeItalic() {
  italicText.style.fontStyle = "italic";
}

function clearForm(e) {
  e.preventDefault();
  e.target.reset();
}
function hoverBg(el) {
  el.style.background = "orange";
}
function showRange(v) {
  rangeVal.innerText = v;
}
function boldPara() {
  boldText.style.fontWeight = "bold";
}
function showMsg() {
  clickMsg.innerText = "Hello!";
}
function toUpper(el) {
  el.value = el.value.toUpperCase();
}

function checkBox(el) {
  checkMsg.innerText = el.checked ? "" : "Unchecked";
}

function hideDiv() {
  hideBox.style.display = "none";
}

setInterval(() => {
  let d = new Date();
  time.innerText = d.getHours() + ":" + d.getMinutes();
}, 1000);

function lineThrough() {
  lineText.style.textDecoration = "line-through";
}

function toggleImage() {
  toggleImg.style.display =
    toggleImg.style.display === "none" ? "block" : "none";
}

document.querySelector(".colorList").style.color = "green";

function countText(el) {
  txtLen.innerText = el.value.length;
}

function lightBg() {
  document.body.style.background = "#f4f4f4";
}

function warnEmpty() {
  warnMsg.innerText = warnInput.value ? "" : "Empty!";
}

function mouseUpMsg() {
  alert("Mouse released");
}

function onlyUpper(el) {
  el.value = el.value.replace(/[^A-Z]/g, "");
}

function enableAll() {
  document.querySelectorAll("input").forEach((i) => (i.disabled = false));
}

function styleParas() {
  document.querySelectorAll("p").forEach((p) => (p.style.color = "blue"));
}

function disableDrop() {
  drop.disabled = true;
}

function checkNegative() {
  numMsg.innerText = numInput.value < 0 ? "Negative!" : "";
}

function saveTheme() {
  localStorage.setItem("theme", "pink");
}
function loadTheme() {
  document.body.style.background = localStorage.getItem("theme");
}

function multiStyle() {
  multiBox.style.cssText = "background:red;border-radius:50%";
}

function scrollEnd(el) {
  if (el.scrollTop + el.clientHeight >= el.scrollHeight) {
    alert("Reached bottom");
  }
}

function showValues(e) {
  e.preventDefault();
  formOut.innerText = e.target.a.value;
}

function toggleText(btn) {
  btn.innerText = btn.innerText === "ON" ? "OFF" : "ON";
}

function remain(el) {
  remain.innerText = 10 - el.value.length;
}

function addItem() {
  dynList.innerHTML += "<li>New Item</li>";
}

window.addEventListener("offline", () => (offlineMsg.innerText = "Offline"));

function removeItem() {
  let li = dynList.lastElementChild;
  if (li) li.remove();
}

function borderStyle() {
  borderBox.style.border = "5px dashed red";
}

function pasteMsg() {
  pasteText.innerText = "Pasted!";
}

function sentenceCase(el) {
  el.value = el.value.charAt(0).toUpperCase() + el.value.slice(1).toLowerCase();
}

function disableSelf(btn) {
  btn.disabled = true;
}

function countAll() {
  let sum = 0;
  document.querySelectorAll("input").forEach((i) => (sum += i.value.length));
  allCount.innerText = sum;
}

function hideImages() {
  document.querySelectorAll("img").forEach((i) => (i.style.display = "none"));
}

window.onfocus = () => (focusWin.innerText = "Window focused");

function changeTitle() {
  document.title = "Title Changed!";
}
