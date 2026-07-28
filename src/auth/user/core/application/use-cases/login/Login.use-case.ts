import type { UseCase } from "@/shared/core/application/use-cases";
import type { LoginInputDTO, LoginOutputDTO } from "./dtos";
import type { IdGeneratorContract } from "@/shared/core/application/contracts/id-generator";
import type { TokenGenerator } from "../../contracts/token-generator";
import type { PasswordHasherContract } from "../../contracts/password-hasher";
import type { SessionRepositoryContract } from "../../../domain/session/repository/SessionRepository.contract";
import type { UserRepositoryContract } from "../../../domain/user/repository";

export class LoginUseCase implements UseCase<LoginInputDTO, LoginOutputDTO> {
    constructor(
        private readonly userRepository: UserRepositoryContract,
        private readonly sessionRepository: SessionRepositoryContract,
        private readonly passwordHasher: PasswordHasherContract,
        private readonly tokenGenerator: TokenGenerator,
        private readonly idGenerator: IdGeneratorContract,
    ) {}

    async execute(input: LoginInputDTO): Promise<LoginOutputDTO> {
        const user = await this.userRepository.findByEmail(input.email);

        if (!user) {
            throw new Error("Invalid credentials");
        }

        const passwordIsValid = await this.passwordHasher.compare(user.password, input.password);

        if (!passwordIsValid) {
            throw new Error("Invalid credentials (pass)" + user.password + "   " + input.password);
        }

        const sessionId = this.idGenerator.generate();

        await this.sessionRepository.save({
            id: sessionId,
            userId: user.id,
            refreshTokenHash: await this.passwordHasher.hash(input.password),
        });

        return {
            refreshToken: await this.tokenGenerator.generateRefreshToken(sessionId, user.id),
            accessToken: await this.tokenGenerator.generateAccessToken(user.id),
            expiresIn: 900,
        };
    }
}
