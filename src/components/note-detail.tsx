"use client";

import { useParams } from "next/navigation";
import { MainLayout } from "@/components/layout/main-layout";
import { Skeleton } from "@/components/ui/skeleton";
import { EditNoteForm } from "./editNoteForm";
import { ReadOnlyNote } from "./read-only-note";
import { useQuery } from "@tanstack/react-query";
import { Note } from "@/generated/prisma";
import { useState } from "react";

export function NoteDetail() {
  const params = useParams();
  const noteId = params.noteId as string;
  const [isEditing, setIsEditing] = useState(false);

  const { data: note, isLoading } = useQuery({
    queryKey: ["note", noteId],
    queryFn: async () => {
      const response = await fetch(`/api/notes/${noteId}`);
      if (!response.ok) throw new Error("Failed to fetch note");
      return response.json() as Promise<Note>;
    },
  });

  const handleEdit = () => {
    setIsEditing((prev) => !prev);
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
    >
      {isEditing ? (
        <EditNoteForm noteId={noteId} updateNote={handleEdit} />
      ) : (
        <ReadOnlyNote noteId={noteId} initiateEdit={handleEdit} />
      )}
    </MainLayout>
  );
}
