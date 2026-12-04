/* 這個網頁會自己記住兩件事（放在 localStorage 這個「小抽屜」）：
   1. 你來過幾次
   2. 你選的顏色
   重新整理之後，它們還在。 */

/* ---------- 1. 你來過幾次 ---------- */
const VISIT_KEY = "visitCount";

let visits = Number(localStorage.getItem(VISIT_KEY)) || 0;   // 從抽屜拿出來；沒有就是 0
visits = visits + 1;                                         // 這次再加 1
localStorage.setItem(VISIT_KEY, visits);                     // 放回抽屜

document.getElementById("visitText").textContent =
  "你在這個瀏覽器來過 " + visits + " 次";

/* ---------- 2. 換顏色，並且記住 ---------- */
const THEME_KEY = "theme";
const buttons = document.querySelectorAll(".themes button");

function showTheme(name) {
  document.documentElement.dataset.theme = name;            // 改 <html data-theme="...">
  buttons.forEach(function (btn) {
    btn.classList.toggle("on", btn.dataset.theme === name); // 目前選的那顆加上外框
  });
}

buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    localStorage.setItem(THEME_KEY, btn.dataset.theme);     // 先放進抽屜
    showTheme(btn.dataset.theme);                           // 再改畫面
  });
});

showTheme(localStorage.getItem(THEME_KEY) || "blue");       // 一打開就用上次選的顏色
