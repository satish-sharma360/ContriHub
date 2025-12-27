import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { fetchProfile } from "../api/user.api";

const Profile = () => {
    const { token, logout } = useAuth();
    const [profile, setProfile] = useState<any | null>(null);
    const [contributions, setContributions] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const load = async () => {
            if (!token) return;
            setLoading(true);
            try {
                // fetch basic user info
                const userRes = await fetchProfile(token).catch(() => null);
                // fetch contribution stats
                const statsRes = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/contributions/stats`, {
                    headers: { Authorization: `Bearer ${token}` },
                }).then((r) => r.json()).catch(() => null);

                const listRes = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/contributions/my`, {
                    headers: { Authorization: `Bearer ${token}` },
                }).then((r) => r.json()).catch(() => []);

                setProfile(userRes);
                if (statsRes) setProfile((p: any) => ({ ...(p || {}), stats: statsRes }));
                setContributions(listRes || []);
            } catch (err) {
                console.warn("Could not fetch profile", err);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [token]);

    // refresh PR statuses for contributions
    const refreshPRs = async () => {
        if (!token) return;
        const updated = await Promise.all(contributions.map(async (c) => {
            if (!c.prUrl) return c;
            try {
                // parse fullName and number from prUrl (https://github.com/owner/repo/pull/123)
                const m = /github\.com\/(.+?)\/(.+?)\/pull\/(\d+)/.exec(c.prUrl);
                if (!m) return c;
                const fullName = `${m[1]}/${m[2]}`;
                const number = m[3];
                const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/github/pull-status?fullName=${encodeURIComponent(fullName)}&number=${number}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                if (!res.ok) return c;
                const j = await res.json();
                return { ...c, prState: j.state, prMerged: j.merged };
            } catch (e) {
                return c;
            }
        }));
        setContributions(updated);
    };

    useEffect(() => {
        if (contributions.length === 0) return;
        const iv = setInterval(refreshPRs, 60_000); // poll every minute
        // refresh immediately once
        refreshPRs();
        return () => clearInterval(iv);
    }, [contributions]);

    return (
        <div className="min-h-screen bg-gray-950 px-6 py-8">
            <div className="max-w-2xl mx-auto bg-gray-900 p-6 rounded-xl border border-gray-800">
                <h1 className="text-2xl font-bold mb-4">Profile</h1>

                {loading && <p className="text-gray-400">Loading...</p>}

                {!loading && profile && (
                    <div>
                        <div className="flex items-center gap-4">
                            {profile.avatarUrl && <img src={profile.avatarUrl} alt="avatar" className="w-16 h-16 rounded-full" />}
                            <div>
                                <div className="font-semibold">{profile.username || 'Anonymous'}</div>
                                <div className="text-sm text-gray-400">{profile.email}</div>
                            </div>
                            <div className="ml-auto text-sm text-gray-300">
                                <div>Total contributions: {profile?.stats?.totalContributions ?? '-'}</div>
                                <div>Active days: {profile?.stats?.activeDays ?? '-'}</div>
                            </div>
                        </div>

                        <div className="mt-6">
                            <h2 className="text-lg font-semibold mb-3">Recent Contributions</h2>
                            {contributions.length === 0 && <div className="text-gray-400">No contributions recorded yet.</div>}
                            <ul className="space-y-2">
                                {contributions.map((c) => (
                                    <li key={c._id} className="bg-gray-800 p-3 rounded flex items-center justify-between">
                                        <div>
                                            <div className="font-medium">{c.repoName}</div>
                                            <div className="text-xs text-gray-400">{new Date(c.date).toLocaleString()} • {c.language}</div>
                                        </div>
                                        <div className="text-sm text-gray-300">
                                            {c.prUrl ? (
                                                <a href={c.prUrl} target="_blank" className="text-indigo-300 hover:underline">PR • {c.prState || 'open'}</a>
                                            ) : (
                                                <span className="text-gray-400">Direct</span>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}

                {!loading && !profile && (
                    <div className="text-gray-400">Profile not available from backend.</div>
                )}

                <div className="mt-6">
                    <button onClick={logout} className="bg-red-600 px-4 py-2 rounded">Logout</button>
                </div>
            </div>
        </div>
    );
};

export default Profile;
