export async function GET() {
  const users = [{ id: 1, name: "Ali" }, { id: 2, name: "Sara" }];
  return Response.json({ users });
}

export async function POST(req: Request) {
  const body = await req.json();
  return Response.json({ message: "User created", data: body }, { status: 201 });
}
