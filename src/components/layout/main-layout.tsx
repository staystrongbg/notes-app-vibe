"use client";

import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { NoteBody } from "./note-body";

interface MainLayoutProps {
  children?: React.ReactNode;
  title?: string;
  description?: string;
  noteContent?: string;
  onNoteChange?: (content: string) => void;
  readonly?: boolean;
}

export function MainLayout({
  children,
  title,
  description,
  noteContent,
  onNoteChange,
  readonly = false,
}: MainLayoutProps) {
  return (
    <div className="h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar title={title} description={description} />
        {noteContent && (
          <NoteBody
            content={noteContent}
            onChange={onNoteChange}
            readonly={readonly}
          />
        )}
        {children}
      </div>
    </div>
  );
}
