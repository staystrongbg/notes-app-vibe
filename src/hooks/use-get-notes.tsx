import { Note } from "@/generated/prisma";
import { useQuery } from "@tanstack/react-query";

export const useGetNotes = () => {
  const {
    data: notes,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["notes"],
    queryFn: async () => {
      const response = await fetch("/api/notes");
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error("Unauthorized");
        }
        throw new Error("Failed to fetch notes");
      }
      return response.json() as Promise<Note[]>;
    },
  });

  return { notes, isLoading, error };
};
