import type { TokenGenerator } from "./TokenGenerator.contract";

export class FakeTokenGenerator implements TokenGenerator {
    async generateAccessToken(userId: string): Promise<string> {
        return "fake-access-token__" + userId;
    }

    async generateRefreshToken(sessionId: string, userId: string): Promise<string> {
        return "fake-refresh-token__" + sessionId + "__" + userId;
    }
}
