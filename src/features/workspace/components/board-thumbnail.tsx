import { type CSSProperties, memo, type ReactNode } from "react";

import type { CanvasTheme, SketchPreset } from "@/generated/client";
import { cn } from "@/lib/utils";

interface Palette {
  stroke: string;
  muted: string;
  accent: string;
  card: string;
}

const DEFAULT_PALETTE: Palette = {
  stroke: "var(--foreground)",
  muted: "var(--muted-foreground)",
  accent: "var(--primary)",
  card: "var(--card)",
};

const CHALKBOARD_PALETTE: Palette = {
  stroke: "#E6EFEA",
  muted: "rgba(230,239,234,0.38)",
  accent: "#F2C57C",
  card: "rgba(255,255,255,0.06)",
};

interface BoxProps {
  x: number;
  y: number;
  width: number;
  height: number;
  rx: number;
  stroke: string;
  fill?: string;
  fillOpacity?: number;
  strokeWidth?: number;
}

function Box({ strokeWidth = 1.5, ...props }: BoxProps) {
  return <rect strokeWidth={strokeWidth} {...props} />;
}

// One drawing per preset. Hoisted so nothing is re-created per render.
const PRESET_DRAWINGS: Record<SketchPreset, (p: Palette) => ReactNode> = {
  ARCHITECTURE: (p) => (
    <>
      <Box
        x={24}
        y={54}
        width={52}
        height={36}
        rx={4}
        fill={p.card}
        stroke={p.stroke}
      />
      <Box
        x={102}
        y={24}
        width={54}
        height={34}
        rx={4}
        fill={p.card}
        stroke={p.accent}
      />
      <Box
        x={102}
        y={88}
        width={54}
        height={34}
        rx={4}
        fill={p.card}
        stroke={p.stroke}
      />
      <Box
        x={178}
        y={54}
        width={40}
        height={36}
        rx={4}
        fill={p.card}
        stroke={p.stroke}
      />
      <path
        d="M76 66 L102 42 M76 78 L102 104 M156 42 L178 66 M156 104 L178 78"
        stroke={p.stroke}
        strokeWidth={1.4}
      />
    </>
  ),
  WIREFRAME: (p) => (
    <>
      <Box
        x={26}
        y={22}
        width={112}
        height={104}
        rx={4}
        fill={p.card}
        stroke={p.stroke}
      />
      <line
        x1={26}
        y1={38}
        x2={138}
        y2={38}
        stroke={p.muted}
        strokeWidth={1.2}
      />
      <Box
        x={36}
        y={48}
        width={40}
        height={28}
        rx={2}
        stroke={p.muted}
        strokeWidth={1.2}
      />
      <Box
        x={84}
        y={48}
        width={44}
        height={12}
        rx={2}
        fill={p.accent}
        fillOpacity={0.16}
        stroke={p.accent}
        strokeWidth={1.2}
      />
      <Box
        x={158}
        y={38}
        width={56}
        height={88}
        rx={4}
        fill={p.card}
        stroke={p.stroke}
      />
      <rect x={168} y={96} width={36} height={14} rx={2} fill={p.accent} />
      <path d="M138 72 L158 72" stroke={p.accent} strokeWidth={1.4} />
    </>
  ),
  FLOWCHART: (p) => (
    <>
      <Box
        x={90}
        y={18}
        width={60}
        height={24}
        rx={12}
        fill={p.card}
        stroke={p.stroke}
      />
      <polygon
        points="120,56 154,76 120,96 86,76"
        fill={p.card}
        stroke={p.accent}
        strokeWidth={1.5}
      />
      <Box
        x={26}
        y={108}
        width={56}
        height={24}
        rx={3}
        fill={p.card}
        stroke={p.stroke}
      />
      <Box
        x={158}
        y={108}
        width={56}
        height={24}
        rx={3}
        fill={p.card}
        stroke={p.stroke}
      />
      <path
        d="M120 42 L120 56 M86 76 L54 76 L54 108 M154 76 L186 76 L186 108"
        stroke={p.stroke}
        strokeWidth={1.4}
      />
    </>
  ),
  MINDMAP: (p) => (
    <>
      <Box
        x={88}
        y={60}
        width={64}
        height={30}
        rx={6}
        fill={p.accent}
        fillOpacity={0.14}
        stroke={p.accent}
        strokeWidth={1.6}
      />
      <Box
        x={22}
        y={24}
        width={46}
        height={22}
        rx={4}
        fill={p.card}
        stroke={p.stroke}
        strokeWidth={1.4}
      />
      <Box
        x={22}
        y={104}
        width={46}
        height={22}
        rx={4}
        fill={p.card}
        stroke={p.stroke}
        strokeWidth={1.4}
      />
      <Box
        x={172}
        y={24}
        width={46}
        height={22}
        rx={4}
        fill={p.card}
        stroke={p.stroke}
        strokeWidth={1.4}
      />
      <Box
        x={172}
        y={104}
        width={46}
        height={22}
        rx={4}
        fill={p.card}
        stroke={p.stroke}
        strokeWidth={1.4}
      />
      <path
        d="M88 68 C74 68, 76 35, 68 35 M88 82 C74 82, 76 115, 68 115 M152 68 C166 68, 164 35, 172 35 M152 82 C166 82, 164 115, 172 115"
        stroke={p.stroke}
        strokeWidth={1.4}
      />
    </>
  ),
  BLANK: (p) => (
    <g opacity={0.5}>
      <line
        x1={112}
        y1={75}
        x2={128}
        y2={75}
        stroke={p.muted}
        strokeWidth={1.5}
      />
      <line
        x1={120}
        y1={67}
        x2={120}
        y2={83}
        stroke={p.muted}
        strokeWidth={1.5}
      />
    </g>
  ),
};

function getCanvasBackgroundStyle(
  theme: CanvasTheme,
  compact: boolean,
): CSSProperties {
  switch (theme) {
    case "DOT":
      return {
        backgroundColor: "var(--paper)",
        backgroundImage: "radial-gradient(var(--border) 1px, transparent 1px)",
        backgroundSize: compact ? "8px 8px" : "12px 12px",
      };
    case "GRID":
      return {
        backgroundColor: "var(--card)",
        backgroundImage:
          "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
        backgroundSize: compact ? "10px 10px" : "16px 16px",
      };
    case "CHALKBOARD":
      return {
        backgroundColor: "var(--chalkboard)",
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
        backgroundSize: compact ? "10px 10px" : "14px 14px",
      };
    case "PLAIN":
      return { backgroundColor: "var(--card)" };
  }
}

interface BoardThumbnailProps {
  theme: CanvasTheme;
  preset: SketchPreset;
  compact?: boolean;
}

export const BoardThumbnail = memo(function BoardThumbnail({
  theme,
  preset,
  compact = false,
}: BoardThumbnailProps) {
  const palette = theme === "CHALKBOARD" ? CHALKBOARD_PALETTE : DEFAULT_PALETTE;

  return (
    <div
      style={getCanvasBackgroundStyle(theme, compact)}
      className={cn(
        "relative select-none overflow-hidden",
        compact
          ? "h-10 w-14 shrink-0 border border-border"
          : "aspect-16/10 w-full",
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 240 150"
        className="size-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title>{`${preset.toLowerCase()} canvas preview`}</title>
        {PRESET_DRAWINGS[preset](palette)}
      </svg>
    </div>
  );
});
