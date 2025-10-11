import { useMutation } from "@tanstack/react-query";
import { NoteForm } from "@/lib/schemas";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

export const useCreateNoteMutation = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: async (data: NoteForm) => {
      const response = await fetch("/api/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to create note");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      router.push("/notes");
    },
  });

  return { mutate, isPending, isError, error };
};
