import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useUnStarNoteMutation = () => {
  const queryClient = useQueryClient();

  const unStarNoteMutation = useMutation({
    mutationFn: async ({ noteId }: { noteId: string }) => {
      const response = await fetch(`/api/notes/unstarred`, {
        method: "POST",
        body: JSON.stringify({ noteId }),
      });
      if (!response.ok) throw new Error("Failed to remove note from starred");
      return response.json();
    },
    onSuccess: ({ noteId }: { noteId: string }) => {
      console.log("Note removed from starred");
      queryClient.invalidateQueries({ queryKey: ["note", noteId] });
    },
    onError: (error: Error) => {
      console.error("Failed to remove note from starred:", error);
    },
  });

  return unStarNoteMutation;
};
