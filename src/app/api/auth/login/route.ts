import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

export async function POST(req: Request, res: Response) {
    try {
        const { email, password } = await req.json();
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return NextResponse.json({ error: "Invalid password" }, { status: 401 });
        }

        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET as string,  // Type assertion ensures it's treated as a string
            { expiresIn: '1d' }
        );
        return NextResponse.json({ token });

    } catch (error) {
        return NextResponse.json({ message: "Internal server error", error }, { status: 500 });

    }
}