import { createContext, useContext, useState, type ReactNode } from "react";
import { useAuth } from "./AuthContext";
import { fetchRepositories as fetchRepoApi } from "../api/repository.api";

export interface Repository {
    githubRepoId: number;
    name: string;
    fullName: string;
    description: string;
    language: string;
    stars: number;
    forks: number;
    openIssuesCount: number;
    owner: string;
    repoUrl: string;
}
interface repoContextType {
    repositories: Repository[];
    loading: boolean;
    fetchRepositories: (language?: string, level?: string) => Promise<void>
}

const RepoContext = createContext<repoContextType | null>(null)

export const RepoProvider = ({ children }: { children: ReactNode }) => {
    const { token } = useAuth();

    const [repositories, setRepositories] = useState<Repository[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchRepositories = async (language?: string, level?: string) => {
        setLoading(true);
        try {
            const repos = await fetchRepoApi(language, level);
            setRepositories(repos || []);
        } catch (error) {
            console.log("Failed to fetch repositories", error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <RepoContext.Provider value={{ repositories, loading, fetchRepositories }}>
            {children}
        </RepoContext.Provider>
    );
}

export const useRepos = () =>{
    const ctx = useContext(RepoContext);
    if (!ctx) {
        throw new Error("UseRepos must be used inside RepoProvider")
    }
    return ctx
}