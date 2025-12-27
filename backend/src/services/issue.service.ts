import axios from "axios";
import { IRepository } from "../model/Repository.model";
import { IssueModel } from "../model/Issue.model";

export class IssueService {
  public static async fetchAndStoreIssues(repo: IRepository) {
    const url = `https://api.github.com/repos/${repo.fullName}/issues`;

    const response = await axios.get(url);
    const issues = response.data;

    for (const issue of issues) {
      if (issue.pull_request) {
        continue;
      }
      await IssueModel.updateOne(
        { githubIssueId: issue.id },
        {
          githubIssueId: issue.id,
          title: issue.title,
          body: issue.body,
          state: issue.state,
          labels: issue.labels.map((l: any) => l.name),
          repoId: repo._id,
          issueUrl: issue.html_url,
        },
        {upsert:true}
      );
    }
    return issues
  }
}

export default IssueService;
