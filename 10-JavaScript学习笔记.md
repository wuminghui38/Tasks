# JavaScript 学习笔记

## 一、JavaScript 是干什么的

如果说 HTML 是骨架，CSS 是皮肤，那么 JavaScript 是**让页面能响应用户动作**的那部分。

## 二、怎么把 JS 放进页面

```html
<script src="script.js"></script>
```

放在 `</body>` 前面。

## 三、我现在会的

### 用 const 声明变量

```js
const year = 2026;
```

`const` 就是给一个值取个名字存起来，后面用这个名字代替原来的值。你这句我只会说这一句：**我声明了一个变量，只不过变量的值固定是 2026。**

## 四、页面里的 `script.js`（我还在学）

页面里现在写着这些：

```js
const year = 2026;
const yearEl = document.getElementById("year");
yearEl.textContent = year;
```

第一行我会；后面两行我还在学，暂时讲不清。

## 五、我还没学会的

- `document.getElementById`：按 id 找页面元素
- `textContent`：改元素里的文字
- `addEventListener`：监听点击事件
- 数据类型、条件判断、循环、自定义函数
- `console.log`

## 六、学习资料

- [现代 JavaScript 教程（中文）](https://zh.javascript.info/)
- [MDN：JavaScript 指南](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript)
