import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "https://dashboard.starms.ai",
  withCredentials: true,
});

const getTokens = () => {
  try {
    const access = localStorage.getItem("access");
    const refresh = localStorage.getItem("refresh");
    return { access, refresh };
  } catch {
    return { access: null, refresh: null };
  }
};

api.interceptors.request.use((config) => {
  const { access } = getTokens();
  if (access) {
    config.headers.Authorization = `JWT ${access}`;
  }
  return config;
});

let isRefreshing = false;
let refreshSubscribers: ((token: string) => void)[] = [];

function onRefreshed(token: string) {
  refreshSubscribers.forEach((callback) => callback(token));
  refreshSubscribers = [];
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url.includes("/auth/auth/refresh/")
    ) {
      originalRequest._retry = true;
      const { refresh } = getTokens();

      if (!refresh) {
        console.warn("No refresh token — redirecting to login");
        window.location.href = "/login";
        return Promise.reject(error);
      }

      if (isRefreshing) {
        return new Promise((resolve) => {
          refreshSubscribers.push((token: string) => {
            originalRequest.headers.Authorization = `JWT ${token}`;
            resolve(api(originalRequest));
          });
        });
      }

      isRefreshing = true;

      try {
        const { data } = await axios.post(
          "https://dashboard.starms.ai/api/auth/auth/refresh/",
          { refresh },
          { withCredentials: true }
        );

        localStorage.setItem("access", data.access);
        localStorage.setItem("refresh", data.refresh);
        api.defaults.headers.common.Authorization = `JWT ${data.access}`;

        isRefreshing = false;
        onRefreshed(data.access);

        originalRequest.headers.Authorization = `JWT ${data.access}`;
        return api(originalRequest);
      } catch (err) {
        console.error("Token refresh failed:", err);
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        window.location.href = "/login";
        return Promise.reject(err);
      }
    }
    return Promise.reject(error);
  }
);

export default api;
