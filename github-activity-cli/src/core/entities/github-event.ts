export interface GitHubEvent {
  id: string;
  type: string;
  actor: {
    login: string;
    avatar_url?: string;
    url?: string;
  };
  repo: {
    id: number;
    name: string;
    url: string;
  };
  payload: any;
  public: boolean;
  created_at: string;
  org?: {
    login: string;
    id: number;
    url: string;
    avatar_url: string;
  };
}

export interface FormattedActivity {
  description: string;
  repository: string;
  type: string;
  timestamp: string;
  url?: string;
}
