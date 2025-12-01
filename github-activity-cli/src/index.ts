#!/usr/bin/env node
import { program } from "commander";
import { GetUserActivity } from "./core/use-cases/get-user-activity";
import { CliHandler } from "./infrastructure/cli/cli-handler";
import { GitHubApiRepository } from "./infrastructure/http/github-api-repository";
import { CliPresenter } from "./presentation/cli-presenter";

// تنظیمات CLI
program
  .name("github-activity")
  .description("Fetch and display GitHub user activity")
  .version("1.0.0")
  .argument("<username>", "GitHub username")
  .option("-l, --limit <number>", "Limit number of activities", "10")
  .option(
    "-f, --format <type>",
    "Output format (simple, json, detailed)",
    "simple"
  )
  .option("-v, --verbose", "Show detailed logs")
  .action(async (username, options) => {
    try {
      console.log(`🔍 Fetching activity for @${username}...`);

      // ایجاد وابستگی‌ها
      const repository = new GitHubApiRepository();
      const presenter = new CliPresenter(options.format, options.verbose);
      const useCase = new GetUserActivity(repository);

      // اجرای دستور
      const handler = new CliHandler(useCase, presenter);
      await handler.handle(username, {
        limit: parseInt(options.limit),
        format: options.format,
        verbose: options.verbose,
      });
    } catch (error: any) {
      console.error("\n❌ Error:", error.message);
      process.exit(1);
    }
  });

// پارس کردن آرگومان‌ها
program.parse();
