// ==========================================================
// 招新页唯一的 JS：点击“复制邮箱”，把邮箱写进剪贴板
// ==========================================================

const EMAIL = "newthread_geek@outlook.com"; // 邮箱地址存成一个变量

const copyBtn = document.getElementById("copyEmail"); // 找到“复制邮箱”那个按钮

copyBtn.addEventListener("click", async () => { // 按钮被点击时执行
  try {
    await navigator.clipboard.writeText(EMAIL); // 把邮箱写进剪贴板
    copyBtn.textContent = "已复制 ✓"; // 按钮文字改成“已复制 ✓”
  } catch (err) {
    copyBtn.textContent = "复制失败"; // 复制失败就显示这个
  }

  setTimeout(() => { // 下面的代码 1.5 秒后执行
    copyBtn.textContent = "复制邮箱"; // 把按钮文字改回来
  }, 1500);
});
