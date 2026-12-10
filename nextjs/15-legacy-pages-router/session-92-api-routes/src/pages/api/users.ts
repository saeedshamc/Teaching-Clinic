const users = [
  { id: 1, name: "Ali" },
  { id: 2, name: "Sara" },
];

export default function handler(req: any, res: any) {
  if (req.method === "GET") {
    res.status(200).json({ users });
  } else if (req.method === "POST") {
    const { name } = req.body;
    users.push({ id: users.length + 1, name });
    res.status(201).json({ message: "User created", user: users[users.length - 1] });
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
