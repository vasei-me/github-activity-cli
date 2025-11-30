#!/usr/bin/env node

import { GetUserActivityUseCase } from "./core/use-cases/get-user-activity";
import { CliHandler } from "./infrastructure/cli/cli-handler";
import { GitHubApiRepository } from "./infrastructure/http/github-api-repository";
import { CliPresenter } from "./presentation/cli-presenter";

class GitHubActivityApp {
  private cliHandler: CliHandler;
  private presenter: CliPresenter;

  constructor() {
    this.cliHandler = new CliHandler();
    this.presenter = new CliPresenter();
  }

  async run(): Promise<void> {
    try {
      const { username, options } = this.cliHandler.parseArguments(
        process.argv
      );

      const githubRepo = new GitHubApiRepository();
      const useCase = new GetUserActivityUseCase(githubRepo, this.presenter);

      await useCase.execute(username, options);
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes("help")) {
          this.presenter.displayHelp();
        } else {
          this.presenter.displayError(error.message);
        }
      } else {
        this.presenter.displayError("An unexpected error occurred");
      }
      process.exit(1);
    }
  }
}

// اجرای برنامه
const app = new GitHubActivityApp();
app.run().catch((error) => {
  console.error("💥 Unexpected application error:", error);
  process.exit(1);
});
