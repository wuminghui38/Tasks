# JavaScript 学习笔记

## 一、JavaScript 是干什么的

如果说 HTML 是骨架，CSS 是皮肤，那么 JavaScript 是**让页面能响应用户动作**的那部分，就是和用户交互的那一部分。

## 二、怎么把 JS 放进页面

```html
<script src="script.js"></script>
```

放在 `</body>` 前面，这样页面内容先加载、再执行脚本，不会出现“找不到元素”的报错。

## 三、基本语法

### 1. 变量

```js
let count = 0;        // 会变的用 let
const name = "吴明辉";  // 不会变（不会被重新赋值）的用 const
```

### 2. 数据类型

| 类型 | 例子 |
| --- | --- |
| 数字 number | `42`、`3.14` |
| 字符串 string | `"你好"`、`'abc'` |
| 布尔 boolean | `true` / `false` |
| 数组 array | `[1, 2, 3]` |
| 对象 object | `{ name: "吴明辉", age: 18 }` |
| 空 null / 未定义 undefined | `null`、`undefined` |

### 3. 条件与循环

```js
if (score >= 60) {
  console.log("及格了");
} else {
  console.log("再努力一下");
}

for (let i = 0; i < 3; i++) {
  console.log(i);   // 0 1 2
}
```

### 4. 函数

```js
function add(a, b) {
  return a + b;
}

console.log(add(1, 2)); // 3
```

### 5. 输出到控制台

```js
console.log("你好");   // 显示在浏览器的 Console（F12）里，不会显示在页面上
```

`console.log` 是调试用的，`textContent` 才是改页面内容的。

## 四、操作页面（DOM）：JS 最有用的部分

### 1. 找到元素

```js
const yearEl = document.getElementById("year");   // 按 id 找
```

### 2. 改内容

```js
yearEl.textContent = "2026";   // 把元素里的文字改掉
```

### 3. 监听事件

```js
button.addEventListener("click", () => {
  // 点击时执行这里面的代码
});
```

`addEventListener(事件名, 函数)` 的意思是“当某某发生时，执行这段代码”。我页面里用到的就是 `click`（复制邮箱按钮）。

## 五、我在页面里写的 JS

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
- 黑马程序员《JavaScript 入门到精通》前 40 集 + DOM 部分
