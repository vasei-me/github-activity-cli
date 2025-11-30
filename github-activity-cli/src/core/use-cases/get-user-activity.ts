import { ActivityOptions } from "../entities/activity-result";
import { ActivityPresenter } from "../interfaces/activity-presenter";
import { GitHubRepository } from "../interfaces/github-repository";

export class GetUserActivityUseCase {
  constructor(
    private githubRepo: GitHubRepository,
    private presenter: ActivityPresenter
  ) {}

  async execute(username: string, options?: ActivityOptions): Promise<void> {
    try {
      // Validate username
      if (!this.githubRepo.validateUsername(username)) {
        this.presenter.displayError("Invalid GitHub username format");
        return;
      }

      this.presenter.displayWelcome(username);

      // Fetch user events
      const events = await this.githubRepo.getUserEvents(username, options);

      // Display results
      this.presenter.display(events);
    } catch (error) {
      this.presenter.displayError(
        error instanceof Error ? error.message : "An unknown error occurred"
      );
    }
  }
}
