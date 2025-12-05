/* eslint-disable @typescript-eslint/no-explicit-any */
export function handleApiError(error: unknown): string {
  if (typeof error === "object" && error && "response" in error) {
    const axiosErr = error as any;
    const status = axiosErr.response?.status;
    const data = axiosErr.response?.data;

    if (status === 400) return data?.detail || "Invalid data. Please check your input.";
    if (status === 401) return "Invalid email or password.";
    if (status === 403) return "Access denied. Please log in again.";
    if (status === 404) return "The requested resource was not found.";
    if (status >= 500) return "Server error. Please try again later.";
  }
  return "Something went wrong. Please try again.";
}
