/* =========================
   TASK 1: Greeting
========================= */
function task1() {
  var name = "Vithya";
  let role = "Frontend Developer";
  const greet = `Hello ${name}, you are a ${role}`;
  document.getElementById("o1").innerText = greet;
}

/* =========================
   TASK 2: typeof
========================= */
function task2() {
  let a = 10,
    b = "JS",
    c = true;
  document.getElementById("o2").innerText =
    typeof a + ", " + typeof b + ", " + typeof c;
}

/* =========================
   TASK 3: Arithmetic
========================= */
function task3() {
  let a = Number(t3a.value);
  let b = Number(t3b.value);
  document.getElementById("o3").innerText = `Add: ${a + b}\nSub: ${
    a - b
  }\nMul: ${a * b}\nDiv: ${a / b}`;
}

/* =========================
   TASK 4: String ops
========================= */
function task4() {
  let s = t4.value;
  document.getElementById("o4").innerText = `Length: ${
    s.length
  }\nFirst 3: ${s.slice(0, 3)}`;
}

/* =========================
   TASK 5: Template literal
========================= */
function task5() {
  document.getElementById(
    "o5"
  ).innerText = `My name is ${t5n.value} and I am ${t5a.value} years old`;
}

/* =========================
   TASK 6: Even / Odd
========================= */
function task6() {
  document.getElementById("o6").innerText = t6.value % 2 === 0 ? "Even" : "Odd";
}

/* =========================
   TASK 7: Grade
========================= */
function task7() {
  let m = t7.value;
  let g = m >= 90 ? "A" : m >= 75 ? "B" : m >= 60 ? "C" : "Fail";
  o7.innerText = g;
}

/* =========================
   TASK 8: Switch Day
========================= */
function task8() {
  let days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  o8.innerText = days[t8.value - 1] || "Invalid";
}

/* =========================
   TASK 9: Leap Year
========================= */
function task9() {
  let y = t9.value;
  o9.innerText =
    y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0) ? "Leap Year" : "Not Leap";
}

/* =========================
   TASK 10: Age Category
========================= */
function task10() {
  let a = t10.value;
  o10.innerText =
    a < 13 ? "Child" : a < 20 ? "Teen" : a < 60 ? "Adult" : "Senior";
}

/* =========================
   TASK 11: Table
========================= */
function task11() {
  let n = t11.value,
    out = "";
  for (let i = 1; i <= 10; i++) out += `${n} x ${i} = ${n * i}\n`;
  o11.innerText = out;
}

/* =========================
   TASK 12: Pyramid
========================= */
function task12() {
  let n = t12.value,
    out = "";
  for (let i = 1; i <= n; i++) out += "*".repeat(i) + "\n";
  o12.innerText = out;
}

/* =========================
   TASK 13: Sum 1-N
========================= */
function task13() {
  let n = t13.value,
    s = 0;
  for (let i = 1; i <= n; i++) s += i;
  o13.innerText = s;
}

/* =========================
   TASK 14: FizzBuzz
========================= */
function task14() {
  let out = "";
  for (let i = 1; i <= 30; i++)
    out +=
      i % 15 === 0
        ? "FizzBuzz "
        : i % 3 === 0
        ? "Fizz "
        : i % 5 === 0
        ? "Buzz "
        : i + " ";
  o14.innerText = out;
}

/* =========================
   TASK 15: Reverse String
========================= */
function task15() {
  let s = t15.value,
    r = "";
  for (let i = s.length - 1; i >= 0; i--) r += s[i];
  o15.innerText = r;
}

/* =========================
   TASK 16: Array Ops
========================= */
function task16() {
  let a = [1, 2, 3];
  a.push(4);
  a.shift();
  o16.innerText = a.join(", ");
}

/* =========================
   TASK 17: Largest
========================= */
function task17() {
  let a = [10, 45, 23];
  let max = a[0];
  for (let n of a) if (n > max) max = n;
  o17.innerText = max;
}

/* =========================
   TASK 18: Sum & Avg
========================= */
function task18() {
  let a = [10, 20, 30],
    s = 0;
  for (let n of a) s += n;
  o18.innerText = `Sum=${s}, Avg=${s / a.length}`;
}

/* =========================
   TASK 19: Filter Even
========================= */
function task19() {
  o19.innerText = [1, 2, 3, 4, 5, 6].filter((n) => n % 2 === 0).join(", ");
}

/* =========================
   TASK 20: Exists
========================= */
function task20() {
  o20.innerText = [5, 10, 15].includes(Number(t20.value))
    ? "Exists"
    : "Not Found";
}

/* =========================
   TASK 21: Palindrome
========================= */
function task21() {
  let s = t21.value;
  o21.innerText = s === s.split("").reverse().join("") ? "Yes" : "No";
}

/* =========================
   TASK 22: Factorial
========================= */
function task22() {
  let n = t22.value,
    f = 1;
  for (let i = 1; i <= n; i++) f *= i;
  o22.innerText = f;
}

