"use client";

import { MoreVertical, LogIn, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useSignIn } from "../../hooks/use-signin";
import { useSignOut } from "../../hooks/use-signout";
import { useSession } from "../../hooks/use-session";
import { memo } from "react";

interface TopbarProps {
  title?: string;
  description?: string;
}

export const Topbar = memo(function Topbar({
  title,
  description,
}: TopbarProps) {
  const session = useSession();
  const handleSignIn = useSignIn();
  const handleSignOut = useSignOut();

  return (
    <div className="h-16 bg-white dark:bg-gray-800 border-b px-6 flex items-center justify-between">
      <div className="flex-1">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white font-mono">
          {title || "Untitled Note"}
        </h1>
        {description && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 font-mono">
            {description}
          </p>
        )}
      </div>
      <div className="flex items-center space-x-2">
        {session?.data ? (
          <>
            <div className="flex items-center space-x-2">
              {session?.data?.user.image ? (
                <Image
                  src={session?.data?.user.image}
                  alt={session?.data?.user.name || ""}
                  width={32}
                  height={32}
                  className="rounded-full"
                />
              ) : (
                <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center">
                  <span className="text-sm font-medium text-gray-700">
                    {session?.data?.user.name?.charAt(0).toUpperCase() || "U"}
                  </span>
                </div>
              )}
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {session?.data?.user.name || session?.data?.user.email}
              </span>
            </div>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="h-4 w-4" />
            </Button>
          </>
        ) : (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleSignIn("github")}
          >
            <LogIn className="h-4 w-4" />
          </Button>
        )}

        <Button variant="ghost" size="sm">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
});
