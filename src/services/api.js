import axios from "axios";

const BASE_URL = "https://jsonplaceholder.typicode.com"; // 🔁 Replace with your API base URL

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
    // Authorization: `Bearer ${token}`, // add auth if needed
  },
});

export const itemsApi = {
  getList: () => api.get("/posts"),
  getDetail: (id) => api.get(`/posts/${id}`),
};
