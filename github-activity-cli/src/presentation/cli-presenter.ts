import { GitHubEvent } from "../core/entities/github-event";
import { ActivityPresenter } from "../core/interfaces/activity-presenter";

export class CliPresenter implements ActivityPresenter {
  private colors = {
    reset: "\x1b[0m",
    bright: "\x1b[1m",
    green: "\x1b[32m",
    blue: "\x1b[34m",
    yellow: "\x1b[33m",
    red: "\x1b[31m",
    magenta: "\x1b[35m",
    cyan: "\x1b[36m",
  };

  displayWelcome(username: string): void {
    console.log(
      `\n${this.colors.bright}${this.colors.cyan}🚀 Fetching GitHub activity for ${this.colors.yellow}@${username}${this.colors.reset}\n`
    );
  }

  display(events: GitHubEvent[]): void {
    if (events.length === 0) {
      console.log(
        `${this.colors.yellow}📭 No recent activity found for this user.${this.colors.reset}`
      );
      return;
    }

    console.log(
      `${this.colors.bright}${this.colors.green}📊 Recent Activity (${events.length} events):${this.colors.reset}\n`
    );

    events.forEach((event, index) => {
      const activityText = this.formatEvent(event);
      const number = `${index + 1}.`.padStart(4);
      console.log(
        `${this.colors.blue}${number}${this.colors.reset} ${activityText}`
      );
    });

    console.log(
      `\n${this.colors.cyan}✨ Activity fetch completed!${this.colors.reset}\n`
    );
  }

  displayError(error: string): void {
    console.error(
      `\n${this.colors.red}❌ Error: ${error}${this.colors.reset}\n`
    );
    process.exit(1);
  }

  displayHelp(): void {
    console.log(`
${this.colors.bright}${this.colors.cyan}GitHub Activity CLI - Help${this.colors.reset}

${this.colors.green}Usage:${this.colors.reset}
  github-activity <username> [options]

${this.colors.green}Options:${this.colors.reset}
  --limit <number>    Limit the number of events to display (default: all)
  --help, -h         Show this help message

${this.colors.green}Examples:${this.colors.reset}
  github-activity kamranahmedse
  github-activity john --limit 5
  github-activity torvalds --limit 10

${this.colors.yellow}Note:${this.colors.reset}
  • GitHub API has rate limits for unauthenticated requests
  • Only public activity is displayed
    `);
  }

  private formatEvent(event: GitHubEvent): string {
    const repoName = this.colors.magenta + event.repo.name + this.colors.reset;
    const date = new Date(event.created_at).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const baseText = `${this.colors.yellow}${date}${this.colors.reset} • `;

    switch (event.type) {
      case "PushEvent":
        const commits = event.payload.commits?.length || 0;
        const commitWord = commits === 1 ? "commit" : "commits";
        return `${baseText}${this.colors.green}Pushed${this.colors.reset} ${commits} ${commitWord} to ${repoName}`;

      case "IssuesEvent":
        const action = event.payload.action;
        const actionText = this.capitalize(action);
        const issueEmoji = action === "opened" ? "📝" : "✏️";
        return `${baseText}${issueEmoji} ${this.colors.green}${actionText}${this.colors.reset} an issue in ${repoName}`;

      case "WatchEvent":
        return `${baseText}⭐ ${this.colors.yellow}Starred${this.colors.reset} ${repoName}`;

      case "ForkEvent":
        return `${baseText}🍴 ${this.colors.cyan}Forked${this.colors.reset} ${repoName}`;

      case "PullRequestEvent":
        const prAction = event.payload.action;
        const prActionText = this.capitalize(prAction);
        const prEmoji = prAction === "opened" ? "🔔" : "✅";
        return `${baseText}${prEmoji} ${this.colors.green}${prActionText}${this.colors.reset} a pull request in ${repoName}`;

      case "CreateEvent":
        const refType = event.payload.ref_type;
        const createEmoji = refType === "repository" ? "📁" : "🌿";
        return `${baseText}${createEmoji} ${this.colors.cyan}Created${this.colors.reset} ${refType} in ${repoName}`;

      case "DeleteEvent":
        return `${baseText}🗑️  ${this.colors.red}Deleted${this.colors.reset} ${event.payload.ref_type} in ${repoName}`;

      case "ReleaseEvent":
        return `${baseText}🎉 ${this.colors.green}Released${this.colors.reset} ${event.payload.release?.tag_name} in ${repoName}`;

      default:
        return `${baseText}📌 ${this.colors.cyan}${this.capitalize(
          event.type
        )}${this.colors.reset} in ${repoName}`;
    }
  }

  private capitalize(text: string): string {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }
}
