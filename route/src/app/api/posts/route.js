export async function POST(request) {
  const article = await request.json()

  return NextResponse.json({
    id: Math.random().toString(36).slice(-8),
    data: article
  }, { status: 201 })
}




// export async function GET() {
//   const res = await fetch('https://jsonplaceholder.typicode.com/posts')
//   const data = await res.json()

//   return Response.json({ data })
// }


/**
 *route.js
export async function GET(request) {}

export async function HEAD(request) {}

export async function POST(request) {}

export async function PUT(request) {}

export async function DELETE(request) {}

export async function PATCH(request) {}

// 如果 `OPTIONS` 没有定义, Next.js 会自动实现 `OPTIONS`
export async function OPTIONS(request) {}

 *
 */
