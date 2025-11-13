import { NextResponse } from 'next/server'

export async function GET(request, { params }) {
  const field = request.nextUrl.searchParams.get("dataField")
  const data = await ((await fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`)).json())
  const result = field ? { [field]: data[field] } : data
  return NextResponse.json(result)
}

/**
 *

request 是 Next.js 中代表一次 HTTP 请求的对象，
在 API 路由（route.js）或者中间件（middleware.js）中都会出现。

简单来说，它就是：

📦 一个封装了 请求信息（URL、头部、body、cookie、方法等） 的对象。

⸻

🧠 一、request 的本质

在 Next.js 13+ App Router 模式中，
request 的类型是 👉 NextRequest，
它继承自浏览器标准的 Request 对象，
再额外加了一些 Next.js 特有的功能。

⸻

📘 二、使用场景

你在定义一个 API 路由时，比如：

export async function GET(request) {
  // 这里的 request 就是 NextRequest 对象
}

或者：

export async function POST(request) {
  const body = await request.json()
}

这里的 request 是由 Next.js 在收到 HTTP 请求时自动传入的。
每个请求都会有一个自己的 request 对象。

⸻

⚙️ 三、request 常用属性和方法

✅ 1️⃣ request.method

HTTP 方法（GET、POST、PUT、DELETE 等）

console.log(request.method) // "GET"


⸻

✅ 2️⃣ request.url / request.nextUrl

请求的完整 URL。

但 Next.js 推荐你使用 nextUrl，因为它是增强版。

// 原生 URL
console.log(request.url)
// => "http://localhost:3000/api/posts/1?dataField=title"

// Next.js 提供的 nextUrl
console.log(request.nextUrl.pathname)       // "/api/posts/1"
console.log(request.nextUrl.searchParams)   // URLSearchParams { "dataField" => "title" }


⸻

✅ 3️⃣ request.headers

读取请求头（headers）

console.log(request.headers.get("user-agent"))


⸻

✅ 4️⃣ request.cookies

Next.js 扩展的 cookie 读取功能：

import { cookies } from "next/headers";

export async function GET(request) {
  const allCookies = cookies();  // 访问所有 cookies
  const token = allCookies.get('token')?.value
  console.log(token)
}

⚠️ 注意：在 App Router 模式下，推荐通过 next/headers 来访问 cookies。

⸻

✅ 5️⃣ request.json() / request.text() / request.formData()

如果是 POST 请求，就可以从 body 中读取数据：

export async function POST(request) {
  const data = await request.json()
  console.log(data)  // { name: 'Lee', age: 20 }
}


⸻

💡 四、Next.js 为什么要扩展它？

标准的 Web Request API 功能有限，而 Next.js 提供的 NextRequest 增加了更多便利：

属性	来源	说明
nextUrl	Next.js 扩展	提供更好用的 URL 对象
geo	Next.js 扩展	获取请求的地理位置（国家、省份）
ip	Next.js 扩展	获取访问者的 IP 地址
cookies	Next.js 扩展	快捷读取 cookie


⸻

🌍 五、你可以把 request 理解为前端 fetch 的“镜像”

比如你前端发一个请求：

await fetch("/api/posts/1?dataField=title", {
  method: "GET",
  headers: { "x-test": "hello" },
})

那么在后端（route.js）收到后，对应的：

export async function GET(request) {
  console.log(request.method)          // "GET"
  console.log(request.nextUrl.pathname) // "/api/posts/1"
  console.log(request.headers.get("x-test")) // "hello"
}

就能完全访问这次请求的所有信息。

⸻

✅ 六、一句话总结

request 是表示客户端发来的 HTTP 请求的对象，
你可以用它来读取 URL、方法、body、headers、cookies 等所有请求信息。

⸻

 */
