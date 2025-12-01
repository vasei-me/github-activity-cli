import https from "https";
import { ActivityResult, GitHubEvent } from "../../core/entities";
import { IGitHubRepository } from "../../core/interfaces/github-repository";

export class GitHubApiRepository implements IGitHubRepository {
  private readonly BASE_URL = "https://api.github.com";
  private readonly USER_AGENT = "GitHub-Activity-CLI/1.0.0";

  async getUserActivity(
    username: string,
    limit: number = 10
  ): Promise<GitHubEvent[]> {
    return new Promise((resolve, reject) => {
      // ساخت URL درست
      const url = `${this.BASE_URL}/users/${encodeURIComponent(
        username
      )}/events?per_page=${limit}`;

      console.log(`🔗 Calling GitHub API: ${url}`);

      const options = {
        headers: {
          "User-Agent": this.USER_AGENT,
          Accept: "application/vnd.github.v3+json",
        },
      };

      const req = https.get(url, options, (res) => {
        console.log(`📡 Status Code: ${res.statusCode}`);

        let data = "";

        res.on("data", (chunk) => {
          data += chunk;
        });

        res.on("end", () => {
          console.log(`📦 Received ${data.length} bytes of data`);

          if (res.statusCode === 200) {
            try {
              const events: GitHubEvent[] = JSON.parse(data);
              console.log(`✅ Success! Found ${events.length} events`);
              resolve(events);
            } catch (error) {
              const err = error as Error;
              console.error("❌ JSON Parse Error:", err.message);
              reject(new Error("Failed to parse GitHub API response"));
            }
          } else if (res.statusCode === 404) {
            reject(new Error(`User '${username}' not found`));
          } else if (res.statusCode === 403) {
            reject(
              new Error("GitHub API rate limit exceeded. Try again later.")
            );
          } else if (res.statusCode === 401) {
            reject(new Error("Authentication required"));
          } else {
            reject(new Error(`GitHub API error: ${res.statusCode}`));
          }
        });
      });

      req.on("error", (error) => {
        console.error("❌ Network Error:", error.message);
        reject(new Error(`Network error: ${error.message}`));
      });

      // تایم‌اوت برای جلوگیری از گیر کردن
      req.setTimeout(15000, () => {
        req.destroy();
        reject(new Error("Request timeout after 15 seconds"));
      });
    });
  }

  async getUserActivityWithMetadata(
    username: string,
    limit?: number
  ): Promise<ActivityResult> {
    const events = await this.getUserActivity(username, limit);
    const rateLimit = await this.getRateLimit();

    return {
      username,
      events,
      totalEvents: events.length,
      fetchedAt: new Date(),
      rateLimit,
    };
  }

  async getRateLimit(): Promise<{
    limit: number;
    remaining: number;
    resetAt: Date;
  }> {
    return new Promise((resolve) => {
      // reject حذف شد
      const url = `${this.BASE_URL}/rate_limit`;

      const options = {
        headers: {
          "User-Agent": this.USER_AGENT,
          Accept: "application/vnd.github.v3+json",
        },
      };

      https
        .get(url, options, (res) => {
          let data = "";

          res.on("data", (chunk) => {
            data += chunk;
          });

          res.on("end", () => {
            if (res.statusCode === 200) {
              try {
                const result = JSON.parse(data);
                const resources = result.resources.core;
                resolve({
                  limit: resources.limit,
                  remaining: resources.remaining,
                  resetAt: new Date(resources.reset * 1000),
                });
              } catch (error) {
                // در صورت خطا، مقادیر پیش‌فرض برگردان
                resolve({
                  limit: 60,
                  remaining: 60,
                  resetAt: new Date(Date.now() + 3600000),
                });
              }
            } else {
              // در صورت خطا، مقادیر پیش‌فرض
              resolve({
                limit: 60,
                remaining: 60,
                resetAt: new Date(Date.now() + 3600000),
              });
            }
          });
        })
        .on("error", () => {
          // در صورت خطای شبکه، مقادیر پیش‌فرض
          resolve({
            limit: 60,
            remaining: 60,
            resetAt: new Date(Date.now() + 3600000),
          });
        });
    });
  }
}
