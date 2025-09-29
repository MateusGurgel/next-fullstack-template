"use server"

import {UserInsertModel, usersSchema} from "@/lib/modules/user/user.schema";
import {db} from "@/lib/drizzle/database";
import {hasField} from "@/lib/utils";

export default async function createUserAction(user: UserInsertModel){
    try {
        const result = await db.insert(usersSchema).values(user).returning();
        return { success: true, user: result[0] };
    }
    catch(error: unknown) {

        if (hasField(error, 'cause')) {

            const typed_error = error as { cause: {code: string, constraint_name: string} };

            // Duplicated email
            if (typed_error.cause.code === "23505" && typed_error.cause.constraint_name === "users_email_unique") {
                return { success: false, message: "This Email is already in use" };
            }

        }

        console.error('Error creating user:', error);
        return { success: false, message: 'Internal Server Error' };
    }
}