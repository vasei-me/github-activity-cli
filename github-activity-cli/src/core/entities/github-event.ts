export interface GitHubActor {
  id: number;
  login: string;
  display_login?: string;
  gravatar_id: string;
  url: string;
  avatar_url: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  url: string;
}

export interface GitHubEventPayload {
  action?: string;
  ref?: string;
  ref_type?: string;
  master_branch?: string;
  description?: string;
  pusher_type?: string;
  push_id?: number;
  size?: number;
  distinct_size?: number;
  head?: string;
  before?: string;
  commits?: Array<{
    sha: string;
    author: { email: string; name: string };
    message: string;
    distinct: boolean;
    url: string;
  }>;
}

export interface GitHubEvent {
  id: string;
  type: string;
  actor: GitHubActor;
  repo: GitHubRepo;
  payload: GitHubEventPayload;
  public: boolean;
  created_at: string;
  org?: {
    id: number;
    login: string;
    gravatar_id: string;
    url: string;
    avatar_url: string;
  };
}

export enum EventType {
  PUSH_EVENT = 'PushEvent',
  CREATE_EVENT = 'CreateEvent',
  DELETE_EVENT = 'DeleteEvent',
  ISSUES_EVENT = 'IssuesEvent',
  ISSUE_COMMENT_EVENT = 'IssueCommentEvent',
  WATCH_EVENT = 'WatchEvent',
  FORK_EVENT = 'ForkEvent',
  PULL_REQUEST_EVENT = 'PullRequestEvent',
  PULL_REQUEST_REVIEW_EVENT = 'PullRequestReviewEvent',
  RELEASE_EVENT = 'ReleaseEvent',
  MEMBER_EVENT = 'MemberEvent',
  PUBLIC_EVENT = 'PublicEvent',
  COMMIT_COMMENT_EVENT = 'CommitCommentEvent',
  GOLLUM_EVENT = 'GollumEvent',
}
