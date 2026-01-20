import {
    pgTable,
    integer,
    serial,
    text,
    timestamp,
    pgEnum,
    doublePrecision,
} from "drizzle-orm/pg-core";

export const litterCategoryEnum = pgEnum("litter_category", [
    "plastic",
    "metal",
    "glass",
    "paper",
    "organic",
    "other",
]);

export const litterTable = pgTable("litter", {
    id: serial("id").primaryKey(),
    category: litterCategoryEnum("category").notNull(),
    description: text("ai_description"),
    imageUrl: text("image_url"),
    latitude: doublePrecision("latitude").notNull(),
    longitude: doublePrecision("longitude").notNull(),
    reportedAt: timestamp("reported_at").defaultNow().notNull(),
    stickId: integer("stick_id").notNull(),
});

export const userTable = pgTable("user", {
    id: serial("id").primaryKey(),
    username: text("username").notNull().unique(),
    email: text("email").notNull().unique(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const stickTable = pgTable("stick", {
    id: serial("id").primaryKey(),
    serialNumber: text("serial_number").notNull().unique(),
    userId: integer("user_id").notNull(),
});

export type InsertLitter = typeof litterTable.$inferInsert;
export type SelectLitter = typeof litterTable.$inferSelect;

export type InsertUser = typeof userTable.$inferInsert;
export type SelectUser = typeof userTable.$inferSelect;

export type InsertStick = typeof stickTable.$inferInsert;
export type SelectStick = typeof stickTable.$inferSelect;
