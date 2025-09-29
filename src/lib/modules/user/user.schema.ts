import { pgTable, varchar } from "drizzle-orm/pg-core";
import {baseColumns} from "@/lib/drizzle/base-comlumns";
import {InferInsertModel, InferSelectModel} from "drizzle-orm";

export const usersSchema = pgTable("users", {
    ...baseColumns,
    firstName: varchar({length: 255}).notNull(),
    lastName: varchar({length: 255}).notNull(),
    email: varchar({length: 255}).notNull().unique(),
    password: varchar({length: 255}).notNull(),
});

export type UserSelectModel = InferSelectModel<typeof usersSchema>
export type UserInsertModel = InferInsertModel<typeof usersSchema>