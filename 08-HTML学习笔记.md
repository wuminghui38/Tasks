# HTML 学习笔记

## 一、HTML 是什么

HTML    是一套**标签约定**，告诉浏览器：这一段是标题、那一段是段落、这个位置放一张图。

浏览器拿到 `.html` 文件后，会把标签解析成一棵结构树 ，再按树的结构画页面。所以我理解是：**HTML 负责 “这里是什么”  。

## 二、一个页面的最小骨架

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>网页标题</title>
</head>
<body>
  <h1>页面上能看见的内容</h1>
</body>
</html>
```

每一行的作用：

| 行 | 作用 |
| --- | --- |
| `<!DOCTYPE html>` | 声明这是 HTML5 文档，不写浏览器会进“怪异模式” |
| `<html lang="zh-CN">` | 根标签，`lang` 告诉浏览器和搜索引擎这是中文 |
| `<head>` | 给浏览器看的信息，不显示在页面上 |
| `<meta charset="UTF-8">` | 字符编码，不写中文可能会乱码 |
| `<meta name="viewport" ...>` | 手机端适配，不写手机上会缩得很小 |
| `<title>` | 浏览器标签页上的字 |
| `<body>` | 用户能看见的全部内容 |

## 三、常用标签

### 1. 排版类

```html
<h1>一级标题</h1>
<h2>二级标题</h2>
<p>这是一段文字。</p>
<strong>重要内容（加粗，有语义）</strong>
<br>  <!-- 换行 -->
<hr>  <!-- 分割线 -->
```

标题从 `h1` 到 `h6`，**一个页面通常只用一个 `h1`**，其余按层级往下排，方便搜索引擎和读屏软件理解。

### 2. 列表

```html
<ul>
  <li>无序列表：前面是圆点</li>
</ul>

<ol>
  <li>有序列表：前面是数字，有先后顺序时用</li>
</ol>
```

### 3. 链接与图片

```html
<a href="https://github.com/wuminghui38" target="_blank" rel="noopener">我的 GitHub</a>
<img src="images/photo.jpg" alt="我的照片">
```

- `target="_blank"`：在新标签页打开
- `rel="noopener"`：新标签页拿不到原页面的引用，是安全习惯
- `alt`：图片加载失败时显示的文字，读屏软件也靠它 

### 4. 容器

```html
<div>块级容器，独占一行，用来布局</div>
<span>行内容器，只包一小段文字</span>
```

`div` 没有语义，只是“一个盒子”，靠 CSS 摆位置。HTML5 提供了更有语义的容器：`header`、`nav`、`main`、`section`、`article`、`footer`，我现在这个页面就是用它们搭的。

### 5. 表格

```html
<table>
  <thead>
    <tr><th>语言</th><th>用途</th></tr>
  </thead>
  <tbody>
    <tr><td>HTML</td><td>结构</td></tr>
    <tr><td>CSS</td><td>样式</td></tr>
  </tbody>
</table>
```

## 四、我自己踩过的坑

| 坑 | 原因 |
| --- | --- |
| 页面顶部出现一大块空白 | `<head>` 里的内容误写进了 `<body>` |
| 中文全变问号 | 忘记写 `<meta charset="UTF-8">` |
| 图片不显示 | 路径写错：`src` 是相对路径，要相对当前 html 文件 |
| 标签没生效 | 开始标签和结束标签没配对，比如漏了 `</p>` |

## 五、我写这个页面的结构

```
header              顶部导航（时间线 / 笔记 / 联系 + 主题按钮）
main
  section.hero      首屏：名字 + 一句话 + 两个按钮
  section#timeline  学习时间线（用 ol > li 写，因为阶段有先后顺序）
  section#projects  三个入口卡片
  section#contact   联系方式
footer              版权 + 更新时间
```

时间线那块我特意用了**有序列表** `ol > li`，而不是一堆 `div`：四个阶段本来就有先后，用 `ol` 语义更准，读屏软件也能知道这是"第一步、第二步"。

## 六、学习资料

- [MDN：HTML 元素参考](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element)
- [MDN：HTML 基础](https://developer.mozilla.org/zh-CN/docs/Learn_web_development)
- 黑马程序员《前端 Web 开发 HTML5+CSS3》第 1–35 集
