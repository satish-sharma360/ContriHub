import { useNavigate } from "react-router-dom";
import type { Repository } from "../context/RepoContext";

const RepoCard: React.FC<{ repo: Repository }> = ({ repo }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/repositories/${repo.githubRepoId}`)}
      role="button"
      className="cursor-pointer bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-indigo-600 transition"
    >
      <h3 className="text-lg font-semibold text-indigo-400">{repo.fullName}</h3>

      <p className="text-gray-400 text-sm mt-2">{repo.description}</p>

      <div className="flex gap-4 mt-3 text-sm text-gray-400">
        <span>⭐ {repo.stars}</span>
        <span>🍴 {repo.forks}</span>
        <span>{repo.language}</span>
      </div>
    </div>
  );
};

export default RepoCard;

