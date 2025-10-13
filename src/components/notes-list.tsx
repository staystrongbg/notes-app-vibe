"use client";

import { useMemo, memo } from "react";
import { NoteCard } from "@/components/note-card";
import { MainLayout } from "@/components/layout/main-layout";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useNotes } from "@/lib/notes-context";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetNotes } from "@/hooks/use-get-notes";

export const NotesList = memo(function NotesList() {
  const router = useRouter();
  const { searchQuery, filter } = useNotes();

  const { notes, isLoading, error } = useGetNotes();

  const filteredNotes = useMemo(() => {
    return notes?.filter((note) => {
      const matchesSearch =
        searchQuery === "" ||
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.body.toLowerCase().includes(searchQuery.toLowerCase());

      let matchesFilter = true;
      if (filter === "recent") {
        // Assume recent means updated in last 7 days
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        matchesFilter = new Date(note.updatedAt) > sevenDaysAgo;
      } else if (filter === "starred") {
        matchesFilter = note.isStarred;
      }

      return matchesSearch && (filter === "all" || matchesFilter);
    });
  }, [notes, searchQuery, filter]);

  if (error?.message === "Unauthorized") {
    return (
      <MainLayout title="Notes">
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <p className="mb-4">You need to sign in to view your notes.</p>
            <Button onClick={() => router.push("/")}>Go to Sign In</Button>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (isLoading) {
    return (
      <MainLayout title="Notes">
        <div className="p-6">
          <div className="mb-6">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64 mt-2" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="border rounded-lg p-4">
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-full mb-1" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ))}
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Notes">
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Notes
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Your collection of notes
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredNotes?.map((note) => (
            <NoteCard
              key={note.id}
              title={note.title}
              body={note.body}
              updatedAt={new Date(note.updatedAt)}
              onClick={() => router.push(`/notes/${note.id}`)}
            />
          ))}
        </div>
        {filteredNotes?.length === 0 && notes?.length !== 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">
              No notes match your filters.
            </p>
          </div>
        )}
        {notes?.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">
              No notes yet. Create your first note!
            </p>
          </div>
        )}
      </div>
    </MainLayout>
  );
});
