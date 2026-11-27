import { Add01Icon } from "@hugeicons/core-free-icons";

import { Icon } from "@/components/ui/icons";
import { BoardThumbnail } from "@/features/workspace/components/board-thumbnail";
import {
  KEYBOARD_FOCUS_OUTLINE,
  QUICK_START_TEMPLATES,
} from "@/features/workspace/lib/constants";
import type { CanvasTheme, SketchPreset } from "@/generated/client";
import { cn } from "@/lib/utils";

interface QuickStartTemplatesProps {
  disabled: boolean;
  onSelect: (theme: CanvasTheme, preset: SketchPreset) => void;
}

export function QuickStartTemplates({
  disabled,
  onSelect,
}: QuickStartTemplatesProps) {
  return (
    <section className="mb-8">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Start from canvas preset
        </h2>
        <span className="text-[11px] text-muted-foreground">
          Infinite canvas
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {QUICK_START_TEMPLATES.map((template) => (
          <button
            key={template.id}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(template.theme, template.preset)}
            className={cn(
              "group flex items-center gap-3 border border-border bg-card p-2.5 text-left transition-colors hover:border-foreground disabled:opacity-50",
              KEYBOARD_FOCUS_OUTLINE,
            )}
          >
            <BoardThumbnail
              theme={template.theme}
              preset={template.preset}
              compact
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold">{template.label}</p>
              <p className="truncate text-[11px] text-muted-foreground">
                {template.subtitle}
              </p>
            </div>
            <Icon
              icon={Add01Icon}
              size={14}
              strokeWidth={2}
              className="shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
            />
          </button>
        ))}
      </div>
    </section>
  );
}
