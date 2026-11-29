# JavaScript 学习笔记

## 一、JavaScript 是干什么的

HTML 是骨架，CSS 是皮肤，JavaScript 是**让页面能响应用户动作**的那部分：点按钮换主题、滚动显示返回顶部、表单校验、请求数据，都是 JS。

三者的关系我用一句话记：**HTML 说“有什么”，CSS 说“长什么样”，JS 说“发生什么的时候做什么”。**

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

现在基本不用 `var` 了，用 `let` 和 `const` 更安全。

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
/**
 * 计算两个数的和
 * @param {number} a 第一个数
 * @param {number} b 第二个数
 * @returns {number} 相加的结果
 */
function add(a, b) {
  return a + b;
}

console.log(add(1, 2)); // 3
```

注释写清楚“这个函数干什么、要什么参数、返回什么”，过两周自己回来看还能看懂。

## 四、操作页面（DOM）：JS 最有用的部分

### 1. 找到元素

```js
const btn = document.getElementById("themeBtn");      // 按 id
const cards = document.querySelectorAll(".card");     // 按类，拿到一组
```

### 2. 改内容、改样式

```js
btn.textContent = "☀️";                       // 改文字
document.documentElement.setAttribute("data-theme", "dark"); // 加属性（我的深色模式就是靠它）
topBtn.classList.add("show");                 // 加一个 class，CSS 里 .show 控制显示
```

### 3. 监听事件

```js
btn.addEventListener("click", () => {
  console.log("按钮被点了");
});
```

`addEventListener(事件名, 函数)` 的意思是“当某某发生时，执行这段代码”。我用到的三种事件：

| 事件 | 什么时候触发 | 我拿它做了什么 |
| --- | --- | --- |
| `click` | 点击 | 切换主题、返回顶部 |
| `scroll` | 页面滚动 | 滚动超过 400px 显示返回顶部按钮 |
| `DOMContentLoaded` | 页面结构加载完 | 确保元素都能找到再执行 |

## 五、我在页面里写的三个功能

### 1. 深色模式切换

```js
function applyTheme(theme) {
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeBtn.textContent = "☀️";
  } else {
    document.documentElement.removeAttribute("data-theme");
    themeBtn.textContent = "🌙";
  }
}

// 记住用户的选择：localStorage 是浏览器本地存储，刷新后还在
localStorage.setItem("theme", "dark");
const saved = localStorage.getItem("theme") || "light";
```

流程：读上次选择 → 应用 → 点击时切换 → 存回去。CSS 那边只负责“有 `data-theme="dark"` 时换一套颜色变量”。

### 2. 返回顶部

```js
window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    topBtn.classList.add("show");
  } else {
    topBtn.classList.remove("show");
  }
});

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
```

### 3. 页脚年份自动更新

```js
yearEl.textContent = new Date().getFullYear();
```

`new Date()` 是当前时间，`getFullYear()` 取年份。这样明年不用手动改。

## 六、踩过的坑

| 现象 | 原因 |
| --- | --- |
| 报错 `Cannot read properties of null` | 要操作的元素还没加载出来，或 id 写错 |
| 点了按钮没反应 | 事件绑定的元素选错了，或者 `.js` 文件路径不对 |
| 改了主题，刷新又变回浅色 | 忘了把选择存进 `localStorage` |
| 括号一多就看不懂 | 少写了一个 `}`，或者箭头函数的括号没配对 |

## 七、学习资料

- [现代 JavaScript 教程（中文）](https://zh.javascript.info/)
- [MDN：JavaScript 指南](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript)
- 黑马程序员《JavaScript 入门到精通》前 40 集 + DOM 部分
