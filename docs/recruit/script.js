// ==========================================================
// 招新页唯一的 JS：点击“复制邮箱”，把邮箱写进剪贴板
// ==========================================================

// 邮箱地址
const EMAIL = "newthread_geek@outlook.com";

// 找到那个按钮
const copyBtn = document.getElementById("copyEmail");

// 点击时复制
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);   // 写进剪贴板
    copyBtn.textContent = "已复制 ✓";             // 改按钮文字
  } catch (err) {
    copyBtn.textContent = "复制失败";
  }

  // 1.5 秒后把按钮文字改回来
  setTimeout(() => {
    copyBtn.textContent = "复制邮箱";
  }, 1500);
});
