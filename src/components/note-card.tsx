"use client";

import { memo, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDistanceToNow } from "date-fns";

interface NoteCardProps {
  title: string;
  body: string;
  updatedAt: Date;
  onClick?: () => void;
}

export const NoteCard = memo(function NoteCard({ title, body, updatedAt, onClick }: NoteCardProps) {
  const preview = useMemo(() => body.slice(0, 150) + (body.length > 150 ? "..." : ""), [body]);

  return (
    <Card
      className="cursor-pointer hover:shadow-md transition-shadow font-mono"
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium truncate">
          {title || "Untitled"}
        </CardTitle>
        <p className="text-xs text-gray-500">
          {formatDistanceToNow(new Date(updatedAt), { addSuffix: true })}
        </p>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-3">
          {preview}
        </p>
      </CardContent>
    </Card>
  );
});