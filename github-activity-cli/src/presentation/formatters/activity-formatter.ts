// src/presentation/formatters/activity-formatter.ts
import { GitHubEvent } from "../../core/entities";

export interface FormatOptions {
  showDate: boolean;
  showEmoji: boolean;
  showRepository: boolean;
  maxLength: number;
}

export class ActivityFormatter {
  static format(
    events: GitHubEvent[],
    options: Partial<FormatOptions> = {}
  ): string[] {
    const defaultOptions: FormatOptions = {
      showDate: true,
      showEmoji: true,
      showRepository: true,
      maxLength: 80,
    };

    const opts = { ...defaultOptions, ...options };

    return events.map((event) => {
      const parts: string[] = [];

      if (opts.showDate) {
        const date = new Date(event.created_at);
        parts.push(`[${date.toLocaleDateString()}]`);
      }

      if (opts.showEmoji) {
        parts.push(ActivityFormatter.getEventEmoji(event.type));
      }

      parts.push(ActivityFormatter.formatEventMessage(event));

      let result = parts.join(" ");

      if (result.length > opts.maxLength) {
        result = result.substring(0, opts.maxLength - 3) + "...";
      }

      return result;
    });
  }

  private static getEventEmoji(type: string): string {
    const emojiMap: Record<string, string> = {
      PushEvent: "📤",
      CreateEvent: "🆕",
      DeleteEvent: "🗑️",
      IssuesEvent: "📝",
      IssueCommentEvent: "💬",
      WatchEvent: "⭐",
      ForkEvent: "🍴",
      PullRequestEvent: "🔀",
      PullRequestReviewEvent: "👁️",
      ReleaseEvent: "🏷️",
    };
    return emojiMap[type] || "📋";
  }

  private static formatEventMessage(event: GitHubEvent): string {
    const repoName = event.repo.name.split("/")[1];
    const actor = event.actor.login;

    switch (event.type) {
      case "PushEvent":
        const commits = event.payload.commits || [];
        const commitCount = commits.length;
        const branch = event.payload.ref
          ? event.payload.ref.replace("refs/heads/", "")
          : "main";
        return `${actor} pushed ${commitCount} commit${
          commitCount > 1 ? "s" : ""
        } to ${repoName} (${branch})`;

      case "CreateEvent":
        const refType = event.payload.ref_type || "resource";
        return `${actor} created ${refType} "${
          event.payload.ref || ""
        }" in ${repoName}`;

      default:
        return `${actor} ${event.type
          .replace("Event", "")
          .toLowerCase()} ${repoName}`;
    }
  }
}
