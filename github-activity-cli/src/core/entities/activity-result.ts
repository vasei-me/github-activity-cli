import { GitHubEvent } from "./github-event";

export interface ActivityResult {
  success: boolean;
  data?: GitHubEvent[];
  error?: string;
  username?: string;
  totalCount?: number;
}

export interface ActivityOptions {
  limit?: number;
  verbose?: boolean;
}
