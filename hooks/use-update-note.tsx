import { useMutation, useQueryClient } from "@tanstack/react-query";
import { NoteForm } from "@/lib/schemas";

export const useUpdateNote = ({ noteId }: { noteId: string }) => {
  const queryClient = useQueryClient();

  const updateNoteMutation = useMutation({
    mutationFn: async (data: NoteForm) => {
      const response = await fetch(`/api/notes/${noteId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to update note");
      return response.json();
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["note", noteId] });
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });

  return updateNoteMutation;
};
