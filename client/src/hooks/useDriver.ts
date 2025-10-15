import { useQuery } from "@tanstack/react-query";
import type { Driver } from "@shared/schema";

export function useDriver(id: string) {
  return useQuery<Driver>({
    queryKey: ["/api/driver", id],
    queryFn: async () => {
      const response = await fetch(`/api/driver/${id}`);
      if (!response.ok) throw new Error("Failed to fetch driver");
      return response.json();
    },
    enabled: !!id,
  });
}
