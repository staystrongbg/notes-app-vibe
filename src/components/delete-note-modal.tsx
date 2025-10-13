import { useState } from "react";
import { useDeleteMutation } from "@/hooks/use-delete-mutation";
import { useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Trash2 } from "lucide-react";
import { useParams } from "next/navigation";

//TODO: Implement more generic modal component, modalProps({fn, title, description, btnText, btnVariant, })

export const DeleteNoteModal = () => {
  const params = useParams();
  const noteId = params.noteId as string;

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const deleteNoteMutation = useDeleteMutation(noteId);

  const handleDelete = useCallback(async () => {
    await deleteNoteMutation.mutateAsync();
    setShowDeleteDialog(false);
  }, [deleteNoteMutation]);

  return (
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
          <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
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
  );
};
