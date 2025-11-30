import { ActivityOptions } from "../entities/activity-result";
import { GitHubEvent } from "../entities/github-event";

export interface GitHubRepository {
  getUserEvents(
    username: string,
    options?: ActivityOptions
  ): Promise<GitHubEvent[]>;
  validateUsername(username: string): boolean;
}
