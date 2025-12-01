import { ActivityResult } from "../entities";
import { IGitHubRepository } from "../interfaces";

export class GetUserActivity {
  constructor(private repository: IGitHubRepository) {}

  async execute(username: string, limit: number = 10): Promise<ActivityResult> {
    if (!username || username.trim() === "") {
      throw new Error("Username is required");
    }

    if (limit <= 0 || limit > 100) {
      throw new Error("Limit must be between 1 and 100");
    }

    try {
      const events = await this.repository.getUserActivity(username, limit);
      const rateLimit = await this.repository.getRateLimit();

      return {
        username,
        events,
        totalEvents: events.length,
        fetchedAt: new Date(),
        rateLimit,
      };
    } catch (error: any) {
      if (error.message.includes("404")) {
        throw new Error(`User '${username}' not found`);
      } else if (error.message.includes("rate limit")) {
        throw new Error("GitHub API rate limit exceeded");
      } else if (error.message.includes("network")) {
        throw new Error("Network error. Please check your internet connection");
      }
      throw error;
    }
  }
}
