import { useQuery } from "@tanstack/react-query"
import api from "@/library/axios"

export const useUser = () => {
  return useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      const token = localStorage.getItem("access")
      if (!token) throw new Error("No token found")
      const { data } = await api.get("/api/users/me/", {
        headers: { Authorization: `JWT ${token}` },
      })
      return data
    },
    retry: 1,
    staleTime: 1000 * 60 * 5,
  })
}
