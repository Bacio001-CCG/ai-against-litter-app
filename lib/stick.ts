import { db } from "@/database/connect";
import { stickTable, SelectStick } from "@/database/schema";
import { eq } from "drizzle-orm";

export async function getStickBySerialNumber(
    serialNumber: string
): Promise<SelectStick | null> {
    const stick = await db
        .select()
        .from(stickTable)
        .where(eq(stickTable.serialNumber, serialNumber))
        .limit(1);
    return stick[0] || null;
}

export async function getStickById(id: number): Promise<SelectStick | null> {
    const stick = await db
        .select()
        .from(stickTable)
        .where(eq(stickTable.id, id))
        .limit(1);
    return stick[0] || null;
}
