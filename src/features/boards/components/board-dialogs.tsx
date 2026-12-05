"use client";

import {
  Clock01Icon,
  Delete02Icon,
  PencilEdit01Icon,
  PlusSignIcon,
  RotateLeft01Icon,
} from "@hugeicons/core-free-icons";
import * as React from "react";

import { InlineAlert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DetailItem, DetailList } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  createBoardAction,
  deleteBoardAction,
  renameBoardAction,
  restoreBoardAction,
  trashBoardAction,
} from "@/features/boards/lib/board-actions";
import {
  BOARD_TITLE_MAX_LENGTH,
  type BoardItem,
  formatBoardTimestamp,
  validateBoardTitle,
} from "@/features/boards/lib/board-types";

interface CreateBoardDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  organizationId: string;
  organizationName: string;
  onCreated: (board: BoardItem, message: string) => void;
}

export function CreateBoardDialog({
  open,
  onOpenChange,
  organizationId,
  organizationName,
  onCreated,
}: CreateBoardDialogProps) {
  const inputId = React.useId();
  const errorId = React.useId();
  const [title, setTitle] = React.useState("");
  const [hasInteracted, setHasInteracted] = React.useState(false);
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [isPending, startTransition] = React.useTransition();

  function handleOpenChange(nextOpen: boolean) {
    if (isPending && !nextOpen) {
      return;
    }
    if (nextOpen) {
      setTitle("");
      setHasInteracted(false);
      setServerError(null);
    }
    onOpenChange(nextOpen);
  }

  const validationError = hasInteracted ? validateBoardTitle(title) : null;
  const displayedError = serverError ?? validationError;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPending) {
      return;
    }

    setHasInteracted(true);
    const clientError = validateBoardTitle(title);
    if (clientError) {
      setServerError(null);
      return;
    }

    setServerError(null);
    startTransition(async () => {
      const result = await createBoardAction({
        title,
        organizationId,
      });

      if (!result.ok || !result.board) {
        setServerError(
          result.ok ? "Board created without payload." : result.error,
        );
        return;
      }

      onCreated(result.board, result.message);
      setTitle("");
      setHasInteracted(false);
      onOpenChange(false);
    });
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create board</DialogTitle>
          <DialogDescription>
            Add a new board inside{" "}
            <span className="font-medium text-foreground">
              {organizationName}
            </span>
            .
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Field data-invalid={Boolean(displayedError)}>
            <FieldLabel htmlFor={inputId}>Board name</FieldLabel>
            <Input
              id={inputId}
              name="title"
              autoFocus
              maxLength={BOARD_TITLE_MAX_LENGTH}
              placeholder="e.g. System Architecture"
              value={title}
              aria-invalid={Boolean(displayedError)}
              aria-describedby={displayedError ? errorId : undefined}
              disabled={isPending}
              onChange={(event) => {
                setTitle(event.target.value);
                if (serverError) {
                  setServerError(null);
                }
              }}
              onBlur={() => setHasInteracted(true)}
            />
            <FieldError id={errorId}>{displayedError}</FieldError>
          </Field>

          <DialogFooter>
            <Button
              type="button"
              variant="secondary"
              disabled={isPending}
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="accent"
              loading={isPending}
              focusableWhenDisabled
            >
              {!isPending ? (
                <Icon icon={PlusSignIcon} size={16} strokeWidth={2} />
              ) : null}
              <span>Create board</span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

interface BoardDetailDialogProps {
  board: BoardItem | null;
  focusRename?: boolean;
  organizationName: string;
  onOpenChange: (open: boolean) => void;
  onRenamed: (board: BoardItem, message: string) => void;
  onTrashed: (board: BoardItem, message: string) => void;
}

