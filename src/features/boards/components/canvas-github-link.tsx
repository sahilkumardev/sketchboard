"use client";

import { GithubIcon } from "@hugeicons/core-free-icons";

import { SKETCHBOARD_GITHUB_URL } from "@/boards/lib/board-types";
import { Icon } from "@/components/ui/icon";

export function CanvasGithubLink() {
  return (
    <a
      href={SKETCHBOARD_GITHUB_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="View SketchBoard source on GitHub"
      title="View SketchBoard on GitHub"
      className="sketchboard-excalidraw-trigger"
    >
      <Icon icon={GithubIcon} size={16} strokeWidth={1.75} />
    </a>
  );
}
