function showAlert() {
  alert("Button clicked");
}

function changeText() {
  document.getElementById("textChange").innerText = "Text Changed";
}

function changeBg() {
  document.body.style.background = "lightblue";
}

document.getElementById("date").innerText = new Date().toDateString();

function togglePara() {
  document.getElementById("togglePara").classList.toggle("hidden");
}

function checkEmpty() {
  alert(document.getElementById("emptyCheck").value ? "Filled" : "Empty");
}

function changeImg() {
  document.getElementById("imgChange").src = "https://via.placeholder.com/200";
}

document.getElementById("displayInput").addEventListener("input", (e) => {
  document.getElementById("displayText").innerText = e.target.value;
});

function disableBtn() {
  document.getElementById("disableBtn").disabled = true;
}

function showSelect(val) {
  document.getElementById("selectResult").innerText = val;
}

let count = 0;
setInterval(() => (document.getElementById("counter").innerText = count), 100);

function resizeText() {
  document.getElementById("fontText").style.fontSize = "30px";
}

function checkBox(cb) {
  if (cb.checked) alert("Checked");
}

function togglePwd() {
  const p = document.getElementById("pwd");
  p.type = p.type === "password" ? "text" : "password";
}

function preventSubmit(e) {
  e.preventDefault();
  alert("Prevented");
}

function countChars(el) {
  document.getElementById("charCount").innerText = el.value.length;
}

function addItem() {
  const li = document.createElement("li");
  li.innerText = document.getElementById("listItem").value;
  document.getElementById("list").appendChild(li);
}

function openPopup() {
  document.getElementById("popup").classList.remove("hidden");
}
function closePopup() {
  document.getElementById("popup").classList.add("hidden");
}

let imgs = [
  "https://via.placeholder.com/100",
  "https://via.placeholder.com/120",
];
let i = 0;
setInterval(() => {
  document.getElementById("slider").src = imgs[i++ % imgs.length];
}, 2000);

function filterList(val) {
  document.querySelectorAll("#filterList li").forEach((li) => {
    li.style.display = li.innerText.includes(val) ? "" : "none";
  });
}

function saveData() {
  localStorage.setItem("data", "Saved");
}
function loadData() {
  alert(localStorage.getItem("data"));
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}

let clicks = 0;
function clickCount() {
  document.getElementById("clicks").innerText = ++clicks;
}

function calcBMI() {
  const h = document.getElementById("h").value;
  const w = document.getElementById("w").value;
  document.getElementById("bmi").innerText = (w / (h * h)).toFixed(2);
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function previewImg(e) {
  document.getElementById("preview").src = URL.createObjectURL(
    e.target.files[0]
  );
}
