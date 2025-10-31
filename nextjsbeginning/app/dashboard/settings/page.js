// app/dashboard/settings/page.js
export default function Page() {
  return <h1>Hello, Settings!</h1>
}

/**
 * 其中，nav 来自于 app/dashboard/layout.js，
 * Hello, Settings! 来自于 app/dashboard/settings/page.js

你可以发现：布局是支持嵌套的，
app/dashboard/settings/page.js 会使用 app/layout.js 和 app/dashboard/layout.js 两个布局中的内容，
不过因为我们没有在 app/layout.js 写入可以展示的内容，所以图中没有体现出来。
 */
