import { useParams } from "react-router-dom";
import { useRepos } from "../context/RepoContext";
import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";
import axios from "axios";
import CodeEditor from "../components/CodeEditor";

const API = import.meta.env.VITE_API_BASE_URL;

const RepositoryDetail = () => {
    const { id } = useParams();
    const { repositories } = useRepos();
    const { token } = useAuth();
    // editor is shown by default in split layout (no Open Code Editor button)
    const [editorOpen, setEditorOpen] = useState(true);
    const [code, setCode] = useState("// Start coding...");
    const [saving, setSaving] = useState(false);
    const [aiLoading, setAiLoading] = useState(false);
    const [aiResponse, setAiResponse] = useState<string | null>(null);
    const [aiRemaining, setAiRemaining] = useState<number | null>(null);
    const [issues, setIssues] = useState<any[]>([]);

    const repo = repositories.find((r) => r.githubRepoId?.toString() === id);

    // fetch top open issues for the repo (public GitHub API)
    const fetchIssues = async () => {
        if (!repo) return;
        try {
            const [owner, repoName] = repo.fullName.split("/");
            const res = await axios.get(`https://api.github.com/repos/${owner}/${repoName}/issues`, {
                params: { state: 'open', per_page: 8 },
            });
            setIssues(res.data || []);
        } catch (err) {
            console.warn('Failed to fetch issues', err);
            setIssues([]);
        }
    };

    // load issues when repo is available
    useEffect(() => {
        if (repo) fetchIssues();
    }, [repo]);

    if (!repo) {
        return (
            <div className="min-h-screen bg-gray-950 flex items-center justify-center">
                <p className="text-gray-400">Repository not found</p>
            </div>
        );
    }

    // editor opens by default; no separate openEditor handler necessary

    // when editor opens, fetch remaining AI uses
    useEffect(() => {
        if (!editorOpen || !token) return;
        let cancelled = false;
        (async () => {
            try {
                const res = await axios.get(`${API}/api/users/me`, { headers: { Authorization: `Bearer ${token}` } });
                if (!cancelled) setAiRemaining(3 - (res.data.aiUsageCount || 0));
            } catch (err) {
                // ignore
            }
        })();
        return () => { cancelled = true; };
    }, [editorOpen, token]);

    const handlePush = async () => {
        if (!token) return alert("You must be logged in to push");
        setSaving(true);
        try {
            // 1) Push code to GitHub (create/update a file in the repo)
            const payload = {
                fullName: repo.fullName,
                path: `contrihub_contribs/${Date.now()}.txt`,
                message: `Add contribution via ContriHub`,
                content: code,
                branch: "main",
            };

            const ghRes = await axios.post(`${API}/api/github/contents`, payload, {
                headers: { Authorization: `Bearer ${token}` },
            });

            // 2) Record contribution in our DB, include PR info when present
            const pr = ghRes.data?.pull_request;
            const prUrl = pr?.html_url || null;
            const prState = pr?.state || null;

            await axios.post(
                `${API}/api/contributions`,
                {
                    repoName: repo.fullName,
                    language: repo.language,
                    prUrl,
                    prState,
                },
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );

            alert("Pushed to GitHub and recorded contribution.");
        } catch (err) {
            console.error(err);
            alert("Failed to save contribution");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 px-6 py-8">
            <div className="max-w-full mx-auto bg-transparent grid grid-cols-3 gap-6">
                {/* Left column: repo info + issues */}
                <div className="col-span-1 bg-gray-900 p-6 rounded-xl border border-gray-800 h-[75vh] overflow-auto">
                    <div className="flex items-start gap-4">
                        <div>
                            <h2 className="text-lg font-bold text-indigo-400">{repo.fullName}</h2>
                            <p className="text-sm text-gray-400">{repo.description}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-4 text-sm text-gray-300">
                        <div>⭐ {repo.stars}</div>
                        <div>🍴 {repo.forks}</div>
                        <div>🐞 {repo.openIssuesCount}</div>
                        <div>💻 {repo.language}</div>
                    </div>

                    <div className="mt-6">
                        <a href={repo.repoUrl} target="_blank" className="inline-block bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg font-medium">Open on GitHub</a>
                    </div>

                    <div className="mt-6">
                        <h3 className="text-sm font-semibold text-gray-200 mb-2">Top Open Issues</h3>
                        {issues.length === 0 && <div className="text-gray-500 text-sm">No open issues or failed to fetch.</div>}
                        <ul className="space-y-3">
                            {issues.map((iss) => (
                                <li key={iss.id} className="p-3 bg-gray-800 rounded">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="font-semibold text-gray-100 text-sm">{iss.title}</div>
                                            <div className="text-xs text-gray-400 mt-1">#{iss.number} • {iss.user?.login}</div>
                                            <div className="text-xs text-gray-300 mt-2 line-clamp-3">{iss.body ? iss.body.substring(0, 200) : ''}</div>
                                        </div>
                                        <div className="ml-3 shrink-0">
                                            <button onClick={async () => {
                                                // Ask AI to explain this issue in detail
                                                if (!token) return alert('Login required for AI');
                                                if (aiRemaining !== null && aiRemaining <= 0) return alert('AI usage limit reached');
                                                setAiLoading(true);
                                                try {
                                                    const res = await axios.post(`${API}/api/ai/explain`, { code: iss.body || '', context: `${repo.fullName} issue #${iss.number}: ${iss.title}` }, { headers: { Authorization: `Bearer ${token}` } });
                                                    setAiResponse(res.data.explanation || 'No explanation');
                                                    setAiRemaining(res.data.remaining ?? null);
                                                } catch (err: any) {
                                                    console.error(err);
                                                    alert(err?.response?.data?.message || 'AI request failed');
                                                } finally {
                                                    setAiLoading(false);
                                                }
                                            }} className="bg-indigo-600 px-3 py-1 rounded text-xs">Analyze</button>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Right column: editor + AI */}
                <div className="col-span-2 bg-gray-900 p-6 rounded-xl border border-gray-800 h-[75vh] overflow-auto">
                    <div className="flex gap-4">
                        <div className="flex-1">
                            <CodeEditor value={code} language={repo.language?.toLowerCase() ?? 'javascript'} onChange={setCode} />
                            <div className="flex gap-3 mt-3">
                                <button onClick={handlePush} disabled={saving} className="bg-indigo-600 px-4 py-2 rounded">{saving ? 'Saving...' : 'Push to GitHub'}</button>
                            </div>
                        </div>

                        <div className="w-1/3 bg-gray-800 p-4 rounded">
                            <div className="flex items-center justify-between mb-3">
                                <div className="font-semibold text-sm">AI Assistant</div>
                                <div className="text-xs text-gray-400">Remaining: {aiRemaining ?? '-'}</div>
                            </div>

                            <div className="mb-3 text-sm text-gray-300">Ask AI to explain problems in this file or selected issue. AI will not produce code patches.</div>

                            <button
                                onClick={async () => {
                                    if (!token) return alert('Login required for AI');
                                    if (aiRemaining !== null && aiRemaining <= 0) return alert('AI usage limit reached');
                                    setAiLoading(true);
                                    try {
                                        const res = await axios.post(`${API}/api/ai/explain`, { code, context: repo.description || repo.fullName }, { headers: { Authorization: `Bearer ${token}` } });
                                        setAiResponse(res.data.explanation || 'No explanation');
                                        setAiRemaining(res.data.remaining ?? null);
                                    } catch (err: any) {
                                        console.error(err);
                                        alert(err?.response?.data?.message || 'AI request failed');
                                    } finally {
                                        setAiLoading(false);
                                    }
                                }}
                                disabled={aiLoading}
                                className="w-full bg-indigo-600 px-3 py-2 rounded mb-3"
                            >
                                {aiLoading ? 'Thinking...' : 'Ask AI'}
                            </button>

                            <div className="h-60 overflow-auto text-sm text-gray-200 bg-gray-900 p-3 rounded">
                                {aiResponse ? <div dangerouslySetInnerHTML={{ __html: aiResponse.replace(/\n/g, '<br/>') }} /> : <div className="text-gray-400">No explanation yet.</div>}
                            </div>
                        </div>
                    </div>
                    <div className="mt-3 text-sm text-gray-400">
                        <div>Macro: Record edits with the editor controls, then Play to replay keystrokes.</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RepositoryDetail;
