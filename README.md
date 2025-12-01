# GitHub User Activity CLI

A CLI tool to fetch and display GitHub user information and activity in your terminal.

## Installation

```bash
npm install -g github-user-activity-cli
```

Or from source:
```bash
git clone https://github.com/vasei-me/github-activity-cli
cd github-activity-cli
npm install
npm run build
npm link
```

## Basic Commands

### Display User Profile
```bash
github-activity <username>
# Example: github-activity vasei-me
```

### List User Repositories
```bash
github-activity <username> --repos
github-activity <username> -r
```

### Show Recent Activity
```bash
github-activity <username> --activity
github-activity <username> -a
```

### Get User's Gists
```bash
github-activity <username> --gists
github-activity <username> -g
```

### List Followers
```bash
github-activity <username> --followers
github-activity <username> -f
```

### List Following
```bash
github-activity <username> --following
github-activity <username> -F
```

## Output Options

### Format Selection
```bash
github-activity <username> --json          # JSON format
github-activity <username> --csv           # CSV format
github-activity <username> --table         # Table format (default)
github-activity <username> --simple        # Simple text
github-activity <username> --no-color      # Disable colors
```

### Save to File
```bash
github-activity <username> --output file.json
github-activity <username> -o results.csv
```

### Verbose Output
```bash
github-activity <username> --verbose
github-activity <username> -V
```

## Filtering & Sorting

### Limit Results
```bash
github-activity <username> --limit 5
github-activity <username> -l 10
```

### Sort Results
```bash
github-activity <username> --sort stars     # Sort by stars
github-activity <username> --sort forks     # Sort by forks
github-activity <username> --sort updated   # Sort by update date
github-activity <username> --sort name      # Sort by name
```

### Sort Order
```bash
github-activity <username> --order asc      # Ascending
github-activity <username> --order desc     # Descending (default)
```

### Filter by Language
```bash
github-activity <username> --language "JavaScript"
github-activity <username> --language "TypeScript,Python"
```

### Filter by Date
```bash
github-activity <username> --created-after "2023-01-01"
github-activity <username> --updated-after "2024-06-01"
```

### Repository Type Filters
```bash
github-activity <username> --forked        # Include forks
github-activity <username> --archived      # Include archived
github-activity <username> --private       # Include private (requires token)
```

## Authentication

### Set GitHub Token
```bash
# Method 1: Environment variable
export GITHUB_TOKEN=your_token_here

# Method 2: Command line
github-activity <username> --token your_token_here

# Method 3: Save in config
github-activity config --set token=your_token_here
```

### Generate GitHub Token
1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Create token with scopes: `public_repo`, `read:user`, `user:email`

## Configuration Commands

### Manage Configuration
```bash
github-activity config --list              # Show all config
github-activity config --set key=value     # Set config value
github-activity config --reset             # Reset to defaults
github-activity config --remove key        # Remove config key
```

### Cache Management
```bash
github-activity clear-cache                # Clear API cache
github-activity <username> --cache-ttl 30  # Set cache TTL (minutes)
```

## Utility Commands

### Show Version
```bash
github-activity --version
github-activity -v
```

### Show Help
```bash
github-activity --help
github-activity -h
github-activity help <command>            # Help for specific command
```

### Usage Statistics
```bash
github-activity stats                     # Show usage stats
```

## Practical Examples

### Basic Examples
```bash
# Quick profile check
github-activity octocat

# Top 5 repositories by stars
github-activity vasei-me --repos --limit 5 --sort stars

# Recent activity as JSON
github-activity octocat --activity --json --limit 3

# Save followers to CSV
github-activity vasei-me --followers --output followers.csv --csv
```

### Advanced Examples
```bash
# JavaScript repos created in 2024
github-activity user --repos --language JavaScript --created-after "2024-01-01"

# All repos sorted by update date
github-activity user --repos --sort updated --order asc --limit 50

# Full report with authentication
github-activity user --token YOUR_TOKEN --repos --activity --followers --verbose
```

### Pipeline Examples
```bash
# Count total stars
github-activity user --repos --json | jq 'map(.stars) | add'

# Find most used languages
github-activity user --repos --json | jq 'map(.language) | group_by(.) | map({lang: .[0], count: length}) | sort_by(.count) | reverse'

# Check if user has TypeScript repos
github-activity user --repos --language TypeScript --simple | wc -l
```

## Quick Reference Card

### Command Structure
```
github-activity <username> [options]
github-activity <command> [options]
```

### Short Flags Reference
| Flag | Full Option | Description |
|------|-------------|-------------|
| `-h` | `--help` | Show help |
| `-v` | `--version` | Show version |
| `-r` | `--repos` | List repositories |
| `-a` | `--activity` | Show activity |
| `-g` | `--gists` | Show gists |
| `-f` | `--followers` | Show followers |
| `-F` | `--following` | Show following |
| `-l` | `--limit` | Limit results |
| `-j` | `--json` | JSON output |
| `-c` | `--csv` | CSV output |
| `-s` | `--simple` | Simple output |
| `-o` | `--output` | Save to file |
| `-V` | `--verbose` | Verbose mode |

### Common Use Cases
```bash
# Quick user snapshot
github-activity username

# Repository analysis
github-activity username --repos --sort stars --limit 10 --table

# Activity monitoring
github-activity username --activity --limit 20 --json

# Data export
github-activity username --repos --output repos.csv --csv --limit 100
```

## Troubleshooting

### Quick Fixes
```bash
# Rate limit error
export GITHUB_TOKEN=your_token

# Command not found
npm install -g github-user-activity-cli

# Permission issues
chmod +x /usr/local/bin/github-activity

# Clear corrupted cache
github-activity clear-cache
```

### Debug Commands
```bash
# See what's happening
github-activity username --verbose

# Test API connection
github-activity octocat --limit 1 --simple

# Check configuration
github-activity config --list
```

---

Project URL: [https://roadmap.sh/projects/github-trending-cli](https://roadmap.sh/projects/github-user-activity)

