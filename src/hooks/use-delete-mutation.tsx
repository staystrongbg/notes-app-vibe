import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";

export const useDeleteMutation = (noteId: string) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const deleteNoteMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch(`/api/notes/${noteId}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete note");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["note", noteId] });
      router.push("/notes");
    },
    onError: (error) => {
      console.error("Failed to delete note:", error);
    },
  });

  return deleteNoteMutation;
};
