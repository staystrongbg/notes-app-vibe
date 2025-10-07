import z from "zod";

export const noteSchema = z.object({
  title: z.string().min(1, "Title is required"),
  body: z.string().min(1, "Note content is required"),
});

export type NoteForm = z.infer<typeof noteSchema>;
