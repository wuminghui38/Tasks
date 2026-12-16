# CSS 学习笔记

## 一、CSS 是什么

CSS 负责页面的**表现**：颜色、字号、间距、边框、位置、动画。HTML 决定“有什么”，CSS 决定“看起来怎么样”。

三种引入方式，我用的第一种：

| 方式 | 写法 | 用在哪 |
| --- | --- | --- |
| 外部样式表（推荐） | `<link rel="stylesheet" href="style.css">` | 正式页面，样式和结构分离 |
| 内部样式 | `<style> ... </style>` | 单个页面临时调试 |
| 行内样式 | `<p style="color: red">` | 只改一个元素，尽量少用 |

## 二、选择器

```css
p { color: gray; }             /* 标签选择器：所有 p */
.card { padding: 12px; }       /* 类选择器：class="card" 的元素 */
#timeline { margin-top: 20px; }/* id 选择器：唯一元素 */
.nav a { color: gray; }        /* 后代选择器：.nav 里面的 a（空格=里面的） */
```

优先级从高到低：**行内样式 > id > 类 > 标签**（同名同优先级时，后写的覆盖先写的）。

我页面里样式的选择器都是 `.class` 或 `.父 .子`，**用 class 管样式，用 id 给跳转和 JS 定位**。

## 三、盒模型（最重要的概念）

每个元素都可以看作一个盒子，从里到外是：

```
内容 content
  → 内边距 padding
    → 边框 border
      → 外边距 margin
```

```css
.card {
  padding: 22px 24px;      /* 内边距：上下 22，左右 24 */
  border: 1px solid lightgray;
  border-radius: 12px;     /* 圆角 */
}
```

**内边距在边框里面，外边距在边框外面。** 这是两个词的区别。

**不写 `box-sizing: border-box` 的后果**：设了 `width: 300px`，加上内边距和边框后实际占 342px，布局就对不上。所以我一般在 `*` 上统一设置：

```css
* { box-sizing: border-box; }
```

## 四、Flex 布局（现在最常用）

```css
.hero-actions {
  display: flex;
  gap: 12px;              /* 子元素之间的间距 */
  justify-content: center; /* 主轴方向居中 */
  align-items: center;     /* 交叉轴方向居中 */
}
```

我页面上的导航栏、按钮排布都用到了 Flex；笔记入口三个卡片用的是 Grid。

Grid 和 Flex 的区别我这样理解：

| | Flex | Grid |
| --- | --- | --- |
| 方向 | 一维（一行或一列） | 二维（行和列） |
| 适合 | 导航、按钮组、居中 | 卡片网格、整页布局 |

## 五、CSS 变量

```css
:root {
  --bg: white;
  --text: black;
  --primary: dodgerblue;
}

body {
  background: var(--bg);
  color: var(--text);
}
```

好处：颜色集中在一处，想换配色只改变量，不用满页找。

**我的颜色都用了英文色名**（`white`、`black`、`dodgerblue`……），比十六进制色号好记。

## 六、时间线（我页面里用得最多的写法）

```css
/* 左边一条竖线 */
.timeline {
  list-style: none;
  padding-left: 28px;
  border-left: 2px solid var(--line);
}

.timeline-item {
  position: relative;
}

/* 圆点：绝对定位到竖线上 */
.timeline-dot {
  position: absolute;
  left: -37px;
  top: 24px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--primary);
}
```

圆点用 `position: absolute`，`left` 是负的，往左挪到竖线上。

## 七、我踩过的坑

| 现象 | 原因 |
| --- | --- |
| 改了样式没反应 | 选择器写错，或者 CSS 文件路径不对 |
| 元素宽度算不准 | 忘了 `box-sizing: border-box` |
| 两个 margin 挨在一起变成更大的间距 | 外边距合并（垂直方向相邻的 margin 会取较大值） |
| 内容不居中 | `margin: 0` 是贴边，`margin: 0 auto` 才是左右居中 |

## 八、学习资料

- [MDN：CSS 参考](https://developer.mozilla.org/zh-CN/docs/Web/CSS)
- [MDN：CSS 布局基础](https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/CSS_layout)
- [Flex 布局教程：语法篇（阮一峰）](https://www.ruanyifeng.com/blog/2015/07/flex-grammar.html)
