import { describe, test, expect, beforeEach } from "vitest";
import { RegisterUseCase } from "./Register.use-case";
import { FakeUserRepository } from "../../../domain/user/repository/UserRepository.fake.test";
import { FakePasswordHasher } from "../../contracts/password-hasher/PasswordHasher.fake.test";
import { FakeIdGenerator } from "@/shared/core/application/contracts/id-generator/IdGenerator.fake.test";
import { FakeAccountRepository } from "@/auth/account/core/domain/account/repository/AccountRepository.fake.test";

describe("Register UseCase", () => {
    let userRepository: FakeUserRepository;
    let passwordHasher: FakePasswordHasher;
    let idGenerator: FakeIdGenerator;
    let accountRepository: FakeAccountRepository;
    let useCase: RegisterUseCase;

    beforeEach(() => {
        userRepository = new FakeUserRepository();
        passwordHasher = new FakePasswordHasher();
        idGenerator = new FakeIdGenerator();
        accountRepository = new FakeAccountRepository();

        useCase = new RegisterUseCase(
            userRepository,
            passwordHasher,
            idGenerator,
            accountRepository,
        );
    });

    test("should register a valid user", async () => {
        const result = await useCase.execute({
            email: "test@email.com",
            password: "test_-password123",
            confirmPassword: "test_-password123",
        });

        const user = await userRepository.findById(result.userId);
        const account = await accountRepository.findById(result.accountId);
        expect(user).toBeDefined();
        expect(account).toBeDefined();

        expect(user!.email).toBe("test@email.com");

        expect(await passwordHasher.compare(user!.password, "test_-password123")).toBe(true);

        expect(account).toMatchObject({
            username: user!.email,
            bio: "",
        });
    });

    test("should reject when passwords don't match", async () => {
        const act = () =>
            useCase.execute({
                email: "test@email.com",
                password: "test_-password123",
                confirmPassword: "DIFFERENT_password123",
            });

        await expect(act()).rejects.toThrow("Passwords do not match");
    });

    test("should reject when email is already taken", async () => {
        await useCase.execute({
            email: "same@email.com",
            password: "test_-password123",
            confirmPassword: "test_-password123",
        });

        const act = () =>
            useCase.execute({
                email: "same@email.com",
                password: "other_-password123",
                confirmPassword: "other_-password123",
            });

        await expect(act()).rejects.toThrow("Email is already taken");
    });
});
