// ==========================================================
// script.js —— 页面唯一的 JavaScript：把年份写进页脚
// ==========================================================

const year = 2026; // 声明一个变量，值固定是 2026

const yearEl = document.getElementById("year"); // 找到页脚里 id 是 year 的那个 span

yearEl.textContent = year; // 把这个变量的值写进页脚
