import { ActivityOptions } from "../../core/entities/activity-result";

export interface CliArguments {
  username: string;
  options: ActivityOptions;
}

export class CliHandler {
  parseArguments(args: string[]): CliArguments {
    // Remove node and script path
    const processedArgs = args.slice(2);

    if (
      processedArgs.length === 0 ||
      processedArgs.includes("--help") ||
      processedArgs.includes("-h")
    ) {
      this.showHelp();
      process.exit(0);
    }

    let username = "";
    const options: ActivityOptions = {};

    for (let i = 0; i < processedArgs.length; i++) {
      const arg = processedArgs[i];

      if (arg.startsWith("--")) {
        // Handle options
        switch (arg) {
          case "--limit":
            if (i + 1 < processedArgs.length) {
              const limit = parseInt(processedArgs[i + 1]);
              if (!isNaN(limit) && limit > 0) {
                options.limit = limit;
                i++; // Skip next argument since we processed it
              } else {
                throw new Error("Limit must be a positive number");
              }
            } else {
              throw new Error("Limit value is missing");
            }
            break;

          case "--verbose":
            options.verbose = true;
            break;

          default:
            throw new Error(`Unknown option: ${arg}`);
        }
      } else if (!username) {
        // First non-option argument is username
        username = arg;
      } else {
        throw new Error(`Unexpected argument: ${arg}`);
      }
    }

    if (!username) {
      throw new Error("GitHub username is required");
    }

    return { username, options };
  }

  private showHelp(): void {
    // Help will be displayed by the presenter
    process.exit(0);
  }
}
