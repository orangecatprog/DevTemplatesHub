export interface TokenGenerator {
    generateAccessToken(userId: string): Promise<string>;

    generateRefreshToken(sessionId: string, userId: string): Promise<string>;
}
