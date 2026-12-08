
"use client";

import { Trash2Icon } from "lucide-react";

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogMedia,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";
import type { ManagedJob } from "@/lib/api/jobs";

type DeleteJobDialogProps = {
    handleDelete: (job: ManagedJob) => Promise<void>;
    job: ManagedJob;
};

export function DeleteJobDialog({
    handleDelete,
    job,
}: DeleteJobDialogProps) {
    return (
        <AlertDialog>
            <AlertDialogTrigger
                render={
                    <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        aria-label={`Delete ${job.title}`}
                    >
                        <Trash2Icon />
                    </Button>
                }
            />

            <AlertDialogContent size="sm">
                <AlertDialogHeader>
                    <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
                        <Trash2Icon />
                    </AlertDialogMedia>

                    <AlertDialogTitle>Delete job?</AlertDialogTitle>

                    <AlertDialogDescription>
                        Are you sure you want to delete "{job.title}"?
                        This action cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                    <AlertDialogCancel variant="outline">
                        Cancel
                    </AlertDialogCancel>

                    <AlertDialogAction
                        onClick={() => handleDelete(job)}
                        variant="destructive"
                    >
                        Delete
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