/* =========================
   TASK 23: Prime
========================= */
function task23() {
  let n = t23.value,
    p = n > 1;
  for (let i = 2; i < n; i++) if (n % i === 0) p = false;
  o23.innerText = p ? "Prime" : "Not Prime";
}

/* =========================
   TASK 24: Fibonacci
========================= */
function task24() {
  let n = t24.value,
    a = 0,
    b = 1,
    out = "";
  for (let i = 0; i < n; i++) {
    out += a + " ";
    [a, b] = [b, a + b];
  }
  o24.innerText = out;
}

/* =========================
   TASK 25: Password
========================= */
function task25() {
  let p = t25.value;
  o25.innerText =
    p.length >= 8 && /[A-Z]/.test(p) && /\d/.test(p) ? "Valid" : "Invalid";
}

/* =========================
   TASK 26: Remove Duplicates
========================= */
function task26() {
  o26.innerText = [...new Set([1, 2, 2, 3, 4])].join(", ");
}

/* =========================
   TASK 27: Sort w/o sort()
========================= */
function task27() {
  let a = [5, 3, 1, 4];
  for (let i = 0; i < a.length; i++)
    for (let j = i + 1; j < a.length; j++)
      if (a[i] > a[j]) [a[i], a[j]] = [a[j], a[i]];
  o27.innerText = a.join(", ");
}

/* =========================
   TASK 28: Two Sum
========================= */
function task28() {
  let a = [2, 7, 11, 15],
    t = 9;
  for (let i = 0; i < a.length; i++)
    for (let j = i + 1; j < a.length; j++)
      if (a[i] + a[j] === t) o28.innerText = `${a[i]},${a[j]}`;
}

/* =========================
   TASK 29: 2D Array
========================= */
function task29() {
  let a = [
    [1, 2],
    [3, 4],
  ];
  o29.innerText = a.flat().join(", ");
}

/* =========================
   TASK 30: Chunk
========================= */
function task30() {
  let a = [1, 2, 3, 4],
    out = [];
  while (a.length) out.push(a.splice(0, 2));
  o30.innerText = JSON.stringify(out);
}

/* =========================
   TASK 31: Object
========================= */
function task31() {
  let p = { name: "Vithya", role: "Dev" };
  p.exp = 3;
  delete p.role;
  o31.innerText = JSON.stringify(p);
}

/* =========================
   TASK 32: Products
========================= */
function task32() {
  let p = [
    { p: 10, q: 2 },
    { p: 20, q: 1 },
  ];
  o32.innerText = p.reduce((s, x) => s + x.p * x.q, 0);
}

/* =========================
   TASK 33: Grades
========================= */
function task33() {
  let g = [80, 90, 70];
  o33.innerText = Math.max(...g);
}

/* =========================
   TASK 34: Deep Copy
========================= */
function task34() {
  let o = { a: 1, b: { c: 2 } };
  let c = JSON.parse(JSON.stringify(o));
  o34.innerText = JSON.stringify(c);
}

/* =========================
   TASK 35: Merge
========================= */
function task35() {
  o35.innerText = JSON.stringify({ ...{ a: 1 }, ...{ b: 2 } });
}

/* =========================
   TASK 36: List
========================= */
let list = [];
function task36() {
  list.push(t36.value);
  o36.innerText = list.join(", ");
}

/* =========================
   TASK 37: Dark Mode
========================= */
function task37() {
  document.body.classList.toggle("bg-dark");
  document.body.classList.toggle("text-white");
}

/* =========================
   TASK 38: Validation
========================= */
function task38() {
  o38.innerText = t38.value.length > 3 ? "Valid" : "Invalid";
}

/* =========================
   TASK 39: Counter
========================= */
let c = 0;
function task39(v) {
  c += v;
  o39.innerText = c;
}

/* =========================
   TASK 40: Gallery
========================= */
let g = 0;
function task40(v) {
  g += v;
  o40.innerText = `Image ${g}`;
}

/* =========================
   TASK 41: Spread / Rest
========================= */
function task41() {
  let a = [1, 2],
    b = [...a, 3];
  o41.innerText = b.join(",");
}

/* =========================
   TASK 42: Destructuring
========================= */
function task42() {
  let [a, b] = [10, 20];
  o42.innerText = a + " " + b;
}

/* =========================
   TASK 43: Map & Set
========================= */
function task43() {
  let s = new Set([1, 2, 2, 3]);
  o43.innerText = [...s].join(",");
}

/* =========================
   TASK 44: Promise
========================= */
function task44() {
  new Promise((res) => res("Resolved")).then((r) => (o44.innerText = r));
}

/* =========================
   TASK 45: Fetch
========================= */
async function task45() {
  let r = await fetch("https://jsonplaceholder.typicode.com/posts/1");
  let d = await r.json();
  o45.innerText = d.title;
}
