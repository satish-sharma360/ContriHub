import axios from "axios";
import { UserModel } from "../model/User.model";

class GitHubService {
  public static async createOrUpdateFile(userId: string, fullName: string, path: string, message: string, content: string, branch = "main") {
    // fullName expected as owner/repo
    const user = await UserModel.findById(userId);
    if (!user || !user.githubAccessToken) {
      const e: any = new Error("No GitHub token for user");
      e.status = 401;
      throw e;
    }

    const token = user.githubAccessToken;
    const [owner, repo] = fullName.split("/");
    if (!owner || !repo) throw new Error("Invalid repository fullName");

    const apiBase = `https://api.github.com/repos/${owner}/${repo}/contents/${encodeURIComponent(path)}`;

    // 1) Check if file exists to get sha
    try {
      // try to read file on upstream
      const getRes = await axios.get(apiBase, {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
        params: { ref: branch },
      });

      const sha = getRes.data.sha;

      // update existing file
      const putRes = await axios.put(apiBase, {
        message,
        content: Buffer.from(content).toString("base64"),
        sha,
        branch,
      }, {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
      });

      return putRes.data;
    } catch (err: any) {
      // normalize axios errors
      if (err?.response) {
        const { status, data } = err.response;
        // if 404 -> attempt create on upstream
        if (status === 404) {
          try {
            const putRes = await axios.put(apiBase, {
              message,
              content: Buffer.from(content).toString("base64"),
              branch,
            }, {
              headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
            });

            return putRes.data;
          } catch (createErr: any) {
            // if create fails due to permissions, fall through to fork flow
            if (!(createErr.response && (createErr.response.status === 403 || createErr.response.status === 404))) {
              const e: any = new Error(createErr.response?.data?.message || createErr.message || 'GitHub create failed');
              e.status = createErr.response?.status || 500;
              e.data = createErr.response?.data;
              throw e;
            }
          }
        }

        // handle permission issues by attempting fork -> push -> PR
        if (status === 403 || status === 404) {
          try {
            const forkRes = await axios.post(`https://api.github.com/repos/${owner}/${repo}/forks`, {}, {
              headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
            });

            const forkOwner = forkRes.data.owner.login;
            await new Promise((r) => setTimeout(r, 2000));

            const forkApiBase = `https://api.github.com/repos/${forkOwner}/${repo}/contents/${encodeURIComponent(path)}`;

            try {
              const getFork = await axios.get(forkApiBase, {
                headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
                params: { ref: branch },
              });

              const sha = getFork.data.sha;
              const putFork = await axios.put(forkApiBase, {
                message,
                content: Buffer.from(content).toString("base64"),
                sha,
                branch,
              }, {
                headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
              });

              const prRes = await axios.post(`https://api.github.com/repos/${owner}/${repo}/pulls`, {
                title: message,
                head: `${forkOwner}:${branch}`,
                base: branch,
                body: `Contribution created via ContriHub by ${user.username || forkOwner}`,
              }, {
                headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
              });

              return { fork: putFork.data, pull_request: prRes.data };
            } catch (forkErr: any) {
              if (forkErr.response && forkErr.response.status === 404) {
                const putFork = await axios.put(forkApiBase, {
                  message,
                  content: Buffer.from(content).toString("base64"),
                  branch,
                }, {
                  headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
                });

                const prRes = await axios.post(`https://api.github.com/repos/${owner}/${repo}/pulls`, {
                  title: message,
                  head: `${forkOwner}:${branch}`,
                  base: branch,
                  body: `Contribution created via ContriHub by ${user.username || forkOwner}`,
                }, {
                  headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
                });

                return { fork: putFork.data, pull_request: prRes.data };
              }

              const e: any = new Error(forkErr.response?.data?.message || forkErr.message || 'Fork error');
              e.status = forkErr.response?.status || 500;
              e.data = forkErr.response?.data;
              throw e;
            }
          } catch (forkCreateErr: any) {
            const e: any = new Error(forkCreateErr.response?.data?.message || forkCreateErr.message || 'Fork create failed');
            e.status = forkCreateErr.response?.status || 500;
            e.data = forkCreateErr.response?.data;
            throw e;
          }
        }

        const e: any = new Error(data?.message || 'GitHub request failed');
        e.status = status;
        e.data = data;
        throw e;
      }

      // non-axios error
      const e: any = new Error(err?.message || 'Unknown gitHub error');
      e.data = err;
      throw e;
    }
  }

  public static async getPullStatus(userId: string, owner: string, repo: string, number: number) {
    const user = await UserModel.findById(userId);
    if (!user || !user.githubAccessToken) {
      const e: any = new Error("No GitHub token for user");
      e.status = 401;
      throw e;
    }
    const token = user.githubAccessToken;
    try {
      const res = await axios.get(`https://api.github.com/repos/${owner}/${repo}/pulls/${number}`, {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
      });
      return { state: res.data.state, merged: res.data.merged, url: res.data.html_url };
    } catch (err: any) {
      if (err?.response) {
        const e: any = new Error(err.response?.data?.message || 'GitHub pull fetch failed');
        e.status = err.response?.status;
        e.data = err.response?.data;
        throw e;
      }
      throw err;
    }
  }
}

export default GitHubService;