export function BoardDetailDialog({
  board,
  focusRename = false,
  organizationName,
  onOpenChange,
  onRenamed,
  onTrashed,
}: BoardDetailDialogProps) {
  const inputId = React.useId();
  const errorId = React.useId();
  const renameInputRef = React.useRef<HTMLInputElement>(null);
  const [title, setTitle] = React.useState(board?.title ?? "");
  const [hasInteracted, setHasInteracted] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [isRenaming, startRenameTransition] = React.useTransition();
  const [isTrashing, startTrashTransition] = React.useTransition();

  const isBusy = isRenaming || isTrashing;

  React.useEffect(() => {
    if (board) {
      setTitle(board.title);
      setHasInteracted(false);
      setErrorMessage(null);
    }
  }, [board]);

  React.useEffect(() => {
    if (board && focusRename) {
      const frame = requestAnimationFrame(() => {
        renameInputRef.current?.focus();
        renameInputRef.current?.select();
      });
      return () => cancelAnimationFrame(frame);
    }
    return undefined;
  }, [board, focusRename]);

  const validationError = hasInteracted ? validateBoardTitle(title) : null;
  const displayedFieldError = errorMessage ?? validationError;

  function handleRenameSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!board || isBusy) {
      return;
    }

    setHasInteracted(true);
    const clientError = validateBoardTitle(title);
    if (clientError) {
      setErrorMessage(null);
      return;
    }

    setErrorMessage(null);
    startRenameTransition(async () => {
      const result = await renameBoardAction({
        boardId: board.id,
        title,
      });

      if (!result.ok || !result.board) {
        setErrorMessage(
          result.ok ? "Board updated without payload." : result.error,
        );
        return;
      }

      onRenamed(result.board, result.message);
      onOpenChange(false);
    });
  }

  function handleMoveToTrash() {
    if (!board || isBusy) {
      return;
    }

    setErrorMessage(null);
    startTrashTransition(async () => {
      const result = await trashBoardAction({ boardId: board.id });
      if (!result.ok || !result.board) {
        setErrorMessage(
          result.ok ? "Board trashed without payload." : result.error,
        );
        return;
      }

      onTrashed(result.board, result.message);
      onOpenChange(false);
    });
  }

  return (
    <Dialog
      open={Boolean(board)}
      onOpenChange={(nextOpen) => {
        if (isBusy && !nextOpen) {
          return;
        }
        onOpenChange(nextOpen);
      }}
    >
      <DialogContent className="sm:max-w-lg">
        {board ? (
          <>
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="card">{organizationName}</Badge>
                <Badge variant="secondary">Board overview</Badge>
              </div>
              <DialogTitle className="pt-1">{board.title}</DialogTitle>
              <DialogDescription>
                Access history and organization metadata are synced with
                PostgreSQL. Interactive canvas editing is coming soon.
              </DialogDescription>
            </DialogHeader>

            <DetailList>
              <DetailItem label="Last opened">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Icon icon={Clock01Icon} size={14} strokeWidth={1.75} />
                  <span>{formatBoardTimestamp(board.lastAccessedAt)}</span>
                </span>
              </DetailItem>
              <DetailItem label="Updated">
                <span className="tabular-nums">
                  {formatBoardTimestamp(board.updatedAt)}
                </span>
              </DetailItem>
              <DetailItem label="Created">
                <span className="tabular-nums">
                  {formatBoardTimestamp(board.createdAt)}
                </span>
              </DetailItem>
              <DetailItem label="Created by">
                <span>{board.createdByName ?? "Workspace member"}</span>
              </DetailItem>
            </DetailList>

            <Separator />

            <form
              onSubmit={handleRenameSubmit}
              className="space-y-3"
              noValidate
            >
              <Field data-invalid={Boolean(displayedFieldError)}>
                <FieldLabel htmlFor={inputId}>Board name</FieldLabel>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Input
                    ref={renameInputRef}
                    id={inputId}
                    name="title"
                    maxLength={BOARD_TITLE_MAX_LENGTH}
                    value={title}
                    aria-invalid={Boolean(displayedFieldError)}
                    aria-describedby={displayedFieldError ? errorId : undefined}
                    disabled={isBusy}
                    onChange={(event) => {
                      setTitle(event.target.value);
                      if (errorMessage) {
                        setErrorMessage(null);
                      }
                    }}
                    onBlur={() => setHasInteracted(true)}
                  />
                  <Button
                    type="submit"
                    variant="default"
                    loading={isRenaming}
                    disabled={isTrashing}
                    focusableWhenDisabled
                    className="shrink-0"
                  >
                    {!isRenaming ? (
                      <Icon icon={PencilEdit01Icon} size={16} strokeWidth={2} />
                    ) : null}
                    <span>Save name</span>
                  </Button>
                </div>
                <FieldError id={errorId}>{displayedFieldError}</FieldError>
              </Field>
            </form>

            <DialogFooter className="items-stretch border-t border-border pt-4 sm:items-center sm:justify-between">
              <Button
                type="button"
                variant="destructive"
                loading={isTrashing}
                disabled={isRenaming}
                focusableWhenDisabled
                onClick={handleMoveToTrash}
              >
                {!isTrashing ? (
                  <Icon icon={Delete02Icon} size={16} strokeWidth={2} />
                ) : null}
                <span>Move to trash</span>
              </Button>

              <Button
                type="button"
                variant="secondary"
                disabled={isBusy}
                onClick={() => onOpenChange(false)}
              >
                Done
              </Button>
            </DialogFooter>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

interface TrashedBoardDialogProps {
  board: BoardItem | null;
  organizationName: string;
  onOpenChange: (open: boolean) => void;
  onRestored: (board: BoardItem, message: string) => void;
  onDeleted: (boardId: string, message: string) => void;
}

export function TrashedBoardDialog({
  board,
  organizationName,
  onOpenChange,
  onRestored,
  onDeleted,
}: TrashedBoardDialogProps) {
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [isRestoring, startRestoreTransition] = React.useTransition();
  const [isDeleting, startDeleteTransition] = React.useTransition();
  const isBusy = isRestoring || isDeleting;

  React.useEffect(() => {
    if (board) {
      setErrorMessage(null);
    }
  }, [board]);

  function handleRestore() {
    if (!board || isBusy) {
      return;
    }

    setErrorMessage(null);
    startRestoreTransition(async () => {
      const result = await restoreBoardAction({ boardId: board.id });
      if (!result.ok || !result.board) {
        setErrorMessage(
          result.ok ? "Board restored without payload." : result.error,
        );
        return;
      }

      onRestored(result.board, result.message);
      onOpenChange(false);
    });
  }

  function handleDeletePermanently() {
    if (!board || isBusy) {
      return;
    }

    setErrorMessage(null);
    startDeleteTransition(async () => {
      const result = await deleteBoardAction({ boardId: board.id });
      if (!result.ok) {
        setErrorMessage(result.error);
        return;
      }

      onDeleted(board.id, result.message);
      onOpenChange(false);
    });
  }

  return (
    <Dialog
      open={Boolean(board)}
      onOpenChange={(nextOpen) => {
        if (isBusy && !nextOpen) {
          return;
        }
        onOpenChange(nextOpen);
      }}
    >
      <DialogContent>
        {board ? (
          <>
            <DialogHeader>
              <Badge variant="secondary" className="w-fit">
                In trash
              </Badge>
              <DialogTitle className="pt-1">{board.title}</DialogTitle>
              <DialogDescription>
                Restore this board back to{" "}
                <span className="font-medium text-foreground">
                  {organizationName}
                </span>
                , or delete it permanently.
              </DialogDescription>
            </DialogHeader>

            <DetailList>
              <DetailItem label="Trashed">
                <span className="tabular-nums">
                  {board.trashedAt
                    ? formatBoardTimestamp(board.trashedAt)
                    : "Recently"}
                </span>
              </DetailItem>
              <DetailItem label="Created by">
                <span>{board.createdByName ?? "Workspace member"}</span>
              </DetailItem>
            </DetailList>

            <InlineAlert message={errorMessage} compact />

            <DialogFooter className="sm:justify-between">
              <Button
                type="button"
                variant="destructive"
                loading={isDeleting}
                disabled={isRestoring}
                focusableWhenDisabled
                onClick={handleDeletePermanently}
              >
                {!isDeleting ? (
                  <Icon icon={Delete02Icon} size={16} strokeWidth={2} />
                ) : null}
                <span>Delete permanently</span>
              </Button>

              <div className="flex flex-col-reverse gap-2 sm:flex-row">
                <Button
                  type="button"
                  variant="secondary"
                  disabled={isBusy}
                  onClick={() => onOpenChange(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="default"
                  loading={isRestoring}
                  disabled={isDeleting}
                  focusableWhenDisabled
                  onClick={handleRestore}
                >
                  {!isRestoring ? (
                    <Icon icon={RotateLeft01Icon} size={16} strokeWidth={2} />
                  ) : null}
                  <span>Restore board</span>
                </Button>
              </div>
            </DialogFooter>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
