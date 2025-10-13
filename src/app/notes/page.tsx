import { lazy, Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

const NotesList = lazy(() => import("@/components/notes-list").then(mod => ({ default: mod.NotesList })));

export default function NotesPage() {
  return (
    <Suspense fallback={
      <div className="p-6">
        <Skeleton className="h-8 w-48 mb-4" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      </div>
    }>
      <NotesList />
    </Suspense>
  );
}