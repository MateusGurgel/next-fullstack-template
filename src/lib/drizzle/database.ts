import {drizzle} from 'drizzle-orm/postgres-js'
import {POSTGRES_URL} from "@/lib/env";

export const db = drizzle(POSTGRES_URL);