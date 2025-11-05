// app/feedback/page.tsx
import { prisma } from "../../../lib/prisma";
import Client from "./ui";

export default async function Page() {
    const initial = await prisma.feedback.findMany({
        orderBy: { createdAt: "desc" },
    });
    return <Client initialItems={initial} />;
}
