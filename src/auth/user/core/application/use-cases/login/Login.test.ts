import { beforeEach, describe, expect, test } from "vitest";
import { LoginUseCase } from "./Login.use-case";
import { FakeUserRepository } from "@/auth/user/core/domain/user/repository/UserRepository.fake.test";
import { FakeSessionRepository } from "@/auth/user/core/domain/session/repository/SessionRepository.fake.test";
import { FakePasswordHasher } from "../../contracts/password-hasher/PasswordHasher.fake.test";
import { FakeTokenGenerator } from "@/auth/user/core/application/contracts/token-generator/TokenGenerator.fake.test";
import { FakeIdGenerator } from "@/shared/core/application/contracts/id-generator/IdGenerator.fake.test";

describe("Login UseCase", () => {
    let userRepository: FakeUserRepository;
    let sessionRepository: FakeSessionRepository;
    let passwordHasher: FakePasswordHasher;
    let tokenGenerator: FakeTokenGenerator;
    let idGenerator: FakeIdGenerator;

    let useCase: LoginUseCase;

    beforeEach(async () => {
        userRepository = new FakeUserRepository();
        sessionRepository = new FakeSessionRepository();
        passwordHasher = new FakePasswordHasher();
        tokenGenerator = new FakeTokenGenerator();
        idGenerator = new FakeIdGenerator();

        useCase = new LoginUseCase(
            userRepository,
            sessionRepository,
            passwordHasher,
            tokenGenerator,
            idGenerator,
        );

        const password = await passwordHasher.hash("test_-password123");

        await userRepository.save({
            id: "user-id",
            email: "test@email.com",
            password,
            accountId: "account-id",
        });
    });

    test("should login successfully", async () => {
        await userRepository.save({
            id: "user-id",
            email: "test@email.com",
            password: "test_-password123",
            accountId: "account-id",
        });

        const result = await useCase.execute({
            email: "test@email.com",
            password: "test_-password123",
        });

        expect(result).toEqual({
            accessToken: "fake-access-token__user-id",
            refreshToken: result.refreshToken,
            expiresIn: 900,
        });

        const sessions = await sessionRepository.findByUserId("user-id");

        expect(result.refreshToken).toBe("fake-refresh-token__" + sessions[0]?.id + "__user-id");

        expect(sessions).toHaveLength(1);
    });

    test("should reject when email does not exist", async () => {
        const act = () =>
            useCase.execute({
                email: "unknown@email.com",
                password: "test_-password123",
            });

        await expect(act()).rejects.toThrow("Invalid credentials");
    });

    test("should reject when password is invalid", async () => {
        const act = () =>
            useCase.execute({
                email: "test@email.com",
                password: "wrong-password",
            });

        await expect(act()).rejects.toThrow("Invalid credentials");
    });
});
