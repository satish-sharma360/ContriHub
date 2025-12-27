import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const { token } = useAuth();
  const [stats, setStats] = useState<any | null>(null);

  useEffect(() => {
    if (!token) return;
    (async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/contributions/stats`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const j = await res.json();
        setStats(j);
      } catch (e) {
        // ignore
      }
    })();
  }, [token]);

  return (
    <div className="min-h-screen bg-gray-950 px-6 py-8">
      <div className="max-w-4xl mx-auto bg-gray-900 p-6 rounded-xl border border-gray-800">
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-gray-800 p-4 rounded">
            <div className="text-sm text-gray-400">Total contributions</div>
            <div className="text-xl font-semibold">{stats?.totalContributions ?? '-'}</div>
          </div>
          <div className="bg-gray-800 p-4 rounded">
            <div className="text-sm text-gray-400">Active days</div>
            <div className="text-xl font-semibold">{stats?.activeDays ?? '-'}</div>
          </div>
          <div className="bg-gray-800 p-4 rounded">
            <div className="text-sm text-gray-400">AI remaining</div>
            <div className="text-xl font-semibold">-</div>
          </div>
        </div>

        <div className="flex gap-4">
          <Link to="/repositories" className="bg-indigo-600 px-4 py-2 rounded">Browse Repositories</Link>
          <Link to="/profile" className="bg-gray-700 px-4 py-2 rounded">Profile</Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
