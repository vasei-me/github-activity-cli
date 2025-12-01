import { ActivityResult, GitHubEvent } from "../entities";

export interface IActivityPresenter {
  showWelcome(): void;
  showLoading(): void;
  showActivity(events: GitHubEvent[], options?: any): void;
  showActivityResult(result: ActivityResult, options?: any): void;
  showError(error: Error): void;
  showInfo(message: string): void;
  showSuccess(message: string): void;
  showRateLimit(limit: number, remaining: number, resetAt: Date): void;
}
