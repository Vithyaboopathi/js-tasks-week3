document.getElementById("name").onclick = (e) => (e.target.style.color = "red");

function msg1() {
  alert("Button 1 clicked");
}
function msg2() {
  alert("Button 2 clicked");
}

function showValue() {
  output.innerText = inputVal.value;
}

function hoverBg(el) {
  el.style.background = "orange";
}

function resetForm() {
  resetForm.reset();
}

function showImg() {
  toggleImg.style.display = "block";
}
function hideImg() {
  toggleImg.style.display = "none";
}

function makeBold() {
  boldText.style.fontWeight = "bold";
}

function charCount(el) {
  chars.innerText = el.value.length;
}

function toggleText() {
  toggleText.textContent = toggleText.textContent === "Hello" ? "Bye" : "Hello";
}

function borderColor(el) {
  el.style.border = "2px solid green";
}

day.innerText = new Date().toLocaleDateString("en-US", { weekday: "long" });

function enableBtn(cb) {
  chkBtn.disabled = !cb.checked;
}

function changeFont() {
  fontText.style.fontFamily = "cursive";
}

function confirmSubmit() {
  return confirm("Submit?");
}

function copyValue() {
  b.value = a.value;
}

function clearText() {
  clearPara.innerText = "";
}

function evenOdd() {
  eo.innerText = num.value % 2 === 0 ? "Even" : "Odd";
}

function bgSelect(c) {
  document.body.style.background = c;
}

function strLen() {
  strlen.innerText = str.value.length;
}

function addClasses() {
  multiClass.classList.add("active", "hidden");
}

window.onload = () => (loadMsg.innerText = "Page Loaded");

function onlyNum(el) {
  el.value = el.value.replace(/\D/g, "");
}

function removeItem(el) {
  el.remove();
}

function pwdLen(el) {
  pwdErr.innerText = el.value.length < 8 ? "Too short" : "";
}

function styleAll() {
  document.querySelector(".styleMe").style.color = "purple";
}

localStorage.setItem("user", "Vithya");
user.innerText = localStorage.getItem("user");

document.oncontextmenu = () => false;

function countVowels() {
  vowelCount.innerText = (vowelText.value.match(/[aeiou]/gi) || []).length;
}

function openModal() {
  modal.style.display = "block";
}
function closeModal() {
  modal.style.display = "none";
}

function sortNums() {
  sorted.innerText = nums.value.split(",").sort((a, b) => a - b);
}

function changeImage(v) {
  img.src = `https://via.placeholder.com/${v}`;
}

function activeMenu(el) {
  document
    .querySelectorAll("nav a")
    .forEach((a) => a.classList.remove("active"));
  el.classList.add("active");
}

function matchPwd() {
  match.innerText = p1.value === p2.value ? "Matched" : "Not Matched";
}

function limitWarn(el, l) {
  warn.innerText = el.value.length > l ? "Limit exceeded" : "";
}

function scrollTo() {
  target.scrollIntoView({ behavior: "smooth" });
}

function logInputs(e, f) {
  e.preventDefault();
  [...f.elements].forEach((i) => console.log(i.value));
}

function toggleVal() {
  swap.innerText = swap.innerText === "ON" ? "OFF" : "ON";
}

function faq(h) {
  h.nextElementSibling.classList.toggle("hidden");
}

function copyMsg() {
  alert("Copied");
}

function upper(el) {
  el.value = el.value.toUpperCase();
}

function wordCount(el) {
  words.innerText = el.value.trim().split(/\s+/).length;
}

function disableAll() {
  document.querySelectorAll(".all").forEach((i) => (i.disabled = true));
}

function successMsg(e) {
  e.preventDefault();
  success.innerText = "Submitted Successfully";
}

document.title = "Dynamic Title";
