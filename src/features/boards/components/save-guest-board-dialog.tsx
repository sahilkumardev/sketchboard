"use client";

import Link from "next/link";
import * as React from "react";
import { useStore } from "zustand";

import {
  BOARD_TITLE_MAX_LENGTH,
  DEFAULT_BOARD_TITLE,
  WORKSPACE_ROOT_PATH,
} from "@/boards/lib/board-types";
import type { GuestEditorStore } from "@/boards/store/guest-editor-store";
import { InlineAlert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

interface SaveGuestBoardDialogProps {
  editorStore: GuestEditorStore;
  onConfirmSave: (boardTitle: string) => void;
}

export function SaveGuestBoardDialog({
  editorStore,
  onConfirmSave,
}: SaveGuestBoardDialogProps) {
  const isSaveDialogOpen = useStore(
    editorStore,
    (state) => state.isSaveDialogOpen,
  );
  const handoffStatus = useStore(editorStore, (state) => state.handoffStatus);
  const handoffError = useStore(editorStore, (state) => state.handoffError);
  const closeSaveDialog = useStore(
    editorStore,
    (state) => state.closeSaveDialog,
  );

  const [boardTitle, setBoardTitle] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);
  const inputId = React.useId();

  const isSaving = handoffStatus === "saving";

  React.useEffect(() => {
    if (!isSaveDialogOpen) {
      return;
    }
    setBoardTitle("");
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(timer);
  }, [isSaveDialogOpen]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSaving) {
      return;
    }
    onConfirmSave(boardTitle.trim() || DEFAULT_BOARD_TITLE);
  }

  return (
    <Dialog
      open={isSaveDialogOpen}
      onOpenChange={(open) => {
        if (!open && !isSaving) {
          closeSaveDialog();
        }
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Save sketch to workspace</DialogTitle>
          <DialogDescription>
            Name this board to save your local canvas and pasted assets into
            your active organization.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Field>
            <FieldLabel htmlFor={inputId}>Board name</FieldLabel>
            <Input
              ref={inputRef}
              id={inputId}
              value={boardTitle}
              maxLength={BOARD_TITLE_MAX_LENGTH}
              disabled={isSaving}
              onChange={(event) => setBoardTitle(event.target.value)}
              placeholder="e.g. Architecture Draft"
            />
          </Field>

          {handoffError ? (
            <div className="space-y-2">
              <InlineAlert message={handoffError} surface="card" />
              <p className="text-xs text-muted-foreground">
                Need to select or create an organization first?{" "}
                <Link
                  href={WORKSPACE_ROOT_PATH}
                  className="font-medium text-foreground underline decoration-border-strong underline-offset-4 hover:text-accent hover:decoration-accent"
                >
                  Open Workspace
                </Link>
              </p>
            </div>
          ) : null}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={isSaving}
              onClick={closeSaveDialog}
            >
              Cancel
            </Button>
            <Button type="submit" variant="accent" loading={isSaving}>
              Save & open
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
