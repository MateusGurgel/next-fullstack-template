import { defineConfig } from "drizzle-kit";
import {POSTGRES_URL} from "@/lib/env";

export default defineConfig({
    out: './migrations',
    schema: [
        './src/lib/modules/**/*.schema.ts'
    ],
    dialect: 'postgresql',
    dbCredentials: {
        url: POSTGRES_URL,
    },
    verbose: true,
    strict: true,
});
