// ==========================================================
// script.js —— 页面唯一的 JavaScript：把年份写进页脚
// ==========================================================

// 年份（一个变量）
const year = 2026;

// 找到页脚里放年份的那个 span
const yearEl = document.getElementById("year");

// 把年份写进页面
yearEl.textContent = year;
