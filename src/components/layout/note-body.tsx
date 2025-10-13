"use client";

import { Textarea } from "@/components/ui/textarea";
import { useNotes } from "@/lib/notes-context";
import { memo } from "react";

interface NoteBodyProps {
  content: string;
  onChange?: (content: string) => void;
  readonly?: boolean;
}

export const NoteBody = memo(function NoteBody({
  content,
  onChange,
  readonly = false,
}: NoteBodyProps) {
  const { searchQuery } = useNotes();

  const highlightText = (text: string, query: string) => {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, "gi");
    return text.replace(regex, "<mark>$1</mark>");
  };

  if (readonly) {
    return (
      <div className="flex-1 p-6">
        <div
          className="w-full h-auto text-gray-600 font-mono leading-relaxed text-xl text-left whitespace-pre-wrap"
          dangerouslySetInnerHTML={{
            __html: highlightText(content, searchQuery),
          }}
        />
      </div>
    );
  }

  return (
    <div className={`p-6 ${readonly ? "" : "flex-1"}`}>
      <Textarea
        value={content}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder="Start writing your note..."
        className="w-full h-full min-h-[400px] resize-none border-none shadow-none focus-visible:ring-0 font-mono leading-relaxed text-xl text-left"
        readOnly={readonly}
      />
    </div>
  );
});
