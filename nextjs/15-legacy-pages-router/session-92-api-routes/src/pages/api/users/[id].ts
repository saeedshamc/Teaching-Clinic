const users = [
  { id: 1, name: "Ali" },
  { id: 2, name: "Sara" },
];

export default function handler(req: any, res: any) {
  const { id } = req.query;
  const user = users.find((u) => u.id === Number(id));

  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  if (req.method === "GET") {
    res.status(200).json({ user });
  } else if (req.method === "PUT") {
    user.name = req.body.name;
    res.status(200).json({ message: "User updated", user });
  } else if (req.method === "DELETE") {
    res.status(200).json({ message: "User deleted" });
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
