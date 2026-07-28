import type { PasswordHasherContract } from "./PasswordHasher.contract";

export class FakePasswordHasher implements PasswordHasherContract {
    async hash(password: string): Promise<string> {
        return "hashed-password#" + password;
    }

    async compare(hashedPassword: string, password: string): Promise<boolean> {
        return hashedPassword.includes("hashed-password#" + password);
    }
}
