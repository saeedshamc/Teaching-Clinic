import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  const url = id
    ? `${process.env.DJANGO_API_URL}/posts/${id}/`
    : `${process.env.DJANGO_API_URL}/posts/`;

  const res = await fetch(url, {
    headers: { Authorization: `Token ${process.env.DJANGO_TOKEN}` },
  });

  const data = await res.json();
  return Response.json(data);
}
