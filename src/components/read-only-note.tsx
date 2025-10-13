"use client";

import { Button } from "./ui/button";
import { Edit } from "lucide-react";
import { useState, useCallback, memo } from "react";
import { Star } from "lucide-react";
import { Note } from "@/generated/prisma";
import { useAddNoteToStarredMutation } from "@/hooks/add-to-starred-mutation";
import { useUnStarNoteMutation } from "@/hooks/use-unStarred-mutation";
import { DeleteNoteModal } from "./delete-note-modal";

const ReadOnlyNoteComponent = ({
  note,
  initiateEdit,
}: {
  note: Note;
  initiateEdit: () => void;
}) => {
  const [isStarred, setIsStarred] = useState(note.isStarred);

  const addNoteToStarredMutation = useAddNoteToStarredMutation();
  const unStarredMutation = useUnStarNoteMutation();

  const handleStarred = useCallback(async () => {
    const newStarred = !isStarred;
    setIsStarred(newStarred);
    try {
      if (newStarred) {
        await addNoteToStarredMutation.mutateAsync({ noteId: note.id });
      } else {
        await unStarredMutation.mutateAsync({ noteId: note.id });
      }
    } catch (error) {
      console.error("Failed to update note starred status:", error);
      setIsStarred(!newStarred);
    }
  }, [isStarred, addNoteToStarredMutation, unStarredMutation, note.id]);

  return (
    <div className="flex justify-end p-6 space-x-2">
      <div className="flex items-center justify-between mb-4">
        <Button onClick={handleStarred} variant="outline">
          {isStarred ? (
            <Star fill="black" className="h-4 w-4 mr-2" />
          ) : (
            <Star className="h-4 w-4 mr-2" />
          )}
        </Button>
      </div>

      <Button variant="outline" size="sm" onClick={initiateEdit}>
        <Edit className="h-4 w-4 mr-2" />
        Edit
      </Button>
      <DeleteNoteModal noteId={note.id} />
    </div>
  );
};

ReadOnlyNoteComponent.displayName = "ReadOnlyNote";

export const ReadOnlyNote = memo(ReadOnlyNoteComponent);
