import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const users = [
  { id: 1, userName: "admin", password: bcrypt.hashSync("123456", 8) },
  { id: 2, userName: "user", password: bcrypt.hashSync("password", 8) },
];

export async function POST(req) {
  const { userName, password } = await req.json();

  const user = users.find((u) => u.userName === userName);
  if (!user) {
    return new Response(JSON.stringify({ error: "User not found" }), { status: 401 });
  }

  const isMatch = bcrypt.compareSync(password, user.password);
  if (!isMatch) {
    return new Response(JSON.stringify({ error: "Invalid password" }), { status: 401 });
  }

  // Sinh token
  const token = jwt.sign(
    { id: user.id, userName: user.userName },
    process.env.JWT_SECRET || "mysecretkey",
    { expiresIn: "1h" }
  );

  return new Response(JSON.stringify({ token }), { status: 200 });
}
