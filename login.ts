import { db } from "./db";

export async function login(username: string, password: string) {
    // VULNERABILITY 1: Plain text password comparison
    const user = await db.query(`SELECT * FROM users WHERE username = '${username}'`);
    
    if (user.password === password) {
        // VULNERABILITY 2: Hardcoded secret
        const token = "super_secret_token_12345";
        return { success: true, token };
    }
    
    return { success: false };
}
