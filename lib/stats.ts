import { db } from "@/database/connect";
import { litterTable, SelectLitter } from "@/database/schema";
import { eq, gte, and } from "drizzle-orm";

export async function getGlobalStats(): Promise<SelectLitter[]> {
    const litters = await db.select().from(litterTable);
    return litters;
}

export async function getTodayStatsGlobal(): Promise<SelectLitter[]> {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const litters = await db
        .select()
        .from(litterTable)
        .where(gte(litterTable.reportedAt, startOfDay));
    return litters;
}

export async function getThisWeekStatsGlobal(): Promise<SelectLitter[]> {
    const now = new Date();
    const startOfWeek = new Date(now);
    const dayOfWeek = startOfWeek.getDay();
    const diffToMonday = (dayOfWeek === 0 ? -6 : 1) - dayOfWeek;
    startOfWeek.setDate(startOfWeek.getDate() + diffToMonday);
    startOfWeek.setHours(0, 0, 0, 0);

    const litters = await db
        .select()
        .from(litterTable)
        .where(gte(litterTable.reportedAt, startOfWeek));
    return litters;
}

export async function getThisMonthStatsGlobal(): Promise<SelectLitter[]> {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    startOfMonth.setHours(0, 0, 0, 0);

    const litters = await db
        .select()
        .from(litterTable)
        .where(gte(litterTable.reportedAt, startOfMonth));
    return litters;
}

export async function getTodayStats(stickId: number): Promise<SelectLitter[]> {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const litters = await db
        .select()
        .from(litterTable)
        .where(
            and(
                gte(litterTable.reportedAt, startOfDay),
                eq(litterTable.stickId, stickId)
            )
        );
    return litters;
}

export async function getThisWeekStats(
    stickId: number
): Promise<SelectLitter[]> {
    const now = new Date();
    const startOfWeek = new Date(now);
    const dayOfWeek = startOfWeek.getDay();
    const diffToMonday = (dayOfWeek === 0 ? -6 : 1) - dayOfWeek;
    startOfWeek.setDate(startOfWeek.getDate() + diffToMonday);
    startOfWeek.setHours(0, 0, 0, 0);

    const litters = await db
        .select()
        .from(litterTable)
        .where(
            and(
                gte(litterTable.reportedAt, startOfWeek),
                eq(litterTable.stickId, stickId)
            )
        );
    return litters;
}

export async function getThisMonthStats(
    stickId: number
): Promise<SelectLitter[]> {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    startOfMonth.setHours(0, 0, 0, 0);

    const litters = await db
        .select()
        .from(litterTable)
        .where(
            and(
                gte(litterTable.reportedAt, startOfMonth),
                eq(litterTable.stickId, stickId)
            )
        );
    return litters;
}
