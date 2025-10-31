恭喜你，完成了本节内容的学习！

这一节我们重点讲解了 Next.js 基于文件系统的路由解决方案 App Router，
介绍了用于定义页面的page.js、定义布局的layout.js、定义模板的template.js、
定义加载界面的loading.js、定义错误处理的error.js、定义 404 页面的not-found.js。


在 Next.js 中，有 4 种方式可以实现路由导航：
a. 使用 <Link> 组件。（拓展了原生 HTML <a> 标签的内置组件，用来实现预获取（prefetching） 和客户端路由导航）
b. 使用 useRouter Hook（客户端组件）
c. 使用 redirect 函数（服务端组件）
d. 使用浏览器原生 History API。通常与 usePathname（获取路径名的 hook） 和 useSearchParams（获取页面参数的 hook） 一起使用。
