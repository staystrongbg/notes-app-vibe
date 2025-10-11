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
import { Textarea } from "./ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { NoteForm, noteSchema } from "@/lib/schemas";
import { Note } from "@/generated/prisma";
import { useEffect } from "react";
import { useUpdateNote } from "../../hooks/use-update-note";

export const EditNoteForm = ({
    note,
  isNoteEdit,
}: {
  note: Note;
  isNoteEdit: (isEditing: boolean) => void;
}) => {
  const form = useForm<NoteForm>({
    resolver: zodResolver(noteSchema),
    defaultValues: {
      title: "",
      body: "",
    },
  });

  const updateNoteMutation = useUpdateNote({ noteId: note.id });

  const handleSave = async (data: NoteForm) => {
    await updateNoteMutation.mutateAsync(data);
    isNoteEdit(false);
  };

  const handleCancel = () => {
    isNoteEdit(false);
    form.reset();
  };

  useEffect(() => {
    form.reset({
      title: note.title,
      body: note.body,
    });
  }, [note, form]);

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
