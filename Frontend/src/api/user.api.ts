import axios from "axios";

const API = import.meta.env.VITE_API_BASE_URL;

export const fetchProfile = async (token?: string) => {
	const res = await axios.get(`${API}/api/users/me`, {
		headers: token ? { Authorization: `Bearer ${token}` } : {},
	});
	return res.data;
};
