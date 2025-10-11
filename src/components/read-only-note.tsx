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
import { useState } from "react";
import { useDeleteMutation } from "../../hooks/use-delete-mutation";

export const ReadOnlyNote = ({
  noteId,
  initiateEdit,
}: {
  noteId: string;
  initiateEdit: () => void;
}) => {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const deleteNoteMutation = useDeleteMutation(noteId);

  const handleDelete = async () => {
    await deleteNoteMutation.mutateAsync();
    setShowDeleteDialog(false);
  };
  return (
    <div className="flex justify-end p-6 space-x-2">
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
