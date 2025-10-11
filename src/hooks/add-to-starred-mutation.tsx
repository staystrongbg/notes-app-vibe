import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useAddNoteToStarredMutation = () => {
  const queryClient = useQueryClient();

  const starredMutation = useMutation({
    mutationFn: async ({ noteId }: { noteId: string }) => {
      const response = await fetch(`/api/notes/starred`, {
        method: "POST",
        body: JSON.stringify({ noteId }),
      });
      if (!response.ok) throw new Error("Failed to add note to starred");
      return response.json();
    },
    onSuccess: ({ noteId }: { noteId: string }) => {
      console.log("Note added to starred");
      queryClient.invalidateQueries({ queryKey: ["note", noteId] });
    },
    onError: (error: Error) => {
      console.error("Failed to add note to starred:", error);
    },
  });

  return starredMutation;
};
