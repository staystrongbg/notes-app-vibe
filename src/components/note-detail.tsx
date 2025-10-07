"use client";

import { useParams } from "next/navigation";
import { MainLayout } from "@/components/layout/main-layout";
import { Skeleton } from "@/components/ui/skeleton";
import { EditNoteForm } from "./editNoteForm";
import { ReadOnlyNote } from "./read-only-note";
import { useNote } from "../../hooks/use-note";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { NoteForm, noteSchema } from "@/lib/schemas";
import { useQuery } from "@tanstack/react-query";
import { Note } from "@/generated/prisma";

export function NoteDetail() {
  const params = useParams();
  const noteId = params.noteId as string;
  const { isEditing, setIsEditing } = useNote();
  console.log("isEditing", isEditing);

  const form = useForm<NoteForm>({
    resolver: zodResolver(noteSchema),
    defaultValues: {
      title: "",
      body: "",
    },
  });

  const { data: note, isLoading } = useQuery({
    queryKey: ["note", noteId],
    queryFn: async () => {
      const response = await fetch(`/api/notes/${noteId}`);
      if (!response.ok) throw new Error("Failed to fetch note");
      return response.json() as Promise<Note>;
    },
  });
  //   console.log("note", note);
  const handleEdit = () => {
    // console.log("handle edit note", note);
    if (note) {
      form.reset({
        title: note.title,
        body: note.body,
      });
    }
    setIsEditing(true);
  };

  if (isLoading) {
    return (
      <MainLayout title="Loading..." description="Loading note...">
        <div className="p-6">
          <Skeleton className="h-8 w-1/2 mb-4" />
          <Skeleton className="h-4 w-1/4 mb-6" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!note) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-full">
          <p>Note not found</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout
      title={note.title}
      description={`Created ${new Date(note.createdAt).toLocaleDateString()}`}
      noteContent={isEditing ? undefined : note.body}
      onNoteChange={isEditing ? undefined : undefined}
      readonly={!isEditing}
      onEdit={handleEdit}
    >
      {isEditing ? (
        <EditNoteForm noteId={noteId} onEdit={setIsEditing} form={form} />
      ) : (
        <ReadOnlyNote noteId={noteId} handleEdit={handleEdit} />
      )}
    </MainLayout>
  );
}
