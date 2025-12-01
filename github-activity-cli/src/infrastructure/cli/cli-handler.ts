import { IActivityPresenter } from "../../core/interfaces/activity-presenter";
import { GetUserActivity } from "../../core/use-cases/get-user-activity";

export interface CliOptions {
  limit: number;
  useCache: boolean;
  format: string;
  verbose: boolean;
}

export class CliHandler {
  constructor(
    private useCase: GetUserActivity,
    private presenter: IActivityPresenter
  ) {}

  async handle(
    username: string,
    options: Partial<CliOptions> = {}
  ): Promise<void> {
    const { limit = 10, format = "simple", verbose = false } = options;

    try {
      // نمایش پیام خوش‌آمد
      this.presenter.showWelcome();

      // نمایش وضعیت در حال بارگذاری
      if (verbose) {
        this.presenter.showLoading();
      }

      // اجرای use case
      const result = await this.useCase.execute(username, limit);

      // نمایش نتایج
      this.presenter.showActivityResult(result, { format, verbose });

      // نمایش وضعیت rate limit
      if (verbose) {
        this.presenter.showRateLimit(
          result.rateLimit.limit,
          result.rateLimit.remaining,
          result.rateLimit.resetAt
        );
      }
    } catch (error: any) {
      this.presenter.showError(error);
      throw error;
    }
  }
}
