import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";

export async function GET() {
    const items = await prisma.feedback.findMany({
    orderBy: { createdAt: "desc" },
    });
        return NextResponse.json(items);
}

export async function POST(req: Request) {
    const { message } = await req.json();
    if (!message || typeof message !== "string") {
        return NextResponse.json({ error: "message required" }, { status: 400 });
    }
    const item = await prisma.feedback.create({ data: { message } });
        return NextResponse.json(item, { status: 201 });
}
