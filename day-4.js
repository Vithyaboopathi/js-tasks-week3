welcome.innerText = "Welcome to the page";

function makeRed() {
  colorPara.style.color = "red";
}

function clearValue() {
  clearInput.value = "";
}

year.innerText = new Date().getFullYear();

p2.style.display = "none";

function increaseWidth() {
  growBox.style.width = growBox.offsetWidth + 20 + "px";
}

function charTotal() {
  charCount.innerText = charArea.value.length;
}

function printForm(e) {
  e.preventDefault();
  console.log(e.target.name.value, e.target.email.value);
}

function toggleBg(cb) {
  document.body.style.background = cb.checked ? "lightyellow" : "white";
}

function alignCenter() {
  alignText.style.textAlign = "center";
}

function showLen() {
  lenOut.innerText = lenInput.value.length;
}

function pwdCheck() {
  pwdMsg.innerText = pwd.value === "" ? "Password empty" : "";
}

function enableInput() {
  disabledInput.disabled = false;
}

document
  .querySelectorAll(".resize")
  .forEach((p) => (p.style.fontSize = "20px"));

today.innerText = new Date().toLocaleDateString("en-GB");

let toggle = false;
function toggleDivBg() {
  toggle = !toggle;
  toggleDiv.style.background = toggle ? "pink" : "gray";
}

function showInputVal() {
  showPara.innerText = showInput.value;
}

function mouseLeave() {
  alert("Mouse left");
}

function alertSubmit() {
  alert("Before submit");
}

underlineText.style.textDecoration = "underline";

function countWords() {
  wordCount.innerText = wordArea.value.trim().split(/\s+/).length;
}

function hideParas() {
  document.querySelectorAll("p").forEach((p) => (p.style.display = "none"));
}

function keyPress() {
  console.log("Key pressed");
}

function minLenCheck() {
  return minLen.value.length >= 3;
}

function resetAll() {
  document.querySelectorAll("input").forEach((i) => (i.value = ""));
}

function styleButtons() {
  document
    .querySelectorAll("button")
    .forEach((b) => (b.style.background = "lightblue"));
}

function showSelect(v) {
  selectOut.innerText = v;
}

function rightClick(e) {
  e.preventDefault();
  alert("Right click disabled");
}

function saveAge() {
  localStorage.setItem("age", ageInput.value);
  ageShow.innerText = localStorage.getItem("age");
}

function onlyLetters(el) {
  el.value = el.value.replace(/[^a-z]/gi, "");
}

let img = true;
function toggleImage() {
  imgToggle.src = img
    ? "https://via.placeholder.com/150"
    : "https://via.placeholder.com/100";
  img = !img;
}

function navActive(el) {
  document
    .querySelectorAll("nav a")
    .forEach((a) => a.classList.remove("active"));
  el.classList.add("active");
}

function sum() {
  sumOut.innerText = +n1.value + +n2.value;
}

function changeFont() {
  document.body.style.fontFamily = "cursive";
}

function emailCheck() {
  emailMsg.innerText = email.value === "" ? "Email empty" : "";
}

function scrollTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

setInterval(() => {
  clock.innerText = new Date().toLocaleTimeString();
}, 1000);

function emptyCheck() {
  return [...event.target.elements].every((i) => i.value !== "");
}

function toggleTable() {
  hideTable.style.display =
    hideTable.style.display === "none" ? "table" : "none";
}

window.onresize = () => alert("Window resized");

function toLower(el) {
  el.value = el.value.toLowerCase();
}

function changeHeight() {
  heightBox.style.height = heightBox.offsetHeight + 20 + "px";
}

inputCount.innerText = document.querySelectorAll("input").length;

function textSelect() {
  alert("Text selected");
}

function success(e) {
  e.preventDefault();
  successMsg.innerText = "Form validated successfully";
}

function changeFavicon() {
  favicon.href = "https://cdn-icons-png.flaticon.com/512/25/25231.png";
}
