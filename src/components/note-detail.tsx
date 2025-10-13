"use client";

import { memo, useMemo } from "react";
import { useParams } from "next/navigation";
import { MainLayout } from "@/components/layout/main-layout";
import { Skeleton } from "@/components/ui/skeleton";
import { EditNoteForm } from "./edit-note-form";
import { ReadOnlyNote } from "./read-only-note";
import { useState } from "react";
import { useGetNote } from "@/hooks/use-get-note";

export const NoteDetail = memo(function NoteDetail() {
  const params = useParams();
  const noteId = params.noteId as string;

  const [isEditing, setIsEditing] = useState(false);

  const { note, isLoading } = useGetNote(noteId);

  const title = useMemo(() => note?.title || "Untitled", [note?.title]);
  const description = useMemo(
    () =>
      `Created ${new Date(note?.createdAt ?? new Date()).toLocaleDateString()}`,
    [note?.createdAt]
  );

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
      title={title}
      description={description}
      noteContent={isEditing ? undefined : note.body}
      onNoteChange={isEditing ? undefined : undefined}
      readonly={!isEditing}
    >
      {isEditing ? (
        <EditNoteForm note={note} isNoteEdit={handleEdit} />
      ) : (
        <ReadOnlyNote note={note} initiateEdit={handleEdit} />
      )}
    </MainLayout>
  );
});
