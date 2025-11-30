import { GitHubEvent } from "../entities/github-event";
import { ActivityResult } from "../entities/activity-result";

export interface ActivityPresenter {
  display(events: GitHubEvent[]): void;
  displayError(error: string): void;
  displayHelp(): void;
  displayWelcome(username: string): void;
}
