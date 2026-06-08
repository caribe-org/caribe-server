import { Auth } from "@/auth";
import { expect, test } from "bun:test"; 
import { generateAuthToken } from "@/auth/sessions";


test("Returns invalid if invalid email provided",  async () => {
    const auth = new Auth(); 

    const result = await auth.login({
        email: "invalid-email", 
        password: "validpassword"
    }); 
    expect(result.data).toBeNull();
    expect(result.message).toBe("Invalid login data");
})

test("Returns invalid if password is too short",  async () => {
    const auth = new Auth(); 

    const result = await auth.login({
        email: "valid@example.com", 
        password: "short", 
    }); 

    expect(result.data).toBeNull();
    expect(result.message).toBe("Invalid login data");
})

test("Returns two differents tokens for the same user", () => {
    const token = generateAuthToken({
        userId: "user123"
    }); 
    const token2 = generateAuthToken({
        userId: "user123"
    });

    expect(token).not.toBe(token2);
})

test("Returns a token string", () => {
    const token = generateAuthToken({
        userId: "user123"
    });

    expect(typeof token).toBe("string");
    expect(token.length).toBeGreaterThan(0);
})