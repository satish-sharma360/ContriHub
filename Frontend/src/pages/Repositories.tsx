import { useEffect } from "react";
import { useRepos } from "../context/RepoContext";
import FilterBar from "../components/FilterBar";
import { useNavigate } from "react-router-dom";

const Repositories = () => {
  const { repositories, loading, fetchRepositories } = useRepos();

  const navigate = useNavigate();

  useEffect(() => {
    fetchRepositories();
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 px-6 py-8">
      <h1 className="text-2xl font-bold mb-6">Explore Repositories</h1>

      <FilterBar onApply={fetchRepositories} />

      {loading && <p className="text-gray-400 mt-6">Loading repositories...</p>}

      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full table-auto border-collapse">
          <thead>
            <tr className="text-left text-sm text-gray-400 border-b border-gray-800">
              <th className="py-3 px-4">Project</th>
              <th className="py-3 px-4">Issues</th>
              <th className="py-3 px-4">Language</th>
              <th className="py-3 px-4">Stars</th>
              <th className="py-3 px-4">Owner</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {repositories.map((repo) => (
              <tr key={repo.githubRepoId} className="hover:bg-gray-900 cursor-pointer" onClick={() => navigate(`/repositories/${repo.githubRepoId}`)}>
                <td className="py-3 px-4">
                  <div className="font-semibold text-indigo-300">{repo.fullName}</div>
                  <div className="text-xs text-gray-400">{repo.description}</div>
                </td>
                <td className="py-3 px-4 text-sm text-gray-300">{repo.openIssuesCount ?? '-'}</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-1 rounded text-xs bg-gray-800 text-gray-200">{repo.language}</span>
                </td>
                <td className="py-3 px-4 text-sm text-gray-300">{repo.stars}</td>
                <td className="py-3 px-4 text-sm text-gray-300">{repo.owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Repositories;
