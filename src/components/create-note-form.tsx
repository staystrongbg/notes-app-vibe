"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MainLayout } from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Alert } from "./ui/alert";
import { NoteForm, noteSchema } from "@/lib/schemas";
import { useCreateNoteMutation } from "../../hooks/use-create-note-mutation";

export function CreateNoteForm() {
  const router = useRouter();

  const { mutate, isPending, isError, error } = useCreateNoteMutation();

  const form = useForm<NoteForm>({
    resolver: zodResolver(noteSchema),
    defaultValues: {
      title: "",
      body: "",
    },
  });

  const onSubmit = async (data: NoteForm) => {
    mutate(data);
  };

  return (
    <MainLayout>
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Create New Note
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Write down your thoughts
          </p>
        </div>

        <Form {...form}>
          {isError && (
            <Alert variant="destructive" title="Error">
              {error?.message || "Failed to create note. Please try again."}
            </Alert>
          )}
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter note title..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="body"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Note Content</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Write your note here..."
                      className="min-h-[400px] font-mono"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex gap-4">
              <Button type="submit" disabled={isPending || isError}>
                {isPending ? "Creating..." : "Create Note"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push("/notes")}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </MainLayout>
  );
}
