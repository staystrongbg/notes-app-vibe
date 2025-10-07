import { SignInButtons } from "@/components/sign-in-buttons";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="max-w-md w-full space-y-8 p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome to Notes App
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Sign in to access your notes
          </p>
        </div>
        <SignInButtons />
      </div>
    </div>
  );
}
