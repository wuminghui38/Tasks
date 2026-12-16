# CSS 学习笔记

## 一、CSS 是什么

CSS 负责页面的**表现**：颜色、字号、间距、边框、位置。HTML 决定“有什么”，CSS 决定“看起来怎么样”。

三种引入方式，我用的第一种：

| 方式 | 写法 | 用在哪 |
| --- | --- | --- |
| 外部样式表（推荐） | `<link rel="stylesheet" href="style.css">` | 正式页面，样式和结构分离 |
| 内部样式 | `<style> ... </style>` | 单个页面临时调试 |
| 行内样式 | `<p style="color: red">` | 只改一个元素，尽量少用 |

## 二、选择器

```css
p { color: gray; }              /* 标签选择器：所有 p */
.card { padding: 12px; }        /* 类选择器：class="card" 的元素 */
#timeline { margin-top: 20px; } /* id 选择器：唯一元素 */
.nav a { color: gray; }         /* 后代选择器：.nav 里面的 a（空格=里面的） */
```

优先级从高到低：**行内样式 > id > 类 > 标签**（同名同优先级时，后写的覆盖先写的）。

我页面里样式用 `.class` 或 `.父 .子`，**用 class 管样式，用 id 给跳转和 JS 定位**。

## 三、盒模型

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

- 居中：先写宽度，再写 `margin: 0 auto`（左右自动 = 居中）
- `margin: 0` 只是四边都 0，盒子会贴边

## 四、CSS 变量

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

## 五、我还在学的地方

下面这些页面里用到了，代码里有注释，我能照着注释说出它在干什么；更深的原理还在学：

- Flex 布局（`display: flex`、`row-reverse`）
- Grid 三栏
- 时间线（`border-left` 竖线、`position: absolute` 圆点）
- `box-sizing: border-box`
- 响应式 `@media`

## 六、我踩过的坑

| 现象 | 原因 |
| --- | --- |
| 改了样式没反应 | 选择器写错，或者 CSS 文件路径不对 |
| 内容不居中 | `margin: 0` 是贴边，`margin: 0 auto` 才是左右居中 |
| 分不清边框里外 | padding 在边框里面，margin 在边框外面 |

## 七、学习资料

- [MDN：CSS 参考](https://developer.mozilla.org/zh-CN/docs/Web/CSS)
- [MDN：CSS 布局基础](https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/CSS_layout)
