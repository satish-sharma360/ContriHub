import axios from "axios";

const API = import.meta.env.VITE_API_BASE_URL;

export const fetchRepositories = async (language?: string, level?: string) => {
	const params: Record<string, string> = {};
	if (language) params.language = language;
	if (level) params.level = level;

	const res = await axios.get(`${API}/api/repositories`, { params });

	// Normalize backend responses: some routes return { repositories }, { data }, or an array
	let items = [] as any[];
	if (Array.isArray(res.data)) items = res.data;
	else if (res.data.repositories) items = res.data.repositories;
	else if (res.data.data) items = res.data.data;

	// Normalize fields so frontend always sees the same keys
	const normalized = items.map((it: any) => {
		return {
			githubRepoId: it.githubRepoId ?? it.id,
			name: it.name ?? it.full_name?.split('/')?.pop(),
			fullName: it.fullName ?? it.full_name ?? `${it.owner}/${it.name}`,
			description: it.description ?? it.body ?? "",
			language: it.language ?? it.language,
			stars: it.stars ?? it.stargazers_count ?? 0,
			forks: it.forks ?? it.forks_count ?? 0,
			openIssuesCount: it.openIssuesCount ?? it.open_issues_count ?? 0,
			owner: it.owner?.login ?? it.owner ?? it.fullName?.split('/')[0],
			repoUrl: it.repoUrl ?? it.html_url ?? `https://github.com/${it.fullName ?? it.full_name}`,
		} as any;
	});

	return normalized;
};