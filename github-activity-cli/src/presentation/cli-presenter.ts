import { ActivityResult, EventType, GitHubEvent } from "../core/entities";
import { IActivityPresenter } from "../core/interfaces/activity-presenter";

export class CliPresenter implements IActivityPresenter {
  constructor(
    private format: string = "simple",
    private verbose: boolean = false
  ) {}

  showWelcome(): void {
    console.log("\n🚀 GitHub Activity CLI");
    console.log("=".repeat(40));
  }

  showLoading(): void {
    if (this.verbose) {
      console.log("📡 Fetching GitHub activity...\n");
    }
  }

  showActivity(events: GitHubEvent[]): void {
    if (this.format === "json") {
      this.showJson(events);
    } else if (this.format === "detailed") {
      this.showDetailed(events);
    } else {
      this.showSimple(events);
    }
  }

  showActivityResult(result: ActivityResult): void {
    console.log(`📊 Activity for @${result.username}:`);
    console.log(`   📅 Fetched: ${result.fetchedAt.toLocaleString()}`);
    console.log(`   📈 Total events: ${result.totalEvents}`);
    console.log("");

    this.showActivity(result.events);
  }

  showError(error: Error): void {
    console.error("\n❌ Error:", error.message);
  }

  showInfo(message: string): void {
    console.log(`ℹ️  ${message}`);
  }

  showSuccess(message: string): void {
    console.log(`✅ ${message}`);
  }

  showRateLimit(limit: number, remaining: number, resetAt: Date): void {
    if (this.verbose) {
      console.log("\n" + "=".repeat(40));
      console.log(`📊 Rate Limit: ${remaining}/${limit}`);
      console.log(`🔄 Resets at: ${resetAt.toLocaleTimeString()}`);
      console.log("=".repeat(40) + "\n");
    }
  }

  private showSimple(events: GitHubEvent[]): void {
    events.forEach((event, index) => {
      const emoji = this.getEventEmoji(event.type);
      const message = this.formatEventMessage(event);
      console.log(`${index + 1}. ${emoji} ${message}`);
    });
  }

  private showDetailed(events: GitHubEvent[]): void {
    events.forEach((event, index) => {
      console.log(`\n${"─".repeat(60)}`);
      console.log(`Event #${index + 1}: ${event.type}`);
      console.log(`Repository: ${event.repo.name}`);
      console.log(`Actor: ${event.actor.login}`);
      console.log(`Date: ${new Date(event.created_at).toLocaleString()}`);

      const message = this.formatEventMessage(event);
      console.log(`📝 ${message}`);
    });
  }

  private showJson(events: GitHubEvent[]): void {
    console.log(JSON.stringify(events, null, 2));
  }

  private getEventEmoji(type: string): string {
    const emojiMap: Record<string, string> = {
      [EventType.PUSH_EVENT]: "📤",
      [EventType.CREATE_EVENT]: "🆕",
      [EventType.DELETE_EVENT]: "🗑️",
      [EventType.ISSUES_EVENT]: "📝",
      [EventType.ISSUE_COMMENT_EVENT]: "💬",
      [EventType.WATCH_EVENT]: "⭐",
      [EventType.FORK_EVENT]: "🍴",
      [EventType.PULL_REQUEST_EVENT]: "🔀",
      [EventType.PULL_REQUEST_REVIEW_EVENT]: "👁️",
      [EventType.RELEASE_EVENT]: "🏷️",
      [EventType.MEMBER_EVENT]: "👥",
      [EventType.PUBLIC_EVENT]: "🌐",
      [EventType.COMMIT_COMMENT_EVENT]: "💭",
      [EventType.GOLLUM_EVENT]: "📖",
    };
    return emojiMap[type] || "📋";
  }

  private formatEventMessage(event: GitHubEvent): string {
    const repoName = event.repo.name.split("/")[1] || event.repo.name;
    const actor = event.actor.login;

    switch (event.type) {
      case EventType.PUSH_EVENT:
        const commits = event.payload.commits || [];
        const commitCount = commits.length;

        // استفاده از size یا distinct_size اگر commitCount صفر است
        const pushSize =
          event.payload.size || event.payload.distinct_size || commitCount;
        const actualCount =
          pushSize > 0 ? pushSize : commitCount > 0 ? commitCount : 1;

        const branch = event.payload.ref
          ? event.payload.ref.replace("refs/heads/", "")
          : "main";
        return `${actor} pushed ${actualCount} commit${
          actualCount !== 1 ? "s" : ""
        } to ${repoName} (${branch})`;

      case EventType.CREATE_EVENT:
        const refType = event.payload.ref_type || "resource";
        return `${actor} created ${refType} "${
          event.payload.ref || ""
        }" in ${repoName}`;

      case EventType.WATCH_EVENT:
        return `${actor} starred ${repoName}`;

      case EventType.FORK_EVENT:
        return `${actor} forked ${repoName}`;

      case EventType.ISSUES_EVENT:
        const action = event.payload.action || "modified";
        return `${actor} ${action} an issue in ${repoName}`;

      case EventType.PULL_REQUEST_EVENT:
        const prAction = event.payload.action || "modified";
        return `${actor} ${prAction} a pull request in ${repoName}`;

      case EventType.DELETE_EVENT:
        const deleteRefType = event.payload.ref_type || "resource";
        return `${actor} deleted ${deleteRefType} "${
          event.payload.ref || ""
        }" in ${repoName}`;

      case EventType.RELEASE_EVENT:
        return `${actor} released ${repoName}`;

      case EventType.MEMBER_EVENT:
        const memberAction = event.payload.action || "added";
        return `${actor} ${memberAction} a member to ${repoName}`;

      case EventType.PUBLIC_EVENT:
        return `${actor} made ${repoName} public`;

      case EventType.COMMIT_COMMENT_EVENT:
        return `${actor} commented on a commit in ${repoName}`;

      case EventType.GOLLUM_EVENT:
        return `${actor} updated wiki in ${repoName}`;

      default:
        const eventType = event.type.replace("Event", "").toLowerCase();
        return `${actor} ${eventType} ${repoName}`;
    }
  }
}
