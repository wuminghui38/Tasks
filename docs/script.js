/* ==========================================================
   script.js —— 这个文件负责“页面怎么动”
   一共三件事：
   1. 切换深色 / 浅色主题，并记住用户的选择
   2. 滚动到一定高度时显示“返回顶部”按钮
   3. 自动写页脚年份
   ========================================================== */

// ---------- 1. 主题切换 ----------
const themeBtn = document.getElementById('themeBtn');
const root = document.documentElement; // 就是 <html> 标签

/**
 * 应用主题
 * @param {string} theme - 只能是 "light" 或 "dark"
 * 作用：给 <html> 加上 data-theme 属性，CSS 里的深色变量才会生效
 */
function applyTheme(theme) {
  if (theme === 'dark') {
    root.setAttribute('data-theme', 'dark');
    themeBtn.textContent = '☀️';
  } else {
    root.removeAttribute('data-theme');
    themeBtn.textContent = '🌙';
  }
}

// 页面一打开，先读上次的选择；没有记录就默认浅色
const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);

// 点击按钮切换，并把选择存进 localStorage
themeBtn.addEventListener('click', () => {
  const isDark = root.getAttribute('data-theme') === 'dark';
  const next = isDark ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('theme', next); // 刷新页面后仍然记得
});

// ---------- 2. 返回顶部按钮 ----------
const topBtn = document.getElementById('topBtn');

// 监听滚动事件：滚动超过 400 像素就显示按钮
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    topBtn.classList.add('show');
  } else {
    topBtn.classList.remove('show');
  }
});

// 点击按钮平滑滚回顶部
topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---------- 3. 页脚年份 ----------
// 用 new Date() 拿当前年份，自动更新，不用每年手动改
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// ---------- 4. 导航点击平滑滚动（补充体验） ----------
// 浏览器默认是“跳”过去，这里改成慢慢滚，看起来舒服一些
document.querySelectorAll('.nav a, .logo').forEach((link) => {
  link.addEventListener('click', (event) => {
    const id = link.getAttribute('href');
    if (!id || !id.startsWith('#')) return;

    const target = document.querySelector(id);
    if (!target) return;

    event.preventDefault(); // 阻止默认的瞬间跳转
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
