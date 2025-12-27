import axios from "axios";

const API = import.meta.env.VITE_API_BASE_URL;

export const exchangeGithubCode = async (code: string) => {
	const res = await axios.post(`${API}/api/auth/github`, { code });
	return res.data.token;
};