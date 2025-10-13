import { lazy, Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

const NoteDetail = lazy(() => import("@/components/note-detail").then(mod => ({ default: mod.NoteDetail })));

export default function NoteDetailPage() {
  return (
    <Suspense fallback={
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
    }>
      <NoteDetail />
    </Suspense>
  );
}