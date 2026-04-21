import { NextResponse } from "next/server"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const {id} = await params
  const imageUrl = `https://api.unsplash.com/photos/${id}/download?client_id=Pi4TygkCbQU5oTQnQSVZ_KrZcq9OTIEEZM2M8eDckiw`

  const response1 = await fetch(imageUrl)
  if (!response1.ok) {
    return NextResponse.json({ error: "Download failed" }, { status: 500 })
  }

  const downloadData = await response1.json()
  const imageResponse = await fetch(downloadData.url)

  if (!imageResponse.ok) {
    return NextResponse.json({ error: "Image fetch failed" }, { status: 500 })
  }

  const buffer = await imageResponse.arrayBuffer()

  return new NextResponse(Buffer.from(buffer), {
    headers: {
      "Content-Type": imageResponse.headers.get("content-type") ?? "image/jpeg",
      "Content-Disposition": `attachment; filename="${id}.jpg"`,
    },
  })
}