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
p { color: #333; }           /* 标签选择器：所有 p */
.card { padding: 20px; }     /* 类选择器：class="card" 的元素 */
#themeBtn { width: 36px; }   /* id 选择器：唯一元素 */
.card h3 { margin: 0; }      /* 后代选择器：.card 里面的 h3 */
.card:hover { transform: translateY(-3px); }  /* 伪类：鼠标移上去时 */
```

优先级从高到低：**行内样式 > id > 类 > 标签**。同名同优先级时，后写的覆盖先写的。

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
  width: 300px;
  padding: 20px;
  border: 1px solid #ddd;
  box-sizing: border-box;   /* 关键：让 width 包含 padding 和 border */
}
```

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
  flex-wrap: wrap;         /* 放不下就换行 */
}
```

我页面上的导航栏、按钮排布、三张卡片的外层容器都用 Flex 或 Grid。

Grid 和 Flex 的区别我这样理解：

| | Flex | Grid |
| --- | --- | --- |
| 方向 | 一维（一行或一列） | 二维（行和列） |
| 适合 | 导航、按钮组、居中 | 卡片网格、整页布局 |

我的卡片区用的是 Grid 的自动换行：`grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))`，效果是“每张卡片最小 240px，屏幕宽就多排几列，窄了就换行”。

## 五、CSS 变量与深色模式

```css
:root {
  --bg: #ffffff;
  --text: #1f2328;
}

html[data-theme="dark"] {
  --bg: #0d1117;
  --text: #e6edf3;
}

body {
  background: var(--bg);
  color: var(--text);
}
```

好处：切换主题时只改变量，不用把颜色写两遍。JS 那边只需要给 `<html>` 加或去掉 `data-theme="dark"`，颜色就整体换了——我的深色模式就是这么实现的。

## 六、过渡与动画

```css
.btn {
  transition: transform 0.15s, background 0.2s;
}
.btn:hover {
  transform: translateY(-2px);
}
```

`transition` 让属性变化有过程，不发硬。注意**只能过渡有数值的属性**（颜色、尺寸、位置），`display: none` 这类不行。

## 七、我踩过的坑

| 现象 | 原因 |
| --- | --- |
| 改了样式没反应 | 选择器写错，或者 CSS 文件路径不对 |
| 元素宽度算不准 | 忘了 `box-sizing: border-box` |
| 两个 margin 挨在一起变成更大的间距 | 外边距合并（垂直方向相邻的 margin 会取较大值） |
| 手机上排版全乱 | 没写 `@media` 响应式规则 |
| 深色模式下有的文字看不清 | 用了固定颜色 `#333`，没用变量 |

## 八、学习资料

- [MDN：CSS 参考](https://developer.mozilla.org/zh-CN/docs/Web/CSS)
- [MDN：CSS 布局基础](https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/CSS_layout)
- [Flex 布局教程：语法篇（阮一峰）](https://www.ruanyifeng.com/blog/2015/07/flex-grammar.html)
