// ==========================================================
// 招新页交互：复制邮箱到剪贴板
// ==========================================================

// 邮箱地址（和页面上显示的一致）
const EMAIL = "newthread_geek@outlook.com";

// 找到那个“复制邮箱”按钮
const copyBtn = document.getElementById("copyEmail");

/**
 * 复制文本到剪贴板
 * @param {string} text 要复制的文字
 * @returns {Promise<boolean>} 是否成功
 * 说明：优先用现代 API navigator.clipboard，
 *       如果浏览器不支持（或页面不是 https），退回到 execCommand 的老办法。
 */
async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (err) {
    // 走下面的兜底方案
  }

  // 兜底：造一个看不见的输入框，选中后复制
  const input = document.createElement("textarea");
  input.value = text;
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.appendChild(input);
  input.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch (err) {
    ok = false;
  }
  document.body.removeChild(input);
  return ok;
}

// 绑定点击事件
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const ok = await copyText(EMAIL);
    const original = copyBtn.textContent;
    copyBtn.textContent = ok ? "已复制 ✓" : "复制失败";
    // 1.5 秒后恢复按钮文字
    setTimeout(() => {
      copyBtn.textContent = original;
    }, 1500);
  });
}
