charInput.oninput = () => (charCount.textContent = charInput.value.length);

borderInput.oninput = () => (borderInput.style.borderColor = "blue");

previewInput.oninput = () => (previewText.textContent = previewInput.value);

limitText.oninput = () => (remaining.textContent = 50 - limitText.value.length);

emptyCheck.onblur = () =>
  (emptyError.textContent = emptyCheck.value ? "" : "Required");

document
  .querySelectorAll(".required")
  .forEach(
    (i) =>
      (i.oninput = () =>
        (submitBtn.disabled = [...document.querySelectorAll(".required")].some(
          (x) => !x.value
        )))
  );

document.onmousemove = (e) =>
  (mousePos.textContent = `${e.clientX}, ${e.clientY}`);

scrollSection.onscroll = () => (scrollSection.style.background = "#eef");

emailInput.oninput = () =>
  emailInput.classList.toggle("highlight", !emailInput.value.includes("@"));

pwd.oninput = () =>
  (strength.textContent = pwd.value.length < 6 ? "Weak" : "Strong");

let c = 0;
setInterval(() => (counter.textContent = ++c), 1000);

setInterval(() => (clock.textContent = new Date().toLocaleTimeString()), 1000);

lengthColor.oninput = () =>
  (lengthColor.style.color = lengthColor.value.length > 5 ? "red" : "black");

wordArea.oninput = () =>
  (wordCount.textContent = wordArea.value.split(/\s+/).length);

capsInput.onkeyup = (e) =>
  (capsWarn.textContent = e.getModifierState("CapsLock") ? "Caps ON" : "");

upperInput.oninput = () => (upperInput.value = upperInput.value.toUpperCase());

focusInput.onfocus = () => (helper.style.display = "block");
focusInput.onblur = () => (helper.style.display = "none");

range.oninput = () => (rangeVal.textContent = range.value);

pressBtn.onmousedown = () => (pressBtn.style.background = "gray");
pressBtn.onmouseup = () => (pressBtn.style.background = "");

loadInput.oninput = () => {
  loading.textContent = "Loading...";
  setTimeout(() => (loading.textContent = ""), 500);
};

successInput.oninput = () =>
  (successMsg.textContent = successInput.value ? "Valid" : "");

searchText.oninput = () =>
  (highlightText.innerHTML = highlightText.textContent.replace(
    searchText.value,
    `<mark>${searchText.value}</mark>`
  ));

limitDisable.oninput = () =>
  (limitBtn.disabled = limitDisable.value.length > 5);

titleInput.oninput = () => (document.title = titleInput.value);

let timer;
stopInput.oninput = () => {
  clearTimeout(timer);
  timer = setTimeout(() => (stopMsg.textContent = "Stopped typing"), 500);
};

liveForm.oninput = () =>
  (formMsg.textContent = liveForm.checkValidity() ? "All valid" : "");

imgInput.onchange = (e) =>
  (previewImg.src = URL.createObjectURL(e.target.files[0]));

filterInput.oninput = () =>
  [...filterList.children].forEach(
    (li) =>
      (li.style.display = li.textContent
        .toLowerCase()
        .includes(filterInput.value.toLowerCase())
        ? ""
        : "none")
  );

autoSave.oninput = () => (localStorage.save = autoSave.value);
autoSave.value = localStorage.save || "";

window.ononline = () => (status.textContent = "Online");
window.onoffline = () => (status.textContent = "Offline");

checkUI.onchange = () =>
  (checkText.textContent = checkUI.checked ? "Checked" : "");

let start = Date.now();
setInterval(
  () =>
    (timeSpent.textContent = ((Date.now() - start) / 1000).toFixed(1) + "s"),
  1000
);

let prev = Date.now();
speedInput.oninput = () => {
  let now = Date.now();
  speed.textContent = (1 / ((now - prev) / 1000)).toFixed(2);
  prev = now;
};

window.onresize = () => (document.body.style.background = "#f5f5f5");

window.onscroll = () =>
  (scrollPercent.textContent =
    Math.round((scrollY / (document.body.scrollHeight - innerHeight)) * 100) +
    "%");

toggleField.onchange = () => (dependent.disabled = !toggleField.checked);

hoverMe.onmouseenter = () => (tip.style.display = "inline");
hoverMe.onmouseleave = () => (tip.style.display = "none");

multiEvent.oninput = () => {
  multi1.textContent = multiEvent.value;
  multi2.textContent = multiEvent.value.length;
};

let end = new Date(Date.now() + 60000);
setInterval(
  () => (countdown.textContent = Math.max(0, ((end - Date.now()) / 1000) | 0)),
  1000
);

const words = ["apple", "banana", "orange"];
suggestInput.oninput = () => {
  suggestions.innerHTML = "";
  words
    .filter((w) => w.startsWith(suggestInput.value))
    .forEach((w) => (suggestions.innerHTML += `<li>${w}</li>`));
};

instantInvalid.oninput = () =>
  (instantInvalid.style.borderColor = isNaN(instantInvalid.value) ? "red" : "");

num1.oninput = num2.oninput = () =>
  (calc.textContent = +num1.value + +num2.value);

lockBtn.onclick = () => {
  lockBtn.disabled = true;
  setTimeout(() => (lockBtn.disabled = false), 1000);
};

document.onmousemove = () =>
  (lastActivity.textContent = new Date().toLocaleTimeString());

document.onvisibilitychange = () =>
  (tabStatus.textContent = document.hidden ? "Hidden" : "Visible");

let dirty = false;
unsaved.oninput = () => (dirty = true);
window.onbeforeunload = () => (dirty ? "Unsaved changes" : null);

reactAll.onclick = () => {
  r1.textContent = "Updated";
  r2.textContent = "Also updated";
};
