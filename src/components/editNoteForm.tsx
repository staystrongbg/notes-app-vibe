import { Save, X } from "lucide-react";
import { Button } from "./ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Textarea } from "./ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Note } from "@/generated/prisma";
import { NoteForm, noteSchema } from "@/lib/schemas";
import { useEffect } from "react";

export const EditNoteForm = ({
  noteId,
  updateNote,
}: {
  noteId: string;
  updateNote: (isEditing: boolean) => void;
}) => {
  const queryClient = useQueryClient();

  const form = useForm<NoteForm>({
    resolver: zodResolver(noteSchema),
    defaultValues: {
      title: "",
      body: "",
    },
  });

  const { data: note } = useQuery({
    queryKey: ["note", noteId],
    queryFn: async () => {
      const response = await fetch(`/api/notes/${noteId}`);
      if (!response.ok) throw new Error("Failed to fetch note");
      return response.json() as Promise<Note>;
    },
  });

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
      updateNote(false);
    },
  });

  const handleSave = async (data: NoteForm) => {
    await updateNoteMutation.mutateAsync(data);
  };

  const handleCancel = () => {
    updateNote(false);
    form.reset();
  };

  useEffect(() => {
    if (note) {
      form.reset({
        title: note.title,
        body: note.body,
      });
    }
  }, [note]);

  return (
    <div className="p-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSave)} className="space-y-6">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input placeholder="Enter note title..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="body"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Note Content</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Write your note here..."
                    className="min-h-[400px] font-mono"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex gap-4">
            <Button type="submit" disabled={updateNoteMutation.isPending}>
              <Save className="h-4 w-4 mr-2" />
              {updateNoteMutation.isPending ? "Saving..." : "Save"}
            </Button>
            <Button type="button" variant="outline" onClick={handleCancel}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};
