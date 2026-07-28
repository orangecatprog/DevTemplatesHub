import type { PasswordHasherContract } from "./PasswordHasher.contract";

export class FakePasswordHasher implements PasswordHasherContract {
    async hash(password: string): Promise<string> {
        return `password-hash#${password}`;
    }

    async compare(hashedPassword: string, password: string): Promise<boolean> {
        return hashedPassword === "password-hash#" + password;
    }
}
