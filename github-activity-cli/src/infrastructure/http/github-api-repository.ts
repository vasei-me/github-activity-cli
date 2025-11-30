import axios from "axios";
import { ActivityOptions } from "../../core/entities/activity-result";
import { GitHubEvent } from "../../core/entities/github-event";
import { GitHubRepository } from "../../core/interfaces/github-repository";

export class GitHubApiRepository implements GitHubRepository {
  private client;

  constructor() {
    this.client = axios.create({
      baseURL: "https://api.github.com",
      timeout: 10000,
      headers: {
        "User-Agent": "GitHub-Activity-CLI/1.0.0",
        Accept: "application/vnd.github.v3+json",
      },
    });
  }

  validateUsername(username: string): boolean {
    // GitHub username validation: alphanumeric and hyphens, 1-39 characters
    const usernameRegex = /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/;
    return usernameRegex.test(username);
  }

  async getUserEvents(
    username: string,
    options?: ActivityOptions
  ): Promise<GitHubEvent[]> {
    try {
      const response = await this.client.get<GitHubEvent[]>(
        `/users/${username}/events`
      );

      let events = response.data;

      // Apply limit if specified
      if (options?.limit && options.limit > 0) {
        events = events.slice(0, options.limit);
      }

      return events;
    } catch (error: any) {
      this.handleApiError(error, username);
    }
  }

  private handleApiError(error: any, username: string): never {
    if (error.response) {
      const status = error.response.status;
      const message = error.response.data?.message || error.message;

      switch (status) {
        case 404:
          throw new Error(`GitHub user '${username}' not found`);

        case 403:
          if (error.response.headers["x-ratelimit-remaining"] === "0") {
            const resetTime = error.response.headers["x-ratelimit-reset"];
            const resetDate = resetTime
              ? new Date(parseInt(resetTime) * 1000)
              : null;
            throw new Error(
              `API rate limit exceeded. Please try again after ${resetDate?.toLocaleTimeString()}`
            );
          }
          throw new Error(
            "Access forbidden. Please check your network or try again later."
          );

        case 401:
          throw new Error(
            "Authentication failed. The GitHub API may be experiencing issues."
          );

        case 500:
        case 502:
        case 503:
          throw new Error(
            "GitHub API is currently unavailable. Please try again later."
          );

        default:
          throw new Error(`Failed to fetch user activity: ${message}`);
      }
    } else if (error.request) {
      throw new Error("Network error: Unable to connect to GitHub API");
    } else {
      throw new Error(`Unexpected error: ${error.message}`);
    }
  }
}
