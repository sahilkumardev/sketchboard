import type { BoardMode } from "@/boards/lib/board-types";

export type IconNodeTuple = readonly [
  tag: string,
  attrs: Record<string, string | number>,
];

export interface CatalogIconItem {
  id: string;
  label: string;
  category: string;
  nodes: readonly IconNodeTuple[];
}

export interface IconSearchResponse {
  ok: true;
  query: string;
  totalCatalogCount: number;
  icons: CatalogIconItem[];
}

export type IconColorOptionId =
  | "auto"
  | "ink"
  | "vermilion"
  | "forest"
  | "slate"
  | "amber"
  | "chalk";

export interface IconColorSwatch {
  id: IconColorOptionId;
  label: string;
  hex: string | null;
}

export const ICON_COLOR_SWATCHES: readonly IconColorSwatch[] = [
  { id: "auto", label: "Auto ink", hex: null },
  { id: "ink", label: "Ink", hex: "#171717" },
  { id: "vermilion", label: "Vermilion", hex: "#d43b12" },
  { id: "forest", label: "Forest", hex: "#2d5a4c" },
  { id: "slate", label: "Slate", hex: "#434e6b" },
  { id: "amber", label: "Amber", hex: "#b45309" },
  { id: "chalk", label: "Chalk", hex: "#ededed" },
];

const SVG_ATTR_NAME_MAP: Record<string, string> = {
  strokeWidth: "stroke-width",
  strokeLinecap: "stroke-linecap",
  strokeLinejoin: "stroke-linejoin",
  strokeMiterlimit: "stroke-miterlimit",
  strokeDasharray: "stroke-dasharray",
  strokeDashoffset: "stroke-dashoffset",
  strokeOpacity: "stroke-opacity",
  fillRule: "fill-rule",
  clipRule: "clip-rule",
  fillOpacity: "fill-opacity",
};

const ALLOWED_SVG_CHILD_TAGS = new Set([
  "path",
  "circle",
  "rect",
  "line",
  "polyline",
  "polygon",
  "ellipse",
]);

function escapeXmlAttribute(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function resolveIconStrokeColor(
  swatchId: IconColorOptionId,
  boardMode: BoardMode,
): string {
  const matched = ICON_COLOR_SWATCHES.find((swatch) => swatch.id === swatchId);
  if (matched?.hex) {
    return matched.hex;
  }

  switch (boardMode) {
    case "DARK":
      return "#ededed";
    case "GREEN":
      return "#e8f3ec";
    case "LIGHT":
      return "#171717";
  }
}

/**
 * Resolves the SVG stroke color passed into Excalidraw's image element data.
 * Excalidraw's dark canvas theme (`DARK` and `GREEN`) applies an automatic
 * luminance invert filter (`invert(100%) hue-rotate(180deg)`) to images, so
 * dark `#171717` renders as bright chalk in dark modes while remaining dark ink
 * in light mode.
 */
export function resolveIconCanvasStrokeColor(
  swatchId: IconColorOptionId,
  boardMode: BoardMode,
): string {
  if (swatchId === "auto") {
    return "#171717";
  }

  const isExcalidrawDarkTheme = boardMode === "DARK" || boardMode === "GREEN";
  if (isExcalidrawDarkTheme) {
    if (swatchId === "ink") {
      return "#e8e8e8";
    }
    if (swatchId === "chalk") {
      return "#121212";
    }
  }

  return resolveIconStrokeColor(swatchId, boardMode);
}

export function buildDeterministicIconFileId(
  iconId: string,
  hexColor: string,
): string {
  const safeName = iconId.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 96);
  const safeHex =
    hexColor.replace(/[^a-fA-F0-9]/g, "").toLowerCase() || "171717";
  return `hi_${safeName}_${safeHex}`.slice(0, 128);
}

export function serializeIconNodesToSvgDataUrl(
  nodes: readonly IconNodeTuple[],
  hexColor: string,
  sizePx = 64,
): string {
  const childElements = nodes
    .filter(([tag]) => ALLOWED_SVG_CHILD_TAGS.has(tag))
    .map(([tag, attrs]) => {
      const serializedAttrs: string[] = [];
      let hasExplicitStroke = false;
      let hasVisibleFill = false;

      for (const [rawKey, rawValue] of Object.entries(attrs)) {
        if (rawKey === "key") {
          continue;
        }

        const attrName = SVG_ATTR_NAME_MAP[rawKey] ?? rawKey;
        let attrValue = String(rawValue);

        if (attrName === "stroke") {
          hasExplicitStroke = true;
          if (attrValue !== "none") {
            attrValue = hexColor;
          }
        } else if (attrName === "fill") {
          if (attrValue !== "none") {
            hasVisibleFill = true;
            attrValue = hexColor;
          }
        } else if (attrName === "stroke-width") {
          attrValue = "1.75";
        }

        serializedAttrs.push(`${attrName}="${escapeXmlAttribute(attrValue)}"`);
      }

      if (!hasExplicitStroke && !hasVisibleFill) {
        serializedAttrs.push(`stroke="${escapeXmlAttribute(hexColor)}"`);
      }

      return `<${tag} ${serializedAttrs.join(" ")} />`;
    })
    .join("");

  const svgMarkup = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${sizePx}" height="${sizePx}" fill="none" stroke="${escapeXmlAttribute(hexColor)}" color="${escapeXmlAttribute(hexColor)}">`,
    childElements,
    "</svg>",
  ].join("");

  const bytes = new TextEncoder().encode(svgMarkup);
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }

  return `data:image/svg+xml;base64,${btoa(binary)}`;
}
