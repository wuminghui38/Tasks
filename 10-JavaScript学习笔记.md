# JavaScript 学习笔记

## 一、JavaScript 是干什么的

如果说 HTML 是骨架，CSS 是皮肤，那么 JavaScript 是**让页面能响应用户动作**的那部分。

## 二、怎么把 JS 放进页面

```html
<script src="script.js"></script>
```

放在 `</body>` 前面，这样页面内容先加载、再执行脚本，不会出现“找不到元素”的报错。

## 三、我现在会的几个用法

### 1. 用 const 声明变量

```js
const year = 2026;
const EMAIL = "newthread_geek@outlook.com";
```

`const` 就是给一个值取个名字存起来，后面用这个名字代替原来的值。

### 2. 用 id 找元素

```js
const yearEl = document.getElementById("year");
```

在页面里找 `id="year"` 的元素（对应 HTML 里的 `<span id="year"></span>`）。

### 3. 改元素里的文字

```js
yearEl.textContent = year;
```

把 `yearEl` 这个元素里的文字，改成变量 `year` 的值。

### 4. 监听点击事件

```js
button.addEventListener("click", () => {
  // 点击时执行这里面的代码
});
```

`addEventListener(事件名, 函数)` 的意思是“当某某发生时，执行这段代码”。

### 5. 输出到控制台

```js
console.log("你好");
```

显示在浏览器的 Console（F12）里，**不会显示在页面上**。调试用。

## 四、我在页面里写的 JS

### 1. 阶段三：把年份写进页脚

```js
const year = 2026;
const yearEl = document.getElementById("year");
yearEl.textContent = year;
```

我声明了一个变量，只不过变量的值固定是 2026；找到页脚里放年份的 `<span>` 后，再用 `textContent` 把变量的值写进去。

> 想让年份自动更新，可以把 `2026` 换成 `new Date().getFullYear()`（`new Date()` 是当前时间，`getFullYear()` 取年份）。

### 2. 阶段四：点按钮复制邮箱

```js
const EMAIL = "newthread_geek@outlook.com";
const copyBtn = document.getElementById("copyEmail");

copyBtn.addEventListener("click", async () => {
  await navigator.clipboard.writeText(EMAIL);   // 写进剪贴板
  copyBtn.textContent = "已复制 ✓";
  setTimeout(() => {
    copyBtn.textContent = "复制邮箱";
  }, 1500);
});
```

流程：找到按钮 → 点击时把邮箱写进剪贴板 → 按钮文字变“已复制 ✓” → 1.5 秒后改回来。

- `navigator.clipboard.writeText()`：浏览器自带，把文字写进剪贴板（只在 https 页面可用）
- `async` / `await`：等复制完成再继续
- `setTimeout(函数, 1500)`：1500 毫秒后执行函数

## 五、我还没学会的

这些我知道名字，但还讲不清，后面继续补：

- 数据类型（数字、字符串、布尔、数组、对象）
- 条件判断 `if / else`
- 循环 `for`
- 自己写函数
- 其他事件（`scroll` 等）

## 六、踩过的坑

| 现象 | 原因 |
| --- | --- |
| 报错 `Cannot read properties of null` | 要操作的元素还没加载出来，或 id 写错 |
| 点了按钮没反应 | 事件绑定的元素选错了，或者 `.js` 文件路径不对 |
| 括号一多就看不懂 | 少写了一个 `}`，或者箭头函数的括号没配对 |
| 页脚年份不显示 | `getElementById("year")` 的 id 和 HTML 里的 `id="year"` 没对上 |

## 七、学习资料

- [现代 JavaScript 教程（中文）](https://zh.javascript.info/)
- [MDN：JavaScript 指南](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript)
- 黑马程序员《JavaScript 入门到精通》JavaScript 简介、获取元素、修改内容、事件监听几集
