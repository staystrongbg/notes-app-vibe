"use client";

import { Search, Filter, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter, usePathname } from "next/navigation";
import { useNotes } from "@/lib/notes-context";

export function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const { searchQuery, setSearchQuery, filter, setFilter } = useNotes();

  return (
    <div className="w-64 bg-gray-50 dark:bg-gray-900 h-full p-4 border-r">
      <div className="space-y-4">
        <Button
          onClick={() => router.push("/create-new")}
          className="w-full"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Note
        </Button>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder={pathname.startsWith("/notes/") ? "Search term" : "Search notes"}
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">Filters</h3>
          <Button
            variant={filter === "all" ? "default" : "ghost"}
            size="sm"
            className="w-full justify-start"
            onClick={() => {
              setFilter("all");
              router.push("/notes");
            }}
          >
            <Filter className="h-4 w-4 mr-2" />
            All Notes
          </Button>
          <Button
            variant={filter === "recent" ? "default" : "ghost"}
            size="sm"
            className="w-full justify-start"
            onClick={() => {
              setFilter("recent");
              router.push("/notes");
            }}
          >
            <Filter className="h-4 w-4 mr-2" />
            Recent
          </Button>
          <Button
            variant={filter === "starred" ? "default" : "ghost"}
            size="sm"
            className="w-full justify-start"
            onClick={() => {
              setFilter("starred");
              router.push("/notes");
            }}
          >
            <Filter className="h-4 w-4 mr-2" />
            Starred
          </Button>
        </div>
      </div>
    </div>
  );
}