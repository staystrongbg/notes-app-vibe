"use client";

import { Edit, MoreVertical, LogIn, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

interface TopbarProps {
  title?: string;
  description?: string;
  onEdit?: () => void;
}

export function Topbar({ title, description, onEdit }: TopbarProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: session } = useQuery({
    queryKey: ["session"],
    queryFn: () => authClient.getSession(),
  });

  const handleSignIn = async () => {
    await authClient.signIn.social({
      provider: "github",
      callbackURL: "/notes",
    });
  };

  const handleSignOut = async () => {
    await authClient.signOut();
    queryClient.invalidateQueries({ queryKey: ["session"] });
    queryClient.invalidateQueries({ queryKey: ["notes"] });
    router.push("/");
  };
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
                <img
                  src={session?.data?.user.image}
                  alt={session?.data?.user.name || ""}
                  className="h-8 w-8 rounded-full"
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
          <Button variant="ghost" size="sm" onClick={handleSignIn}>
            <LogIn className="h-4 w-4" />
          </Button>
        )}
        {onEdit && (
          <Button variant="ghost" size="sm" onClick={onEdit}>
            <Edit className="h-4 w-4" />
          </Button>
        )}
        <Button variant="ghost" size="sm">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
