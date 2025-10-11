import { useQuery } from "@tanstack/react-query";
import { Note } from "@/generated/prisma";

export const useGetNote = (noteId: string) => {
  const { data: note, isLoading } = useQuery({
    queryKey: ["note", noteId],
    queryFn: async () => {
      const response = await fetch(`/api/notes/${noteId}`);
      if (!response.ok) throw new Error("Failed to fetch note");
      return response.json() as Promise<Note>;
    },
  });

  return { note, isLoading };
};
