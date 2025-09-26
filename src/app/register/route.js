import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

let users = []; // giả lập database trong bộ nhớ

export async function POST(req) {
  const { userName, password } = await req.json();

  // Mã hóa mật khẩu
  const hashedPassword = await bcrypt.hash(password, 10);

  // Lưu user vào "database"
  users.push({ userName, password: hashedPassword });

  return NextResponse.json({ message: "User registered!" });
}

// để tiện export users sang file login
export { users };
