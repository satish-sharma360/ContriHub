import axios from "axios";
import { RepositoryModel } from "../model/Repository.model";

interface RepoFilter {
  language: string;
  level: "beginner" | "intermediate" | "advanced";
}

export class RepositoryService {
  // 🔹 convert level → mongo stars query
  private static buildStarsQuery(level: RepoFilter["level"]) {
    switch (level) {
      case "beginner":
        return { stars: { $lt: 500 } };
      case "intermediate":
        return { stars: { $gte: 500, $lte: 5000 } };
      case "advanced":
        return { stars: { $gt: 5000 } };
      default:
        return {};
    }
  }

  // 🔹 fetch repositories from DB (CACHE)
  public static async getFromCache(filter: RepoFilter) {
    return RepositoryModel.find({
      language: filter.language,
      ...this.buildStarsQuery(filter.level),
    })
      .sort({ stars: -1 })
      .limit(30);
  }

  // 🔹 fetch repositories from GitHub API
  public static async fetchFromGitHub(filter: RepoFilter) {
    const starsQuery = (() => {
      if (filter.level === "beginner") return "stars:<500";
      if (filter.level === "intermediate") return "stars:500..5000";
      return "stars:>5000";
    })();

    const url = `https://api.github.com/search/repositories?q=language:${filter.language}+${starsQuery}&sort=stars&order=desc`;

    const response = await axios.get(url);
    return response.data.items;
  }

  // 🔹 store/update GitHub repos in DB
  public static async saveToDatabase(githubRepos: any[]): Promise<void> {
    for (const repo of githubRepos) {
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
        { upsert: true }
      );
    }
  }

  // 🔹 MAIN ENTRY (used by controller)
  public static async getRepositories(filter: RepoFilter) {
    // 1️⃣ Try cache first
    const cachedRepos = await this.getFromCache(filter);
    if (cachedRepos.length > 0) {
      return { source: "cache", data: cachedRepos };
    }

    // 2️⃣ Fetch from GitHub
    const githubRepos = await this.fetchFromGitHub(filter);

    // 3️⃣ Save to DB (async safe)
    await this.saveToDatabase(githubRepos);

    return { source: "github", data: githubRepos };
  }

  public static async getRandomFromCache(limit = 30) {
    return RepositoryModel.aggregate([{ $sample: { size: limit } }]);
  }
}

export default RepositoryService;
