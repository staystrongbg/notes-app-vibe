"use client";

import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Edit, Trash2 } from "lucide-react";
import { useState, useCallback, memo } from "react";
import { useDeleteMutation } from "@/hooks/use-delete-mutation";
import { Star } from "lucide-react";
import { Note } from "@/generated/prisma";
import { useAddNoteToStarredMutation } from "@/hooks/add-to-starred-mutation";
import { useUnStarNoteMutation } from "@/hooks/use-unStarred-mutation";

const ReadOnlyNoteComponent = ({
  note,
  initiateEdit,
}: {
  note: Note;
  initiateEdit: () => void;
}) => {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isStarred, setIsStarred] = useState(note.isStarred);

  const deleteNoteMutation = useDeleteMutation(note.id);
  const addNoteToStarredMutation = useAddNoteToStarredMutation();
  const unStarredMutation = useUnStarNoteMutation();

  const handleDelete = useCallback(async () => {
    await deleteNoteMutation.mutateAsync();
    setShowDeleteDialog(false);
  }, [deleteNoteMutation]);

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
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogTrigger asChild>
          <Button variant="destructive" size="sm">
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Note</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this note? This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowDeleteDialog(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleteNoteMutation.isPending}
            >
              {deleteNoteMutation.isPending ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

ReadOnlyNoteComponent.displayName = 'ReadOnlyNote';

export const ReadOnlyNote = memo(ReadOnlyNoteComponent);
