import type { convertToExcalidrawElements } from "@excalidraw/excalidraw";
import type { CSSProperties } from "react";

import type { BoardMode, CanvasSurface } from "@/boards/lib/board-types";
import type { SketchPreset } from "@/generated/client";

export type ExcalidrawElementSkeletonList = Parameters<
  typeof convertToExcalidrawElements
>[0];

function getSurfacePalette(surface: CanvasSurface, boardMode: BoardMode) {
  switch (boardMode) {
    case "LIGHT":
      return {
        backgroundColor: surface === "DOT" ? "#faf9f6" : "#ffffff",
        patternColor: "#e5e5e5",
      };
    case "DARK":
      return {
        backgroundColor: "#0a0a0a",
        patternColor: "rgba(237, 237, 237, 0.12)",
      };
    case "GREEN":
      return {
        backgroundColor: "#1f3a32",
        patternColor: "rgba(230, 239, 234, 0.16)",
      };
  }
}

export function getCanvasSurfaceStyle(
  surface: CanvasSurface,
  boardMode: BoardMode,
): CSSProperties {
  const { backgroundColor, patternColor } = getSurfacePalette(
    surface,
    boardMode,
  );

  switch (surface) {
    case "DOT":
      return {
        backgroundColor,
        backgroundImage: `radial-gradient(${patternColor} 1.25px, transparent 1.25px)`,
        backgroundSize: "20px 20px",
      };
    case "GRID":
      return {
        backgroundColor,
        backgroundImage: `linear-gradient(to right, ${patternColor} 1px, transparent 1px), linear-gradient(to bottom, ${patternColor} 1px, transparent 1px)`,
        backgroundSize: "24px 24px",
      };
    case "PLAIN":
      return { backgroundColor };
  }
}

export function getExcalidrawColorScheme(
  boardMode: BoardMode,
): "light" | "dark" {
  return boardMode === "LIGHT" ? "light" : "dark";
}

export function buildStarterPresetSkeletons(
  preset: SketchPreset,
): ExcalidrawElementSkeletonList {
  const primaryStroke = "#171717";
  const accentStroke = "#d43b12";
  const cardFill = "#ffffff";
  const accentFill = "#fdf3f1";

  switch (preset) {
    case "BLANK":
      return [];

    case "ARCHITECTURE":
      return [
        {
          type: "rectangle",
          x: 80,
          y: 180,
          width: 170,
          height: 80,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Client App" },
        },
        {
          type: "rectangle",
          x: 340,
          y: 180,
          width: 180,
          height: 80,
          strokeColor: accentStroke,
          backgroundColor: accentFill,
          fillStyle: "solid",
          label: { text: "API Gateway" },
        },
        {
          type: "rectangle",
          x: 610,
          y: 90,
          width: 180,
          height: 80,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Postgres DB" },
        },
        {
          type: "rectangle",
          x: 610,
          y: 270,
          width: 180,
          height: 80,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Worker Queue" },
        },
        {
          type: "arrow",
          x: 254,
          y: 220,
          width: 82,
          height: 0,
          strokeColor: primaryStroke,
        },
        {
          type: "arrow",
          x: 524,
          y: 205,
          width: 82,
          height: -65,
          strokeColor: primaryStroke,
        },
        {
          type: "arrow",
          x: 524,
          y: 235,
          width: 82,
          height: 65,
          strokeColor: primaryStroke,
        },
      ];

    case "WIREFRAME":
      return [
        {
          type: "rectangle",
          x: 120,
          y: 80,
          width: 480,
          height: 340,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
        },
        {
          type: "rectangle",
          x: 120,
          y: 80,
          width: 480,
          height: 48,
          strokeColor: primaryStroke,
          backgroundColor: accentFill,
          fillStyle: "solid",
          label: { text: "Navigation Bar" },
        },
        {
          type: "rectangle",
          x: 148,
          y: 152,
          width: 240,
          height: 150,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Primary Content" },
        },
        {
          type: "rectangle",
          x: 412,
          y: 152,
          width: 160,
          height: 150,
          strokeColor: accentStroke,
          backgroundColor: accentFill,
          fillStyle: "solid",
          label: { text: "Inspector" },
        },
        {
          type: "rectangle",
          x: 148,
          y: 332,
          width: 140,
          height: 44,
          strokeColor: accentStroke,
          backgroundColor: accentFill,
          fillStyle: "solid",
          label: { text: "Primary CTA" },
        },
      ];

    case "FLOWCHART":
      return [
        {
          type: "ellipse",
          x: 280,
          y: 60,
          width: 160,
          height: 64,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Start" },
        },
        {
          type: "diamond",
          x: 270,
          y: 185,
          width: 180,
          height: 110,
          strokeColor: accentStroke,
          backgroundColor: accentFill,
          fillStyle: "solid",
          label: { text: "Condition?" },
        },
        {
          type: "rectangle",
          x: 90,
          y: 350,
          width: 170,
          height: 70,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Branch A" },
        },
        {
          type: "rectangle",
          x: 460,
          y: 350,
          width: 170,
          height: 70,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Branch B" },
        },
        {
          type: "arrow",
          x: 360,
          y: 128,
          width: 0,
          height: 52,
          strokeColor: primaryStroke,
        },
        {
          type: "arrow",
          x: 266,
          y: 240,
          width: -90,
          height: 104,
          strokeColor: primaryStroke,
        },
        {
          type: "arrow",
          x: 454,
          y: 240,
          width: 90,
          height: 104,
          strokeColor: primaryStroke,
        },
      ];

    case "MINDMAP":
      return [
        {
          type: "rectangle",
          x: 310,
          y: 190,
          width: 190,
          height: 76,
          strokeColor: accentStroke,
          backgroundColor: accentFill,
          fillStyle: "solid",
          label: { text: "Central Idea" },
        },
        {
          type: "rectangle",
          x: 70,
          y: 90,
          width: 150,
          height: 60,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Topic 1" },
        },
        {
          type: "rectangle",
          x: 70,
          y: 310,
          width: 150,
          height: 60,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Topic 2" },
        },
        {
          type: "rectangle",
          x: 590,
          y: 90,
          width: 150,
          height: 60,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Topic 3" },
        },
        {
          type: "rectangle",
          x: 590,
          y: 310,
          width: 150,
          height: 60,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Topic 4" },
        },
        {
          type: "arrow",
          x: 306,
          y: 215,
          width: -82,
          height: -85,
          strokeColor: primaryStroke,
        },
        {
          type: "arrow",
          x: 306,
          y: 245,
          width: -82,
          height: 85,
          strokeColor: primaryStroke,
        },
        {
          type: "arrow",
          x: 504,
          y: 215,
          width: 82,
          height: -85,
          strokeColor: primaryStroke,
        },
        {
          type: "arrow",
          x: 504,
          y: 245,
          width: 82,
          height: 85,
          strokeColor: primaryStroke,
        },
      ];
  }
}
