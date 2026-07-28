import type { RepositoryContract } from "@/shared/core/application/contracts/repository";
import type { Session } from "../Session";

export interface SessionRepositoryContract extends RepositoryContract<Session> {
    findByRefreshTokenHash(refreshTokenHash: string): Promise<Session | null>;

    findByUserId(userId: string): Promise<Session[]>;
}
