import { ActivityResult, GitHubEvent } from "../entities";

export interface IGitHubRepository {
  getUserActivity(username: string, limit?: number): Promise<GitHubEvent[]>;
  getUserActivityWithMetadata(
    username: string,
    limit?: number
  ): Promise<ActivityResult>;
  getRateLimit(): Promise<{
    limit: number;
    remaining: number;
    resetAt: Date;
  }>;
}
