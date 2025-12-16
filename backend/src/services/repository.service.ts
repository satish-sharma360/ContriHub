import axios from "axios";
import { RepositoryModel } from "../model/Repository.model";

export class repositoryService {
  public static async fetchAndStore(language: string, level: string) {
    let starsQuery = "";
    if (level === "beginner") {
      starsQuery = "stars:<500";
    }
    if (level === "intermediate") {
      starsQuery = "stars:500..5000";
    }
    if (level === "advanced") {
      starsQuery = "stars:>5000";
    }

    const url = `https://api.github.com/search/repositories?q=language:${language}+${starsQuery}`;

    const response = await axios.get(url);
    const repos = response.data.items;

    for (const repo of repos) {
      await RepositoryModel.updateOne(
        { githubRepoId: repo.id },
        {
          githubRepoId: repo.id,
          name: repo.name,
          fullName: repo.full_name,
          description: repo.description,
          language: repo.language,
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          openIssuesCount: repo.open_issues_count,
          repoUrl: repo.html_url,
          owner: repo.owner.login,
        },
        {upsert:true}
      );
    }

    return repos
  }
}

// Production Thinking

// Avoid repeated GitHub API calls

// Cache data

// DB becomes your source of truth