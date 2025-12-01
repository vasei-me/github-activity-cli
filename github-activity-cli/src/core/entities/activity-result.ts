import { GitHubEvent } from "./github-event";

export interface ActivityResult {
  username: string;
  events: GitHubEvent[];
  totalEvents: number;
  fetchedAt: Date;
  rateLimit: {
    limit: number;
    remaining: number;
    resetAt: Date;
  };
}

export class ActivityError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public type?: string
  ) {
    super(message);
    this.name = "ActivityError";
  }
}
