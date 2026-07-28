import { FakeRepository } from "@/shared/core/application/contracts/repository/Repository.fake.test";
import type { SessionRepositoryContract } from "./SessionRepository.contract";
import type { Session } from "../Session";

export class FakeSessionRepository
    extends FakeRepository<Session>
    implements SessionRepositoryContract
{
    async findByRefreshTokenHash(refreshTokenHash: string): Promise<Session | null> {
        return this.findOne({ refreshTokenHash });
    }

    async findByUserId(userId: string): Promise<Session[]> {
        return this.items.filter((item) => item.userId === userId);
    }
}
